# Business dashboard design (Phase 9)

- One business per owner; new businesses are hidden until the owner publishes them.
- The slug is set at creation and never changes.
- Deactivating hides the business from the public and blocks new bookings.

## Steps

1. Business profile (done after verification)
2. Services (done)
3. Working hours, breaks and blocked periods (done)
4. Appointment management (confirm, reject, complete) (done)
5. Overview and analytics (done)
6. Checkpoint and closure (done)

## Services

- Owners create, edit, deactivate and delete services through RLS. A service with appointments cannot be deleted, only deactivated.

## Schedule

- The week is saved atomically by save_working_hours (security invoker).
- Blocked periods are entered in business local time and converted by the database.
- Changes never cancel existing bookings.

## Bookings

- Owners change status through set_appointment_status (BK007, BK011).
- Customers keep read access to services and businesses they booked, even when deactivated.

## Analytics

- get_business_analytics aggregates in the database (security invoker, owner only).
- Revenue counts completed bookings. Days follow the business time zone.
