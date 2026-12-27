alter table public.notifications
  add column waiting_list_id uuid references public.waiting_list (id) on delete cascade;

create function public.notify_waiting_list(
  p_business_id uuid, p_from timestamptz, p_to timestamptz, p_skip_customer uuid
)
returns void language plpgsql security definer set search_path = ''
as $$
declare v_entry record;
begin
  select w.id, w.customer_id, w.preferred_date, s.name as service_name, b.name as business_name
    into v_entry
    from public.waiting_list w
    join public.services s on s.id = w.service_id
    join public.businesses b on b.id = w.business_id
   where w.business_id = p_business_id
     and w.status = 'active'
     and w.preferred_date = (p_from at time zone b.timezone)::date
     and w.customer_id <> p_skip_customer
     and exists (
       select 1 from public.get_available_slots(w.service_id, w.preferred_date) g
       where tstzrange(g.starts_at, g.ends_at) && tstzrange(p_from, p_to)
         and (g.starts_at at time zone b.timezone)::time >= w.preferred_start_time
         and (g.starts_at at time zone b.timezone)::time < w.preferred_end_time)
   order by w.created_at, w.id
   limit 1
   for update of w skip locked;
  if not found then return; end if;

  update public.waiting_list set status = 'notified', notified_at = now() where id = v_entry.id;
  insert into public.notifications (user_id, waiting_list_id, type, title, message)
  values (v_entry.customer_id, v_entry.id, 'waiting_list_slot_available', 'A time has opened',
    left(format('%s: %s on %s. It is not reserved for you, so book soon.',
      v_entry.business_name, v_entry.service_name,
      to_char(v_entry.preferred_date, 'DD Mon YYYY')), 500));
end;
$$;

create function public.handle_waiting_list()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  v_timezone text;
  v_moved boolean := false;
  v_freed boolean := false;
begin
  if tg_op = 'UPDATE' then
    v_moved := new.starts_at <> old.starts_at;
    v_freed := v_moved
      or (new.status in ('cancelled', 'rejected') and old.status in ('pending', 'confirmed'));
  end if;

  if tg_op = 'INSERT' or v_moved then
    select b.timezone into v_timezone from public.businesses b where b.id = new.business_id;
    update public.waiting_list set status = 'booked'
     where customer_id = new.customer_id and service_id = new.service_id
       and preferred_date = (new.starts_at at time zone v_timezone)::date
       and status in ('active', 'notified');
  end if;

  if v_freed then
    perform public.notify_waiting_list(
      old.business_id, old.starts_at, old.blocks_until, old.customer_id);
  end if;
  return null;
end;
$$;

revoke execute on function public.notify_waiting_list(uuid, timestamptz, timestamptz, uuid)
  from public, anon, authenticated;
revoke execute on function public.handle_waiting_list() from public, anon, authenticated;

create trigger appointments_waiting_list
  after insert or update of status, starts_at on public.appointments
  for each row execute function public.handle_waiting_list();