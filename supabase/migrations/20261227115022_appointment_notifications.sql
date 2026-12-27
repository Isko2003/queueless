create function public.notify_appointment_change()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  v_info record;
  v_when text;
  v_user uuid;
  v_type public.notification_type;
  v_title text;
  v_message text;
begin
  if tg_op = 'UPDATE' and new.status = old.status and new.starts_at = old.starts_at then
    return null;
  end if;

  select b.owner_id, b.name as business_name, b.timezone, s.name as service_name,
         coalesce(nullif(p.full_name, ''), 'A customer') as customer_name
    into v_info
    from public.businesses b
    join public.services s on s.id = new.service_id
    join public.profiles p on p.id = new.customer_id
   where b.id = new.business_id;
  if not found then
    return null;
  end if;

  v_when := to_char(new.starts_at at time zone v_info.timezone, 'DD Mon YYYY, HH24:MI');

  if tg_op = 'INSERT' then
    if new.status in ('pending', 'confirmed') then
      v_user := v_info.owner_id;
      v_message := format('%s: %s, %s', v_info.customer_name, v_info.service_name, v_when);
      if new.status = 'pending' then
        v_type := 'booking_requested';
        v_title := 'New booking request';
      else
        v_type := 'booking_confirmed';
        v_title := 'New booking';
        insert into public.notifications (user_id, appointment_id, type, title, message)
        values (new.customer_id, new.id, v_type, 'Booking confirmed',
          left(format('%s: %s, %s', v_info.business_name, v_info.service_name, v_when), 500));
      end if;
    end if;
  elsif new.starts_at <> old.starts_at then
    v_user := v_info.owner_id;
    v_type := 'booking_rescheduled';
    v_title := 'Booking time changed';
    v_message := format('%s moved %s to %s', v_info.customer_name, v_info.service_name, v_when);
  elsif new.status in ('confirmed', 'rejected') then
    v_user := new.customer_id;
    v_type := case when new.status = 'confirmed'
      then 'booking_confirmed'::public.notification_type
      else 'booking_rejected'::public.notification_type end;
    v_title := case when new.status = 'confirmed' then 'Booking confirmed' else 'Request rejected' end;
    v_message := format('%s: %s, %s', v_info.business_name, v_info.service_name, v_when)
      || coalesce('. Reason: ' || new.status_reason, '');
  elsif new.status = 'cancelled' then
    v_type := 'booking_cancelled';
    v_title := 'Booking cancelled';
    if auth.uid() = new.customer_id then
      v_user := v_info.owner_id;
      v_message := format('%s cancelled %s, %s', v_info.customer_name, v_info.service_name, v_when);
    else
      v_user := new.customer_id;
      v_message := format('%s cancelled %s, %s', v_info.business_name, v_info.service_name, v_when)
        || coalesce('. Reason: ' || new.status_reason, '');
    end if;
  end if;

  if v_user is not null then
    insert into public.notifications (user_id, appointment_id, type, title, message)
    values (v_user, new.id, v_type, v_title, left(v_message, 500));
  end if;
  return null;
end;
$$;

revoke execute on function public.notify_appointment_change() from public, anon, authenticated;

create trigger appointments_notify
  after insert or update of status, starts_at on public.appointments
  for each row execute function public.notify_appointment_change();