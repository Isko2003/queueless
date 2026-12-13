-- Lets one exclusion constraint combine equality on business_id with time-range
-- overlap (see the appointments table).
create extension if not exists btree_gist with schema extensions;

create type public.appointment_status as enum (
  'pending',
  'confirmed',
  'cancelled',
  'completed',
  'rejected'
);

create type public.waiting_list_status as enum (
  'active',
  'notified',
  'booked',
  'cancelled',
  'expired'
);

create type public.notification_type as enum (
  'booking_requested',
  'booking_confirmed',
  'booking_cancelled',
  'booking_rejected',
  'booking_rescheduled',
  'waiting_list_slot_available',
  'appointment_reminder'
);