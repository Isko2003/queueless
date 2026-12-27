create extension if not exists pg_cron with schema pg_catalog;
grant usage on schema cron to postgres;
grant all privileges on all tables in schema cron to postgres;

alter table public.notifications add column remind_for timestamptz;
create unique index notifications_one_reminder_idx
  on public.notifications (appointment_id, remind_for) where type = 'appointment_reminder';

create function public.expire_pending_appointments()
returns void language sql set search_path = ''
as $$
  update public.appointments
     set status = 'rejected', status_reason = 'Not answered in time'
   where status = 'pending' and starts_at <= now();
$$;

create function public.send_appointment_reminders()
returns void language sql set search_path = ''
as $$
  insert into public.notifications (user_id, appointment_id, remind_for, type, title, message)
  select a.customer_id, a.id, a.starts_at, 'appointment_reminder'::public.notification_type,
    'Upcoming appointment',
    left(format('%s: %s, %s', b.name, s.name,
      to_char(a.starts_at at time zone b.timezone, 'DD Mon YYYY, HH24:MI')), 500)
  from public.appointments a
  join public.businesses b on b.id = a.business_id
  join public.services s on s.id = a.service_id
  where a.status = 'confirmed' and a.starts_at > now()
    and a.starts_at <= now() + interval '24 hours'
  on conflict (appointment_id, remind_for) where type = 'appointment_reminder' do nothing;
$$;


create function public.expire_waiting_entries()
returns void
language sql
set search_path = ''
as $$
  update public.waiting_list w
  set status = 'expired'
  from public.businesses b
  where b.id = w.business_id
    and (
      w.preferred_date < (now() at time zone b.timezone)::date
      or (
        w.status = 'notified'
        and w.notified_at < now() - interval '12 hours'
      )
    )
    and w.status in ('active', 'notified');
$$;


create function public.run_maintenance()
returns void language sql set search_path = ''
as $$
  select public.expire_pending_appointments();
  select public.expire_waiting_entries();
  select public.send_appointment_reminders();
$$;

revoke execute on function public.expire_pending_appointments() from public, anon, authenticated;
revoke execute on function public.expire_waiting_entries() from public, anon, authenticated;
revoke execute on function public.send_appointment_reminders() from public, anon, authenticated;
revoke execute on function public.run_maintenance() from public, anon, authenticated;

select cron.schedule('queueless-maintenance', '*/15 * * * *', 'select public.run_maintenance()');