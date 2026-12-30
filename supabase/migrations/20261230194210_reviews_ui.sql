drop policy "Reviews of active businesses are public" on public.reviews;
drop policy "Customers can review their completed appointments" on public.reviews;
revoke select on public.reviews from anon;
revoke insert on public.reviews from authenticated;

create function public.create_review(p_appointment_id uuid, p_rating integer, p_comment text default null)
returns void language plpgsql security definer set search_path = ''
as $$
declare v_business uuid;
begin
  if auth.uid() is null then
    raise exception using errcode = 'BK001', message = 'Authentication required';
  end if;
  select a.business_id into v_business from public.appointments a
   where a.id = p_appointment_id and a.customer_id = auth.uid() and a.status = 'completed';
  if not found then
    raise exception using errcode = 'BK012', message = 'Only completed visits can be reviewed';
  end if;
  insert into public.reviews (customer_id, business_id, appointment_id, rating, comment)
  values (auth.uid(), v_business, p_appointment_id, p_rating, nullif(btrim(p_comment), ''));
end;
$$;

create function public.get_business_reviews(p_business_id uuid, p_limit integer default 10)
returns table (id uuid, rating smallint, comment text, created_at timestamptz,
  reviewer text, average numeric, total bigint)
language sql stable security definer set search_path = ''
as $$
  select r.id, r.rating, r.comment, r.created_at,
    coalesce(nullif(split_part(btrim(p.full_name), ' ', 1), ''), 'Customer'),
    round(avg(r.rating) over (), 1), count(*) over ()
  from public.reviews r
  join public.businesses b on b.id = r.business_id
  join public.profiles p on p.id = r.customer_id
  where r.business_id = p_business_id and b.is_active
  order by r.created_at desc, r.id
  limit least(greatest(coalesce(p_limit, 10), 1), 50);
$$;

revoke execute on function public.create_review(uuid, integer, text) from public, anon;
grant execute on function public.create_review(uuid, integer, text) to authenticated;
revoke execute on function public.get_business_reviews(uuid, integer) from public;
grant execute on function public.get_business_reviews(uuid, integer) to anon, authenticated;