# Customer dashboard design (Phase 8)

- Cancel rules live in cancel_appointment: pending until start, confirmed only outside the notice period (BK007-BK009).
- Tabs are links with ?tab=. History holds past and completed, Cancelled holds cancelled and rejected.
- Lists are limited to 200 rows (pagination is a follow-up).
- Notification UI arrives in Phase 10 together with notification creation.

## Steps

1. Appointment lists and cancellation (done)
2. Rescheduling (done)
3. Profile settings and avatar (Storage) (done)
4. Overview statistics and recent activity
5. Checkpoint and closure (done)

## Rescheduling

- reschedule_appointment updates the same row, so a failure keeps the old time.
- Same window rules as cancellation (BK007-BK010). Without auto confirm the status returns to pending. The price snapshot is kept, the duration is the current one.
- get_available_slots ignores p_exclude_appointment_id only for the caller's own appointment.

## Profile

- Public avatars bucket (2 MB, JPG/PNG/WebP), one folder per user. profiles.avatar_url stores the storage path and a check constraint limits it to the user's folder.

## Overview

- Stats, the next appointment and recent activity are derived from the appointments query (at most 200 rows).
- "Completed" stays 0 until the business can complete appointments (Phase 9).
- Recent activity shows the last change of each appointment, not an event log.
- Appointment times use the business time zone, activity times use the viewer's.
