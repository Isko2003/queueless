-- A new defaulted parameter needs a new signature, so drop and recreate.
drop function public.get_available_slots(uuid, date);

create function public.get_available_slots(
  p_service_id uuid,
  p_date date,
  p_exclude_appointment_id uuid default null
)
returns table (starts_at timestamptz, ends_at timestamptz)
language sql stable security definer set search_path = ''
as $$
  with ctx as (
    select b.id as business_id, b.timezone,
      make_interval(mins => b.slot_interval_minutes) as step,
      make_interval(mins => b.buffer_minutes) as buffer,
      make_interval(mins => s.duration_minutes) as duration,
      w.opening_time, w.closing_time
    from public.services s
    join public.businesses b on b.id = s.business_id
    join public.working_hours w
      on w.business_id = b.id and w.day_of_week = extract(isodow from p_date)
    where s.id = p_service_id and s.is_active and b.is_active and not w.is_closed
      and p_date between (now() at time zone b.timezone)::date
                     and (now() at time zone b.timezone)::date + 90
  ),
  candidates as (
    select ctx.business_id, ctx.buffer, g.local_start,
      g.local_start + ctx.duration as local_end,
      g.local_start at time zone ctx.timezone as slot_start,
      (g.local_start + ctx.duration) at time zone ctx.timezone as slot_end
    from ctx
    cross join lateral generate_series(
      p_date + ctx.opening_time, p_date + ctx.closing_time - ctx.duration, ctx.step
    ) as g(local_start)
  )
  select c.slot_start, c.slot_end
  from candidates c
  where c.slot_start > now()
    and not exists (
      select 1 from public.business_breaks k
      where k.business_id = c.business_id and k.day_of_week = extract(isodow from p_date)
        and c.local_start < p_date + k.end_time and c.local_end > p_date + k.start_time
    )
    and not exists (
      select 1 from public.blocked_periods p
      where p.business_id = c.business_id
        and p.starts_at < c.slot_end and p.ends_at > c.slot_start
    )
    and not exists (
      select 1 from public.appointments a
      where a.business_id = c.business_id
        and a.status in ('pending', 'confirmed', 'completed')
        -- Only the caller's own appointment can be ignored.
        and (a.id = p_exclude_appointment_id and a.customer_id = auth.uid()) is not true
        and tstzrange(a.starts_at, a.blocks_until, '[)')
            && tstzrange(c.slot_start, c.slot_end + c.buffer, '[)')
    )
  order by c.slot_start;
$$;

revoke execute on function public.get_available_slots(uuid, date, uuid) from public;
grant execute on function public.get_available_slots(uuid, date, uuid) to anon, authenticated;

create function public.reschedule_appointment(p_appointment_id uuid, p_starts_at timestamptz)
returns void
language plpgsql security definer set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_row record;
  v_ends_at timestamptz;
begin
  if v_user is null then
    raise exception using errcode = 'BK001', message = 'Authentication required';
  end if;

  select a.status, a.starts_at, a.service_id, s.duration_minutes,
         s.is_active and b.is_active as is_bookable,
         b.timezone, b.buffer_minutes, b.auto_confirm, b.cancellation_notice_hours
    into v_row
    from public.appointments a
    join public.services s on s.id = a.service_id
    join public.businesses b on b.id = a.business_id
   where a.id = p_appointment_id and a.customer_id = v_user
   for update of a;

  if not found then
    raise exception using errcode = 'BK007', message = 'Appointment not found';
  end if;
  if v_row.status not in ('pending', 'confirmed') or v_row.starts_at <= now() then
    raise exception using errcode = 'BK008', message = 'Appointment cannot be changed';
  end if;
  if v_row.status = 'confirmed'
     and v_row.starts_at - now() < make_interval(hours => v_row.cancellation_notice_hours) then
    raise exception using errcode = 'BK009', message = 'Change window has closed';
  end if;
  if not v_row.is_bookable then
    raise exception using errcode = 'BK002', message = 'Service is not available';
  end if;
  if p_starts_at = v_row.starts_at then
    raise exception using errcode = 'BK010', message = 'Choose a different time';
  end if;
  if not exists (
    select 1 from public.get_available_slots(
      v_row.service_id, (p_starts_at at time zone v_row.timezone)::date, p_appointment_id
    ) g where g.starts_at = p_starts_at
  ) then
    raise exception using errcode = 'BK003', message = 'This time is not available';
  end if;

  v_ends_at := p_starts_at + make_interval(mins => v_row.duration_minutes);

  begin
    update public.appointments set
      starts_at = p_starts_at,
      ends_at = v_ends_at,
      blocks_until = v_ends_at + make_interval(mins => v_row.buffer_minutes),
      status = case when v_row.auto_confirm
        then 'confirmed'::public.appointment_status
        else 'pending'::public.appointment_status end
    where id = p_appointment_id;
  exception when exclusion_violation then
    raise exception using errcode = 'BK003', message = 'This time is not available';
  end;
end;
$$;

revoke execute on function public.reschedule_appointment(uuid, timestamptz) from public, anon;
grant execute on function public.reschedule_appointment(uuid, timestamptz) to authenticated;