
begin;
create extension if not exists pgtap with schema extensions;
select plan(15);

insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-0000-0000-0000000000a1', 'o@test.local', '{"role":"business_owner"}'),
  ('00000000-0000-0000-0000-0000000000c1', 'c1@test.local', '{}'),
  ('00000000-0000-0000-0000-0000000000c2', 'c2@test.local', '{}');

insert into public.businesses (id, owner_id, category_id, name, slug) values
  ('00000000-0000-0000-0000-0000000000b1', '00000000-0000-0000-0000-0000000000a1',
   (select id from public.categories where slug = 'barber-shops'), 'Test Shop', 'test-shop');

insert into public.services (id, business_id, name, price, duration_minutes) values
  ('00000000-0000-0000-0000-0000000000e1', '00000000-0000-0000-0000-0000000000b1', 'Cut', 15, 30);

insert into public.working_hours (business_id, day_of_week, opening_time, closing_time)
select '00000000-0000-0000-0000-0000000000b1', d, '09:00', '12:00' from generate_series(1, 7) d;

-- A slot one week ahead, kept in a setting so every role can read it.
select set_config('test.slot',
  (((now() at time zone 'Asia/Baku')::date + 7 + time '09:00') at time zone 'Asia/Baku')::text, true);

create function pg_temp.sign_in(p_who text) returns void language sql as $$
  select set_config('request.jwt.claims',
    json_build_object('sub', '00000000-0000-0000-0000-0000000000' || p_who)::text, true)
$$;

select is_empty(
  $$select relname from pg_class c join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relkind = 'r' and not c.relrowsecurity$$,
  'every public table has RLS');

select is_empty(
  $$select table_name from information_schema.role_table_grants
    where table_schema = 'public' and grantee = 'anon' and privilege_type <> 'SELECT'$$,
  'anon cannot write');

select pg_temp.sign_in('c1');
set local role authenticated;

select lives_ok(
  $$select public.create_appointment('00000000-0000-0000-0000-0000000000e1', current_setting('test.slot')::timestamptz)$$,
  'a customer books a free slot');

select is((select count(*) from public.appointments), 1::bigint, 'and sees the booking');

reset role;
select pg_temp.sign_in('c2');
set local role authenticated;

select throws_ok(
  $$select public.create_appointment('00000000-0000-0000-0000-0000000000e1', current_setting('test.slot')::timestamptz)$$,
  'BK003', null, 'the same slot cannot be booked twice');

select is((select count(*) from public.appointments), 0::bigint, 'another customer sees nothing');

select throws_ok(
  $$select public.set_appointment_status((select id from public.appointments), 'confirmed')$$,
  'BK007', null, 'a customer cannot change a status');

reset role;
select pg_temp.sign_in('a1');
set local role authenticated;

select throws_ok(
  $$select public.create_appointment('00000000-0000-0000-0000-0000000000e1', current_setting('test.slot')::timestamptz + interval '1 hour')$$,
  'BK004', null, 'an owner cannot book their own business');

select lives_ok(
  $$select public.set_appointment_status((select id from public.appointments), 'confirmed')$$,
  'the owner confirms');

select throws_ok(
  $$select public.set_appointment_status((select id from public.appointments), 'confirmed')$$,
  'BK011', null, 'but only once');

reset role;
select pg_temp.sign_in('c1');
set local role authenticated;

select throws_ok(
  $$select public.create_review((select id from public.appointments), 5)$$,
  'BK012', null, 'no review before the visit is completed');

-- Rescheduling tests
select throws_ok(
  $$select public.reschedule_appointment(
    (select id from public.appointments),
    current_setting('test.slot')::timestamptz
  )$$,
  'BK010', null, 'a customer cannot reschedule to the same time');

select lives_ok(
  $$select public.reschedule_appointment(
    (select id from public.appointments),
    current_setting('test.slot')::timestamptz + interval '30 minutes'
  )$$,
  'a customer can reschedule 30 minutes later');

reset role;
set local role anon;

select throws_ok(
  $$select public.create_appointment('00000000-0000-0000-0000-0000000000e1', now())$$,
  '42501', null, 'anon cannot book');

select throws_ok(
  'select * from public.reviews',
  '42501', null, 'anon cannot read the reviews table');

select * from finish();
rollback;
