create extension if not exists pg_net;

alter table public.notifications
  add column emailed_at timestamptz,
  add column email_attempts integer not null default 0,
  add column email_claimed_at timestamptz;

-- Old notifications must not be emailed now.
update public.notifications set emailed_at = now();

create function public.claim_pending_emails(p_limit integer default 10)
returns table (id uuid, email text, title text, message text)
language sql security definer set search_path = ''
as $$
  with picked as (
    select n.id, p.email
    from public.notifications n
    join public.profiles p on p.id = n.user_id
    where n.emailed_at is null and n.email_attempts < 3
      and n.created_at > now() - interval '1 day'
      and (n.email_claimed_at is null or n.email_claimed_at < now() - interval '10 minutes')
      and p.email is not null
      and p.email !~* '@(example\.(com|org)|[^@]*\.invalid)$'
    order by n.created_at
    limit least(greatest(p_limit, 1), 50)
    for update of n skip locked
  ),
  claimed as (
    update public.notifications n
       set email_attempts = n.email_attempts + 1, email_claimed_at = now()
      from picked
     where n.id = picked.id
    returning n.id, picked.email, n.title, n.message
  )
  select * from claimed;
$$;

create function public.mark_email_sent(p_id uuid)
returns void language sql security definer set search_path = ''
as $$ update public.notifications set emailed_at = now() where id = p_id; $$;

revoke execute on function public.claim_pending_emails(integer) from public, anon, authenticated;
revoke execute on function public.mark_email_sent(uuid) from public, anon, authenticated;
grant execute on function public.claim_pending_emails(integer) to service_role;
grant execute on function public.mark_email_sent(uuid) to service_role;

select cron.schedule('queueless-emails', '*/5 * * * *', $job$
  select net.http_post(
    url := (select decrypted_secret from vault.decrypted_secrets where name = 'project_url')
      || '/functions/v1/send-emails',
    headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-secret',
      (select decrypted_secret from vault.decrypted_secrets where name = 'cron_secret')),
    body := '{}'::jsonb,
    timeout_milliseconds := 30000
  )
  where exists (select 1 from vault.decrypted_secrets where name = 'cron_secret');
$job$);