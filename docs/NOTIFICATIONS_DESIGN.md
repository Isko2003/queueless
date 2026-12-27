# Notifications and waiting list design (Phase 10)

- Notifications are written by a trigger on appointments, in the same transaction.
- The other party is notified; the actor is not.
- Realtime only signals a change; data is re-read through RLS.

## Steps

1. Booking notifications and Realtime (done after verification)
2. Waiting list
3. Reminders and expiry of pending requests
4. Email
5. Checkpoint and closure
