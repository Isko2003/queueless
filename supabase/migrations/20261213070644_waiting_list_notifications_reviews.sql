-- ============================================================ waiting_list
create table public.waiting_list (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles (id) on delete cascade,
  business_id uuid not null references public.businesses (id) on delete cascade,
  service_id uuid not null,
  preferred_date date not null,
  preferred_start_time time not null,
  preferred_end_time time not null,
  status public.waiting_list_status not null default 'active',
  notified_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- The service must belong to the same business. Entries are ephemeral, so they
  -- disappear together with the service.
  constraint waiting_list_service_fkey
    foreign key (service_id, business_id) references public.services (id, business_id)
    on delete cascade,
  constraint waiting_list_time_order check (preferred_end_time > preferred_start_time)
);

-- One open (active or notified) entry per customer, service and date.
create unique index waiting_list_one_open_entry_idx
  on public.waiting_list (customer_id, service_id, preferred_date)
  where status in ('active', 'notified');

create index waiting_list_business_date_idx
  on public.waiting_list (business_id, preferred_date) where status = 'active';
create index waiting_list_customer_idx on public.waiting_list (customer_id, created_at desc);
create index waiting_list_service_idx on public.waiting_list (service_id, business_id);

create trigger waiting_list_set_updated_at
  before update on public.waiting_list
  for each row execute function public.set_updated_at();

alter table public.waiting_list enable row level security;
revoke all on public.waiting_list from anon, authenticated;
grant select on public.waiting_list to authenticated;
-- status is not insertable: new entries are always 'active'.
grant insert (
  customer_id, business_id, service_id, preferred_date, preferred_start_time, preferred_end_time
) on public.waiting_list to authenticated;
grant update (status) on public.waiting_list to authenticated;

create policy "Customers can read their waiting list entries"
  on public.waiting_list for select
  to authenticated
  using (customer_id = (select auth.uid()));

create policy "Owners can read the waiting list of their business"
  on public.waiting_list for select
  to authenticated
  using (public.owns_business(business_id));

-- The date rule lives here (not in a CHECK) because current_date is not immutable.
create policy "Customers can join a waiting list"
  on public.waiting_list for insert
  to authenticated
  with check (
    customer_id = (select auth.uid())
    and preferred_date >= current_date
    and exists (
      select 1 from public.businesses b where b.id = business_id and b.is_active
    )
  );

-- Customers may only cancel; other transitions belong to server functions.
create policy "Customers can cancel their own entries"
  on public.waiting_list for update
  to authenticated
  using (customer_id = (select auth.uid()) and status in ('active', 'notified'))
  with check (customer_id = (select auth.uid()) and status = 'cancelled');

-- ========================================================== notifications
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  appointment_id uuid references public.appointments (id) on delete cascade,
  type public.notification_type not null,
  title text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now(),
  constraint notifications_title_length check (char_length(title) between 1 and 120),
  constraint notifications_message_length check (char_length(message) between 1 and 500)
);

create index notifications_user_idx
  on public.notifications (user_id, is_read, created_at desc);
create index notifications_appointment_idx
  on public.notifications (appointment_id) where appointment_id is not null;

alter table public.notifications enable row level security;
revoke all on public.notifications from anon, authenticated;
grant select on public.notifications to authenticated;
grant update (is_read) on public.notifications to authenticated;

create policy "Users can read their notifications"
  on public.notifications for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy "Users can mark their notifications as read"
  on public.notifications for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- Notifications are written by server functions only.
-- Realtime (Postgres Changes) delivers INSERT and UPDATE events filtered by RLS.
alter publication supabase_realtime add table public.notifications;

-- ============================================================== reviews
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles (id) on delete cascade,
  business_id uuid not null references public.businesses (id) on delete cascade,
  appointment_id uuid not null unique references public.appointments (id) on delete cascade,
  rating smallint not null,
  comment text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint reviews_rating_range check (rating between 1 and 5),
  constraint reviews_comment_length check (comment is null or char_length(comment) <= 1000)
);

create index reviews_business_idx on public.reviews (business_id, created_at desc);
create index reviews_customer_idx on public.reviews (customer_id);

create trigger reviews_set_updated_at
  before update on public.reviews
  for each row execute function public.set_updated_at();

alter table public.reviews enable row level security;
revoke all on public.reviews from anon, authenticated;
grant select on public.reviews to anon, authenticated;
grant insert (customer_id, business_id, appointment_id, rating, comment)
  on public.reviews to authenticated;
grant update (rating, comment) on public.reviews to authenticated;
grant delete on public.reviews to authenticated;

create policy "Reviews of active businesses are public"
  on public.reviews for select
  to anon, authenticated
  using (
    exists (select 1 from public.businesses b where b.id = business_id and b.is_active)
  );

create policy "Authors can read their reviews"
  on public.reviews for select
  to authenticated
  using (customer_id = (select auth.uid()));

create policy "Owners can read reviews of their business"
  on public.reviews for select
  to authenticated
  using (public.owns_business(business_id));

-- A review needs the author's own COMPLETED appointment at that same business.
create policy "Customers can review their completed appointments"
  on public.reviews for insert
  to authenticated
  with check (
    customer_id = (select auth.uid())
    and exists (
      select 1
      from public.appointments a
      where a.id = reviews.appointment_id
        and a.customer_id = (select auth.uid())
        and a.business_id = reviews.business_id
        and a.status = 'completed'
    )
  );

create policy "Authors can edit their reviews"
  on public.reviews for update
  to authenticated
  using (customer_id = (select auth.uid()))
  with check (customer_id = (select auth.uid()));

create policy "Authors can delete their reviews"
  on public.reviews for delete
  to authenticated
  using (customer_id = (select auth.uid()));

-- Keeps businesses.rating_avg and rating_count in sync. security definer because
-- clients have no write access to those columns. The row lock serialises concurrent
-- reviews: the aggregate is computed in a new statement, after the lock is acquired.
create function public.refresh_business_rating()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_business uuid := coalesce(new.business_id, old.business_id);
begin
  perform 1 from public.businesses where id = v_business for update;

  update public.businesses b
  set rating_avg = (
        select round(avg(r.rating), 2) from public.reviews r where r.business_id = v_business
      ),
      rating_count = (
        select count(*) from public.reviews r where r.business_id = v_business
      )
  where b.id = v_business;

  return null;
end;
$$;

revoke execute on function public.refresh_business_rating() from public, anon, authenticated;

create trigger reviews_refresh_rating
  after insert or update of rating or delete on public.reviews
  for each row execute function public.refresh_business_rating();