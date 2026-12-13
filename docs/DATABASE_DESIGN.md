# Database design (Phase 5)

Status: approved 2026-12-10. Update this file when the schema changes.

## Principles

1. Time is `timestamptz` (UTC). The business timezone lives in `businesses.timezone`; working hours are local `time` values.
2. Money is `numeric(10,2)`. Currency is AZN in v1.
3. Every table: UUID primary key, RLS enabled, `revoke all` first, then only the grants the app needs.
4. Day of week is ISO (1 = Monday ... 7 = Sunday).
5. Ownership chain uses `on delete cascade`. `categories` use `restrict`. A service with appointments cannot be deleted; the owner deactivates it.
6. Fixed workflows are enums: `appointment_status`, `waiting_list_status`, `notification_type`.

## Decisions

- One owner has one business (`businesses.owner_id` unique).
- One business has one calendar (no staff or resources in v1).
- Deleting a user cascades to their data. Anonymising instead is a production follow-up.
- `businesses.country` is an ISO 3166-1 alpha-2 code; display names come from `Intl.DisplayNames`.
- Only a profile with role `business_owner` can create a business (insert policy). Owners cannot delete a business; they deactivate it.
- Clients write businesses through column-level grants only. `owner_id` can be set on insert (RLS requires it to be the caller's own id) but never updated. `rating_*`, `is_demo` and timestamps are never client-writable.
- `owner_id` is a readable opaque UUID; it is not personal data.
- RLS asymmetry: INSERT violations raise an error; UPDATE and DELETE on rows the user cannot see affect 0 rows silently. The app must check affected rows.
- working_hours supports a single same-day interval per day; overnight hours are not supported. Breaks cover lunch.
- public.owns_business(uuid) is a security invoker helper for ownership policies.
- appointments reference services through a composite key (service_id, business_id), so a service must belong to the same business. The key is DEFERRABLE INITIALLY DEFERRED so cascade deletes work in any order; deleting a service that has appointments fails at commit.
- Pending appointments hold their slot. Add automatic expiry of unanswered pending requests (Phase 7 or 10).
- Clients have SELECT only on appointments. Direct writes fail with permission denied (42501); no RLS asymmetry applies because there is no write privilege.
- waiting_list references services with a composite key and ON DELETE CASCADE (entries are ephemeral), unlike appointments which keep history.
- Customers can only cancel waiting list entries (column grant on status plus a WITH CHECK of 'cancelled'). Other transitions belong to server functions.
- The "date not in the past" rule is in the RLS policy because current_date is not immutable (CHECK cannot use it).
- Notifications are written by server functions.
- Realtime uses Postgres Changes (RLS filters INSERT and UPDATE; DELETE events are not filtered, clients cannot delete).
- Broadcast with realtime.broadcast_changes() is the scalable alternative.
- businesses.rating_avg/rating_count are maintained by a security definer trigger that locks the business row, so concurrent reviews cannot write stale aggregates.
- A review requires the author's own completed appointment at the same business.

## Tables

| Table           | Key columns                                                                                                                                                                                                                                             | Constraints                                                                                    |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| categories      | name, slug, description, sort_order                                                                                                                                                                                                                     | unique slug and name; seeded in a migration                                                    |
| businesses      | owner_id, category_id, name, slug, description, address, city, country, phone, email, logo_url, cover_image_url, timezone, buffer_minutes, slot_interval_minutes, auto_confirm, cancellation_notice_hours, rating_avg, rating_count, is_active, is_demo | unique owner_id and slug, slug format check, buffer >= 0                                       |
| services        | business_id, name, description, price, duration_minutes, is_active                                                                                                                                                                                      | price >= 0, duration 5-480, unique (business_id, name)                                         |
| working_hours   | business_id, day_of_week, opening_time, closing_time, is_closed                                                                                                                                                                                         | unique (business_id, day_of_week), closing > opening when open                                 |
| business_breaks | business_id, day_of_week, start_time, end_time                                                                                                                                                                                                          | end > start                                                                                    |
| blocked_periods | business_id, starts_at, ends_at, reason                                                                                                                                                                                                                 | ends > starts                                                                                  |
| appointments    | customer_id, business_id, service_id, starts_at, ends_at, blocks_until, status, total_price, customer_notes, status_reason                                                                                                                              | ends > starts, overlap exclusion                                                               |
| waiting_list    | customer_id, business_id, service_id, preferred_date, preferred_start_time, preferred_end_time, status, notified_at                                                                                                                                     | partial unique (customer_id, service_id, preferred_date) where status in ('active','notified') |
| notifications   | user_id, type, title, message, appointment_id, is_read                                                                                                                                                                                                  | cascade on appointment                                                                         |
| reviews         | customer_id, business_id, appointment_id, rating, comment                                                                                                                                                                                               | unique appointment_id, rating 1-5                                                              |

`appointments.total_price` is a snapshot of the price at booking time. `blocks_until` is `ends_at` plus the buffer at booking time. `rating_avg` and `rating_count` are maintained by a trigger on `reviews`. `businesses.is_demo` drives the visible demo label.

## Double-booking guarantee

```sql
alter table public.appointments
  add constraint appointments_no_overlap
  exclude using gist (
    business_id with =,
    tstzrange(starts_at, blocks_until, '[)') with &&
  ) where (status in ('pending', 'confirmed', 'completed'));
```

Two active appointments of one business cannot overlap. `[)` means adjacent slots are allowed. `cancelled` and `rejected` free the slot. The constraint closes the race condition; the booking function (Phase 7) validates working hours, breaks and the past.

## Access model

Appointment writes go through `security definer` functions only; nobody gets direct INSERT, UPDATE or DELETE on `appointments`.

| Table                                    | Read                                                           | Direct write                                                                        |
| ---------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| categories                               | everyone                                                       | none                                                                                |
| businesses                               | everyone (active), owner (own)                                 | owner: create and update allowed columns; never update `owner_id`, never `rating_*` |
| services, working_hours, business_breaks | everyone (active business)                                     | owner CRUD on own business                                                          |
| blocked_periods                          | owner only                                                     | owner CRUD                                                                          |
| appointments                             | customer (own), owner (own business)                           | none (functions only)                                                               |
| waiting_list                             | customer (own), owner (own business)                           | customer creates and cancels own                                                    |
| notifications                            | own only                                                       | own `is_read` only                                                                  |
| reviews                                  | everyone                                                       | customer, only for own completed appointment                                        |
| profiles                                 | own; owners read customers with appointments at their business | own: full_name, phone, avatar_url                                                   |

Customers get free slots from `get_available_slots`, which returns only free times. `notifications` joins the Realtime publication (Realtime applies RLS).

## Indexes

Foreign keys are not indexed automatically. Add: businesses(owner_id), (category_id), (city); The unique (business_id, name) index on services and (business_id, day_of_week) on working_hours also serve lookups by business_id (leftmost prefix). appointments(business_id, starts_at), (customer_id, starts_at); notifications(user_id, is_read, created_at desc); waiting_list(business_id, preferred_date) where status = 'active'. Name search (`pg_trgm`) arrives in Phase 6. appointments(service_id, business_id)

## Migration plan

1. Extensions and enums
2. categories and businesses (RLS, category seed)
3. services, working_hours, business_breaks, blocked_periods
4. appointments (exclusion, indexes, RLS, profiles policy for owners)
5. waiting_list, notifications, reviews (rating trigger, Realtime)
6. `supabase/seed.sql` (not a migration, `is_demo = true`)

After every migration: regenerate `src/types/database.types.ts`, run `npm run check`.
