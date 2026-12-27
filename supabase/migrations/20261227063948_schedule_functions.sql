create function public.save_working_hours(p_business_id uuid, p_days jsonb)
returns void language sql security invoker set search_path = ''
as $$
  insert into public.working_hours (business_id, day_of_week, opening_time, closing_time, is_closed)
  select p_business_id, d.day_of_week, d.opening_time, d.closing_time, d.is_closed
  from jsonb_to_recordset(p_days)
    as d(day_of_week smallint, opening_time time, closing_time time, is_closed boolean)
  on conflict (business_id, day_of_week) do update
    set opening_time = excluded.opening_time,
        closing_time = excluded.closing_time,
        is_closed = excluded.is_closed;
$$;

create function public.add_blocked_period(
  p_business_id uuid, p_starts_local timestamp, p_ends_local timestamp, p_reason text default null
)
returns void language plpgsql security invoker set search_path = ''
as $$
declare v_timezone text;
begin
  select b.timezone into v_timezone from public.businesses b
   where b.id = p_business_id and b.owner_id = (select auth.uid());
  if not found then
    raise exception using errcode = '42501', message = 'Not your business';
  end if;
  insert into public.blocked_periods (business_id, starts_at, ends_at, reason)
  values (p_business_id, p_starts_local at time zone v_timezone,
          p_ends_local at time zone v_timezone, nullif(btrim(p_reason), ''));
end;
$$;

revoke execute on function public.save_working_hours(uuid, jsonb) from public, anon;
grant execute on function public.save_working_hours(uuid, jsonb) to authenticated;
revoke execute on function public.add_blocked_period(uuid, timestamp, timestamp, text) from public, anon;
grant execute on function public.add_blocked_period(uuid, timestamp, timestamp, text) to authenticated;