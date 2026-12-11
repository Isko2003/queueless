-- Helper: does the current user own this business? Runs with the caller's rights,
-- so it is subject to the RLS policies of public.businesses.
create function public.owns_business(target_business_id uuid)
returns boolean
language sql
stable
set search_path = ''
as $$
  select exists (
    select 1
    from public.businesses b
    where b.id = target_business_id
      and b.owner_id = (select auth.uid())
  );
$$;

revoke execute on function public.owns_business(uuid) from public, anon;
grant execute on function public.owns_business(uuid) to authenticated;

-- ---------------------------------------------------------------- services
create table public.services (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  name text not null,
  description text,
  price numeric(10, 2) not null,
  duration_minutes integer not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint services_name_length check (char_length(name) between 2 and 100),
  constraint services_description_length check (
    description is null or char_length(description) <= 1000
  ),
  constraint services_price_range check (price >= 0 and price <= 100000),
  constraint services_duration_range check (duration_minutes between 5 and 480),
  -- Also serves lookups by business_id (leftmost prefix).
  constraint services_business_name_unique unique (business_id, name)
);

create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

alter table public.services enable row level security;
revoke all on public.services from anon, authenticated;
grant select on public.services to anon, authenticated;
grant insert (business_id, name, description, price, duration_minutes, is_active)
  on public.services to authenticated;
-- business_id is deliberately not updatable.
grant update (name, description, price, duration_minutes, is_active)
  on public.services to authenticated;
grant delete on public.services to authenticated;

create policy "Active services of active businesses are public"
  on public.services for select
  to anon, authenticated
  using (
    is_active
    and exists (
      select 1 from public.businesses b where b.id = business_id and b.is_active
    )
  );

create policy "Owners can read their services"
  on public.services for select
  to authenticated
  using (public.owns_business(business_id));

create policy "Owners can create services"
  on public.services for insert
  to authenticated
  with check (public.owns_business(business_id));

create policy "Owners can update their services"
  on public.services for update
  to authenticated
  using (public.owns_business(business_id))
  with check (public.owns_business(business_id));

create policy "Owners can delete their services"
  on public.services for delete
  to authenticated
  using (public.owns_business(business_id));

-- ----------------------------------------------------------- working_hours
create table public.working_hours (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  day_of_week smallint not null,
  opening_time time,
  closing_time time,
  is_closed boolean not null default false,
  constraint working_hours_day_range check (day_of_week between 1 and 7),
  constraint working_hours_business_day_unique unique (business_id, day_of_week),
  constraint working_hours_open_times check (
    is_closed
    or (opening_time is not null and closing_time is not null and closing_time > opening_time)
  )
);

alter table public.working_hours enable row level security;
revoke all on public.working_hours from anon, authenticated;
grant select on public.working_hours to anon, authenticated;
grant insert (business_id, day_of_week, opening_time, closing_time, is_closed)
  on public.working_hours to authenticated;
grant update (opening_time, closing_time, is_closed)
  on public.working_hours to authenticated;

create policy "Working hours of active businesses are public"
  on public.working_hours for select
  to anon, authenticated
  using (
    exists (select 1 from public.businesses b where b.id = business_id and b.is_active)
  );

create policy "Owners can read their working hours"
  on public.working_hours for select
  to authenticated
  using (public.owns_business(business_id));

create policy "Owners can create working hours"
  on public.working_hours for insert
  to authenticated
  with check (public.owns_business(business_id));

create policy "Owners can update their working hours"
  on public.working_hours for update
  to authenticated
  using (public.owns_business(business_id))
  with check (public.owns_business(business_id));

-- --------------------------------------------------------- business_breaks
create table public.business_breaks (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  day_of_week smallint not null,
  start_time time not null,
  end_time time not null,
  constraint business_breaks_day_range check (day_of_week between 1 and 7),
  constraint business_breaks_time_order check (end_time > start_time)
);

create index business_breaks_business_day_idx
  on public.business_breaks (business_id, day_of_week);

alter table public.business_breaks enable row level security;
revoke all on public.business_breaks from anon, authenticated;
grant select on public.business_breaks to anon, authenticated;
grant insert (business_id, day_of_week, start_time, end_time)
  on public.business_breaks to authenticated;
grant update (day_of_week, start_time, end_time) on public.business_breaks to authenticated;
grant delete on public.business_breaks to authenticated;

create policy "Breaks of active businesses are public"
  on public.business_breaks for select
  to anon, authenticated
  using (
    exists (select 1 from public.businesses b where b.id = business_id and b.is_active)
  );

create policy "Owners can read their breaks"
  on public.business_breaks for select
  to authenticated
  using (public.owns_business(business_id));

create policy "Owners can create breaks"
  on public.business_breaks for insert
  to authenticated
  with check (public.owns_business(business_id));

create policy "Owners can update their breaks"
  on public.business_breaks for update
  to authenticated
  using (public.owns_business(business_id))
  with check (public.owns_business(business_id));

create policy "Owners can delete their breaks"
  on public.business_breaks for delete
  to authenticated
  using (public.owns_business(business_id));

-- -------------------------------------------------------- blocked_periods
create table public.blocked_periods (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  reason text,
  created_at timestamptz not null default now(),
  constraint blocked_periods_range check (ends_at > starts_at),
  constraint blocked_periods_reason_length check (reason is null or char_length(reason) <= 200)
);

create index blocked_periods_business_range_idx
  on public.blocked_periods (business_id, starts_at);

alter table public.blocked_periods enable row level security;
revoke all on public.blocked_periods from anon, authenticated;
grant select on public.blocked_periods to authenticated;
grant insert (business_id, starts_at, ends_at, reason) on public.blocked_periods to authenticated;
grant update (starts_at, ends_at, reason) on public.blocked_periods to authenticated;
grant delete on public.blocked_periods to authenticated;

-- Owner only: the reason can be private. Customers get free slots from a function.
create policy "Owners can read their blocked periods"
  on public.blocked_periods for select
  to authenticated
  using (public.owns_business(business_id));

create policy "Owners can create blocked periods"
  on public.blocked_periods for insert
  to authenticated
  with check (public.owns_business(business_id));

create policy "Owners can update their blocked periods"
  on public.blocked_periods for update
  to authenticated
  using (public.owns_business(business_id))
  with check (public.owns_business(business_id));

create policy "Owners can delete their blocked periods"
  on public.blocked_periods for delete
  to authenticated
  using (public.owns_business(business_id));