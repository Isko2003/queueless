-- appointments must be able to reference "a service of THIS business".
alter table public.services
  add constraint services_id_business_unique unique (id, business_id);

create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles (id) on delete cascade,
  business_id uuid not null references public.businesses (id) on delete cascade,
  service_id uuid not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  blocks_until timestamptz not null,
  status public.appointment_status not null default 'pending',
  total_price numeric(10, 2) not null,
  customer_notes text,
  status_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Composite key: the service must belong to the same business. Deferred so that
  -- cascade deletes (business or user) can remove services and appointments in any
  -- order; deleting a service that still has appointments fails at commit.
  constraint appointments_service_fkey
    foreign key (service_id, business_id) references public.services (id, business_id)
    deferrable initially deferred,
  constraint appointments_time_order check (ends_at > starts_at),
  constraint appointments_blocks_until_order check (blocks_until >= ends_at),
  constraint appointments_price_range check (total_price >= 0),
  constraint appointments_notes_length check (
    customer_notes is null or char_length(customer_notes) <= 500
  ),
  constraint appointments_reason_length check (
    status_reason is null or char_length(status_reason) <= 300
  ),
  -- Double-booking guarantee: two active appointments of one business cannot overlap.
  -- '[)' means back-to-back slots are allowed. Cancelled and rejected free the slot.
  constraint appointments_no_overlap exclude using gist (
    business_id extensions.gist_uuid_ops with =,
    tstzrange(starts_at, blocks_until, '[)') with &&
  ) where (status in ('pending', 'confirmed', 'completed'))
);

create index appointments_business_starts_idx on public.appointments (business_id, starts_at);
create index appointments_customer_starts_idx on public.appointments (customer_id, starts_at);
create index appointments_service_idx on public.appointments (service_id, business_id);

create trigger appointments_set_updated_at
  before update on public.appointments
  for each row execute function public.set_updated_at();

alter table public.appointments enable row level security;

-- Read-only for clients. All writes go through security definer functions (Phase 7).
revoke all on public.appointments from anon, authenticated;
grant select on public.appointments to authenticated;

create policy "Customers can read their appointments"
  on public.appointments for select
  to authenticated
  using (customer_id = (select auth.uid()));

create policy "Owners can read appointments of their business"
  on public.appointments for select
  to authenticated
  using (public.owns_business(business_id));

-- Owners can read the profile of customers who have an appointment at their business.
create policy "Owners can read profiles of their customers"
  on public.profiles for select
  to authenticated
  using (
    exists (
      select 1
      from public.appointments a
      where a.customer_id = profiles.id
        and public.owns_business(a.business_id)
    )
  );