# Booking engine design (Phase 7)

- Availability is computed in the database (`get_available_slots`, security definer, free times only).
- Dates are business-local; instants are timestamptz. Horizon: 90 days.
- A service must end by closing time and must not overlap breaks or blocked periods. The buffer may pass closing and breaks but not another appointment.
- `create_appointment` validates against get_available_slots; the exclusion constraint closes the race.
- Limitation: no DST edge-case handling (the default zone Asia/Baku has none).
- Supabase may warn that a security definer function is callable by anon. This is intentional.

## create_appointment

- Security definer, authenticated only. The client sends service, start time and notes; customer, price, duration and status come from the database.
- Validates through get_available_slots; the exclusion constraint resolves concurrent attempts (mapped to BK003).
- Error codes BK001-BK006 are a contract with the UI.
- At most 5 future pending requests per customer (soft limit).
- Notifications and expiry of pending requests arrive in Phase 10.

## Steps

1. get_available_slots (done after SQL tests) (done)
2. create_appointment with concurrency handling (done)
3. Booking page: date and slot picker (done)
4. Review, confirm and confirmation screen (done)
5. Checkpoint and phase closure (done)

## Booking page

Route /business/:slug/book?service=&date= (authenticated). Dates use the business time zone via Intl (no date-fns). Only the selected start is stored; the slot is derived from the current list.

## Confirmation

- useMutation with no retry and networkMode 'always': an offline booking fails at once and is never queued.
- On settle the slot queries are invalidated.
- /booking/confirmation/:appointmentId reads the appointment through RLS.
- Known limitation: if the response is lost after the database commits, a second attempt reports BK003.
