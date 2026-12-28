# Architecture

```mermaid
flowchart LR
  UI[React SPA on Vercel] --> API[Supabase API]
  API --> DB[(Postgres with RLS)]
  UI --> ST[Storage]
  DB --> RT[Realtime] --> UI
  CRON[pg_cron] --> DB
  CRON --> FN[Edge Function] --> MAIL[Resend]
  FN --> DB
```

## Layers

`pages → features → shared`. Components call feature hooks; hooks call `api.ts`; only that layer talks to Supabase.

## Booking integrity

1. `get_available_slots` returns free times only.
2. `create_appointment` takes service, time and notes; price and status come from the database.
3. The exclusion constraint settles races.

## Trade-offs

- Database functions keep rules in one place but need SQL tests and documentation.
- A single-page app is simple to host but cannot return a real HTTP 404.
