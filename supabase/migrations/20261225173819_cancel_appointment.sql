create function public.cancel_appointment(p_appointment_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_row record;
begin
  if v_user is null then
    raise exception using errcode = 'BK001', message = 'Authentication required';
  end if;

  select a.status, a.starts_at, b.cancellation_notice_hours
    into v_row
    from public.appointments a
    join public.businesses b on b.id = a.business_id
   where a.id = p_appointment_id and a.customer_id = v_user
   for update of a;

  if not found then
    raise exception using errcode = 'BK007', message = 'Appointment not found';
  end if;
  if v_row.status not in ('pending', 'confirmed') or v_row.starts_at <= now() then
    raise exception using errcode = 'BK008', message = 'Appointment cannot be cancelled';
  end if;
  if v_row.status = 'confirmed'
     and v_row.starts_at - now() < make_interval(hours => v_row.cancellation_notice_hours) then
    raise exception using errcode = 'BK009', message = 'Cancellation window has closed';
  end if;

  update public.appointments set status = 'cancelled' where id = p_appointment_id;
end;
$$;

revoke execute on function public.cancel_appointment(uuid) from public, anon;
grant execute on function public.cancel_appointment(uuid) to authenticated;