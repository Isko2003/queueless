-- Free start times of one service on one business-local date.
-- security definer: clients cannot read other customers' appointments or blocked periods,
-- so this returns only free times. RLS is bypassed: the is_active checks are mandatory.
create function public.get_available_slots(p_service_id uuid, p_date date)
returns table (starts_at timestamptz, ends_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
  with ctx as (
    select
      b.id as business_id,
      b.timezone,
      make_interval(mins => b.slot_interval_minutes) as step,
      make_interval(mins => b.buffer_minutes) as buffer,
      make_interval(mins => s.duration_minutes) as duration,
      w.opening_time,
      w.closing_time
    from public.services s
    join public.businesses b on b.id = s.business_id
    join public.working_hours w
      on w.business_id = b.id and w.day_of_week = extract(isodow from p_date)
    where s.id = p_service_id
      and s.is_active
      and b.is_active
      and not w.is_closed
      and p_date between (now() at time zone b.timezone)::date
                     and (now() at time zone b.timezone)::date + 90
  ),
  candidates as (
    select
      ctx.business_id,
      ctx.buffer,
      g.local_start,
      g.local_start + ctx.duration as local_end,
      g.local_start at time zone ctx.timezone as slot_start,
      (g.local_start + ctx.duration) at time zone ctx.timezone as slot_end
    from ctx
    cross join lateral generate_series(
      p_date + ctx.opening_time,
      p_date + ctx.closing_time - ctx.duration,
      ctx.step
    ) as g(local_start)
  )
  select c.slot_start, c.slot_end
  from candidates c
  where c.slot_start > now()
    and not exists (
      select 1 from public.business_breaks k
      where k.business_id = c.business_id
        and k.day_of_week = extract(isodow from p_date)
        and c.local_start < p_date + k.end_time
        and c.local_end > p_date + k.start_time
    )
    and not exists (
      select 1 from public.blocked_periods p
      where p.business_id = c.business_id
        and p.starts_at < c.slot_end
        and p.ends_at > c.slot_start
    )
    and not exists (
      select 1 from public.appointments a
      where a.business_id = c.business_id
        and a.status in ('pending', 'confirmed', 'completed')
        and tstzrange(a.starts_at, a.blocks_until, '[)')
            && tstzrange(c.slot_start, c.slot_end + c.buffer, '[)')
    )
  order by c.slot_start;
$$;

revoke execute on function public.get_available_slots(uuid, date) from public;
grant execute on function public.get_available_slots(uuid, date) to anon, authenticated;