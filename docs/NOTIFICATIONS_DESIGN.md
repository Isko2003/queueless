# Notifications and waiting list design (Phase 10)

- Notifications are written by a trigger on appointments, in the same transaction.
- The other party is notified; the actor is not.
- Realtime only signals a change; data is re-read through RLS.

## Steps

1. Booking notifications and Realtime (done)
2. Waiting list (done)
3. Reminders and expiry of pending requests (done)
4. Email (done)
5. Checkpoint and closure

## Waiting list

- A freed time notifies only the oldest matching active entry; nothing is reserved.
- Booking the service on that date closes the entry.
- Limits: changes to hours or blocked time do not notify; notified entries expire in Step 3.

## Reminders and expiry

- pg_cron runs `run_maintenance` every 15 minutes. No client role can execute it.
- Confirmed appointments get one reminder per start time, up to 24 hours ahead.
- Unanswered pending requests are rejected at their start time.
- Waiting entries expire after their date, or 12 hours after notification. The next person is not notified automatically.
- A paused Supabase project does not run cron.

## Email

- Gmail SMTP is used for both Supabase Auth emails and application notification emails.
- Auth emails use Supabase Auth custom SMTP settings; application notifications use the `send-emails` Edge Function with Nodemailer.
- `notifications` is the email outbox. `send-emails` runs every 5 minutes and processes up to 10 pending emails per run, with at most 3 attempts.
- Delivery is at-least-once: an email may be delivered more than once if SMTP accepts it but the database is not updated successfully afterward.
- Gmail account sending limits apply. Daily sending limits may affect delivery when usage is high.
- The function is protected by `x-cron-secret`; the secret lives in function secrets and Vault, never in the repository.
- No email preferences or unsubscribe yet.
