-- Trigram indexes accelerate ILIKE '%term%' searches (a B-tree cannot).
create extension if not exists pg_trgm with schema extensions;

create index businesses_name_trgm_idx
  on public.businesses using gin (name extensions.gin_trgm_ops);
create index services_name_trgm_idx
  on public.services using gin (name extensions.gin_trgm_ops);

-- Explore search. Runs with the caller's rights (RLS applies) and repeats the
-- is_active filter on purpose: owners can read their inactive business, but it must not
-- appear in public search. The last ORDER BY key (b.id) makes pagination deterministic.
create function public.search_businesses(
  p_query text default null,
  p_location text default null,
  p_category_slug text default null,
  p_min_rating numeric default null,
  p_sort text default 'name',
  p_limit integer default 12,
  p_offset integer default 0
)
returns table (
  id uuid,
  slug text,
  name text,
  description text,
  city text,
  address text,
  category_slug text,
  category_name text,
  rating_avg numeric,
  rating_count integer,
  is_demo boolean,
  logo_url text,
  cover_image_url text,
  created_at timestamptz,
  total_count bigint
)
language sql
stable
set search_path = ''
as $$
  with params as (
    select
      case
        when nullif(btrim(p_query), '') is null then null
        else '%' || replace(replace(replace(left(btrim(p_query), 100), '\', '\\'), '%', '\%'), '_', '\_') || '%'
      end as query_pattern,
      case
        when nullif(btrim(p_location), '') is null then null
        else '%' || replace(replace(replace(left(btrim(p_location), 100), '\', '\\'), '%', '\%'), '_', '\_') || '%'
      end as location_pattern,
      nullif(btrim(p_category_slug), '') as category_filter,
      least(greatest(coalesce(p_limit, 12), 1), 50) as row_limit,
      greatest(coalesce(p_offset, 0), 0) as row_offset
  )
  select
    b.id,
    b.slug,
    b.name,
    b.description,
    b.city,
    b.address,
    c.slug,
    c.name,
    b.rating_avg,
    b.rating_count,
    b.is_demo,
    b.logo_url,
    b.cover_image_url,
    b.created_at,
    count(*) over ()
  from params p
  cross join public.businesses b
  join public.categories c on c.id = b.category_id
  where b.is_active
    and (
      p.query_pattern is null
      or b.name ilike p.query_pattern
      or exists (
        select 1
        from public.services s
        where s.business_id = b.id and s.is_active and s.name ilike p.query_pattern
      )
    )
    and (
      p.location_pattern is null
      or b.city ilike p.location_pattern
      or b.address ilike p.location_pattern
    )
    and (p.category_filter is null or c.slug = p.category_filter)
    and (p_min_rating is null or b.rating_avg >= p_min_rating)
  order by
    case when p_sort = 'newest' then b.created_at end desc nulls last,
    case when p_sort = 'rating' then b.rating_avg end desc nulls last,
    case when p_sort = 'rating' then b.rating_count end desc,
    lower(b.name),
    b.id
  limit (select row_limit from params)
  offset (select row_offset from params);
$$;

revoke execute on function public.search_businesses(text, text, text, numeric, text, integer, integer)
  from public;
grant execute on function public.search_businesses(text, text, text, numeric, text, integer, integer)
  to anon, authenticated;