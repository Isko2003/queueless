create function public.create_appointment(
  p_service_id uuid,
  p_starts_at timestamptz,
  p_notes text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_customer uuid := auth.uid();
  v_notes text := nullif(btrim(p_notes), '');
  v_service record;
  v_ends_at timestamptz;
  v_id uuid;
begin
  if v_customer is null then
    raise exception using errcode = 'BK001', message = 'Authentication required';
  end if;
  if char_length(v_notes) > 500 then
    raise exception using errcode = 'BK006', message = 'Notes are too long';
  end if;

  select s.price, s.duration_minutes, b.id as business_id, b.owner_id,
         b.timezone, b.buffer_minutes, b.auto_confirm
    into v_service
    from public.services s
    join public.businesses b on b.id = s.business_id
   where s.id = p_service_id and s.is_active and b.is_active;

  if not found then
    raise exception using errcode = 'BK002', message = 'Service is not available';
  end if;
  if v_service.owner_id = v_customer then
    raise exception using errcode = 'BK004', message = 'Owners cannot book their own business';
  end if;

  if (
    select count(*) from public.appointments a
    where a.customer_id = v_customer and a.status = 'pending' and a.starts_at > now()
  ) >= 5 then
    raise exception using errcode = 'BK005', message = 'Too many pending requests';
  end if;

  if not exists (
    select 1
    from public.get_available_slots(
      p_service_id, (p_starts_at at time zone v_service.timezone)::date
    ) g
    where g.starts_at = p_starts_at
  ) then
    raise exception using errcode = 'BK003', message = 'This time is not available';
  end if;

  v_ends_at := p_starts_at + make_interval(mins => v_service.duration_minutes);

  begin
    insert into public.appointments (
      customer_id, business_id, service_id, starts_at, ends_at, blocks_until,
      status, total_price, customer_notes
    )
    values (
      v_customer, v_service.business_id, p_service_id, p_starts_at, v_ends_at,
      v_ends_at + make_interval(mins => v_service.buffer_minutes),
      case when v_service.auto_confirm
        then 'confirmed'::public.appointment_status
        else 'pending'::public.appointment_status
      end,
      v_service.price, v_notes
    )
    returning id into v_id;
  exception when exclusion_violation then
    raise exception using errcode = 'BK003', message = 'This time is not available';
  end;

  return v_id;
end;
$$;

revoke execute on function public.create_appointment(uuid, timestamptz, text) from public, anon;
grant execute on function public.create_appointment(uuid, timestamptz, text) to authenticated;