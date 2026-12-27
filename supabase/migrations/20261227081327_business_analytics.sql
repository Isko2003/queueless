create function public.get_business_analytics(p_business_id uuid, p_days integer default 30)
returns jsonb
language plpgsql stable security invoker set search_path = ''
as $$
declare
  v_timezone text;
  v_today date;
  v_from date;
begin
  select b.timezone into v_timezone from public.businesses b
   where b.id = p_business_id and b.owner_id = (select auth.uid());
  if not found then
    raise exception using errcode = '42501', message = 'Not your business';
  end if;
  v_today := (now() at time zone v_timezone)::date;
  v_from := v_today - (least(greatest(coalesce(p_days, 30), 7), 90) - 1);

  return (
    with mine as (
      select a.customer_id, a.status, a.total_price, a.service_id, a.starts_at,
             (a.starts_at at time zone v_timezone)::date as local_day
      from public.appointments a
      where a.business_id = p_business_id
    ),
    period as (select * from mine where local_day between v_from and v_today),
    daily as (
      select d::date as bucket,
        count(p.status) filter (where p.status in ('pending', 'confirmed', 'completed')) as bookings,
        coalesce(sum(p.total_price) filter (where p.status = 'completed'), 0) as revenue
      from generate_series(v_from::timestamp, v_today::timestamp, interval '1 day') as d
      left join period p on p.local_day = d::date
      group by d
    ),
    popular as (
      select s.name, count(*) as bookings
      from period p join public.services s on s.id = p.service_id
      where p.status in ('pending', 'confirmed', 'completed')
      group by s.id, s.name
      order by count(*) desc, s.name
      limit 5
    )
    select jsonb_build_object(
      'today', (select count(*) from mine
                where local_day = v_today and status in ('pending', 'confirmed', 'completed')),
      'upcoming', (select count(*) from mine
                   where starts_at > now() and status in ('pending', 'confirmed')),
      'pending', (select count(*) from mine where status = 'pending' and starts_at > now()),
      'customers', (select count(distinct customer_id) from mine
                    where status in ('confirmed', 'completed')),
      'revenue', (select coalesce(sum(total_price), 0) from period where status = 'completed'),
      'cancellationRate', (select coalesce(round(
          100.0 * count(*) filter (where status = 'cancelled') / nullif(count(*), 0), 1), 0)
          from period),
      'daily', (select coalesce(jsonb_agg(jsonb_build_object(
          'day', bucket, 'bookings', bookings, 'revenue', revenue) order by bucket), '[]'::jsonb)
          from daily),
      'services', (select coalesce(jsonb_agg(jsonb_build_object(
          'name', name, 'bookings', bookings) order by bookings desc, name), '[]'::jsonb)
          from popular)
    )
  );
end;
$$;

revoke execute on function public.get_business_analytics(uuid, integer) from public, anon;
grant execute on function public.get_business_analytics(uuid, integer) to authenticated;