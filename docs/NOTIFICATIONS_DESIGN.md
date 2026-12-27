# Notifications and waiting list design (Phase 10)

- Notifications are written by a trigger on appointments, in the same transaction.
- The other party is notified; the actor is not.
- Realtime only signals a change; data is re-read through RLS.

## Steps

1. Booking notifications and Realtime (done)
2. Waiting list (done)
3. Reminders and expiry of pending requests (done)
4. Email
5. Checkpoint and closure

## Waiting list

- A freed time notifies only the oldest matching active entry; nothing is reserved.
- Booking the service on that date closes the entry.
- Limits: changes to hours or blocked time do not notify; notified entries expire in Step 3.

## Reminders and expiry

- pg_cron runs run_maintenance every 15 minutes. No client role can execute it.
- Confirmed appointments get one reminder per start time, up to 24 hours ahead.
- Unanswered pending requests are rejected at their start time.
- Waiting entries expire after their date, or 12 hours after notification. The next person is not notified automatically.
- A paused Supabase project does not run cron.
