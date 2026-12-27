create function public.set_appointment_status(
  p_appointment_id uuid, p_status public.appointment_status, p_reason text default null
)
returns void language plpgsql security definer set search_path = ''
as $$
declare v_row record;
begin
  if auth.uid() is null then
    raise exception using errcode = 'BK001', message = 'Authentication required';
  end if;
  select a.status, a.starts_at into v_row
    from public.appointments a
    join public.businesses b on b.id = a.business_id
   where a.id = p_appointment_id and b.owner_id = auth.uid()
   for update of a;
  if not found then
    raise exception using errcode = 'BK007', message = 'Appointment not found';
  end if;
  if not coalesce(
       (v_row.status = 'pending' and p_status = 'confirmed' and v_row.starts_at > now())
    or (v_row.status = 'pending' and p_status = 'rejected')
    or (v_row.status = 'confirmed' and p_status = 'cancelled' and v_row.starts_at > now())
    or (v_row.status = 'confirmed' and p_status = 'completed' and v_row.starts_at <= now()), false)
  then
    raise exception using errcode = 'BK011', message = 'Status change not allowed';
  end if;
  update public.appointments
     set status = p_status, status_reason = nullif(btrim(p_reason), '')
   where id = p_appointment_id;
end;
$$;

create function public.has_booked_service(p_service_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.appointments a
    where a.service_id = p_service_id and a.customer_id = auth.uid());
$$;

create function public.has_booked_business(p_business_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.appointments a
    where a.business_id = p_business_id and a.customer_id = auth.uid());
$$;

revoke execute on function public.set_appointment_status(uuid, public.appointment_status, text) from public, anon;
grant execute on function public.set_appointment_status(uuid, public.appointment_status, text) to authenticated;
revoke execute on function public.has_booked_service(uuid) from public, anon;
grant execute on function public.has_booked_service(uuid) to authenticated;
revoke execute on function public.has_booked_business(uuid) from public, anon;
grant execute on function public.has_booked_business(uuid) to authenticated;

create policy "Customers can read services they booked"
  on public.services for select to authenticated
  using (public.has_booked_service(id));

create policy "Customers can read businesses they booked"
  on public.businesses for select to authenticated
  using (public.has_booked_business(id));