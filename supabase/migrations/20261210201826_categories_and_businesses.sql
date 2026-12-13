-- Categories: reference data, readable by everyone, never written by clients.
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  sort_order integer not null default 0
);

alter table public.categories enable row level security;
revoke all on public.categories from anon, authenticated;
grant select on public.categories to anon, authenticated;

create policy "Categories are readable by everyone"
  on public.categories for select
  to anon, authenticated
  using (true);

-- The slugs must match CATEGORIES in src/features/businesses/categories.ts.
insert into public.categories (name, slug, description, sort_order) values
  ('Barber Shops', 'barber-shops', 'Haircuts, beard trims and shaves.', 1),
  ('Beauty Salons', 'beauty-salons', 'Hair, nails and skincare.', 2),
  ('Medical Clinics', 'medical-clinics', 'Consultations and medical care.', 3),
  ('Dental Clinics', 'dental-clinics', 'Check-ups and dental treatments.', 4),
  ('Fitness Centers', 'fitness-centers', 'Training, classes and coaching.', 5),
  ('Massage Centers', 'massage-centers', 'Relaxation and therapeutic massage.', 6),
  ('Photography Studios', 'photography-studios', 'Portrait and event photography.', 7),
  ('Other Services', 'other-services', 'Everything else.', 8);

-- Businesses: one per owner (see docs/DATABASE_DESIGN.md).
create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles (id) on delete cascade,
  category_id uuid not null references public.categories (id) on delete restrict,
  name text not null,
  slug text not null unique,
  description text,
  address text,
  city text,
  country text not null default 'AZ',
  phone text,
  email text,
  logo_url text,
  cover_image_url text,
  timezone text not null default 'Asia/Baku',
  buffer_minutes integer not null default 0,
  slot_interval_minutes integer not null default 30,
  auto_confirm boolean not null default false,
  cancellation_notice_hours integer not null default 24,
  rating_avg numeric(3, 2),
  rating_count integer not null default 0,
  is_active boolean not null default true,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint businesses_name_length check (char_length(name) between 2 and 100),
  constraint businesses_slug_format check (
    char_length(slug) between 3 and 80 and slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
  ),
  constraint businesses_description_length check (
    description is null or char_length(description) <= 2000
  ),
  constraint businesses_country_format check (country ~ '^[A-Z]{2}$'),
  constraint businesses_email_format check (
    email is null or email ~* '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  ),
  -- An unknown time zone raises an error, which rejects the row.
  constraint businesses_timezone_valid check ((now() at time zone timezone) is not null),
  constraint businesses_buffer_range check (buffer_minutes between 0 and 120),
  constraint businesses_slot_interval check (slot_interval_minutes in (5, 10, 15, 20, 30, 60)),
  constraint businesses_notice_range check (cancellation_notice_hours between 0 and 168),
  constraint businesses_rating_range check (rating_avg is null or rating_avg between 1 and 5),
  constraint businesses_rating_count check (rating_count >= 0)
);

create index businesses_category_id_idx on public.businesses (category_id);
create index businesses_city_idx on public.businesses (city);

create trigger businesses_set_updated_at
  before update on public.businesses
  for each row execute function public.set_updated_at();

alter table public.businesses enable row level security;

revoke all on public.businesses from anon, authenticated;
grant select on public.businesses to anon, authenticated;

-- Column-level grants: owners can never write owner_id, rating_*, is_demo or timestamps.
grant insert (
  owner_id, category_id, name, slug, description, address, city, country, phone, email,
  logo_url, cover_image_url, timezone, buffer_minutes, slot_interval_minutes,
  auto_confirm, cancellation_notice_hours, is_active
) on public.businesses to authenticated;

grant update (
  category_id, name, slug, description, address, city, country, phone, email,
  logo_url, cover_image_url, timezone, buffer_minutes, slot_interval_minutes,
  auto_confirm, cancellation_notice_hours, is_active
) on public.businesses to authenticated;

create policy "Active businesses are readable by everyone"
  on public.businesses for select
  to anon, authenticated
  using (is_active);

create policy "Owners can read their own business"
  on public.businesses for select
  to authenticated
  using (owner_id = (select auth.uid()));

create policy "Business owners can create their business"
  on public.businesses for insert
  to authenticated
  with check (
    owner_id = (select auth.uid())
    and exists (
      select 1
      from public.profiles p
      where p.id = (select auth.uid()) and p.role = 'business_owner'
    )
  );

create policy "Owners can update their own business"
  on public.businesses for update
  to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));