# Booking engine design (Phase 7)

- Availability is computed in the database (`get_available_slots`, security definer, free times only).
- Dates are business-local; instants are timestamptz. Horizon: 90 days.
- A service must end by closing time and must not overlap breaks or blocked periods. The buffer may pass closing and breaks but not another appointment.
- `create_appointment` validates against get_available_slots; the exclusion constraint closes the race.
- Limitation: no DST edge-case handling (the default zone Asia/Baku has none).
- Supabase may warn that a security definer function is callable by anon. This is intentional.

## Steps

1. get_available_slots (done after SQL tests)
2. create_appointment with concurrency handling
3. Booking page: date and slot picker
4. Review, confirm and confirmation screen
5. Checkpoint and phase closure
