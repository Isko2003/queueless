# QueueLess

Less waiting. More living. A booking platform where customers find local services and book a free time, and business owners run their schedule.

**Live demo:** https://queueless-dev.vercel.app (demo businesses are fictional)

## What I Learned

Building QueueLess taught me how to structure a full-stack application
and connect a React frontend to a real backend using Supabase.
I learned to think beyond individual features by considering database
security, user experience, accessibility, and production reliability.
I also learned that successful deployment requires more than a passing
build — it requires testing the actual application in a live environment.

## Features

- Search by name, service, location and category
- Availability computed in the database, with no double booking
- Customer dashboard: cancel, reschedule, waiting list, profile
- Business dashboard: services, hours, booking management, analytics
- In-app (realtime) and email notifications, reminders

## Stack

React 19, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, React Hook Form, Zod, Recharts, Supabase (Postgres, Auth, Storage, Realtime, Edge Functions), Vitest, Playwright, Vercel.

## Engineering highlights

- An exclusion constraint resolves concurrent bookings, verified with a two-request script.
- Authorisation lives in Row Level Security, column grants and checked functions.
- Email uses an outbox with retries and idempotency keys.
- CI runs lint, tests, a bundle budget and end-to-end tests with accessibility and CSP checks.

## Run locally

```bash
npm ci
cp .env.example .env.local   # add your project URL and publishable key
npx supabase link --project-ref <ref>
npx supabase db push --remote
npm run dev
```

Run `supabase/demo-seed.sql` in the SQL editor for demo data. Email also needs the `send-emails` function, its secrets and the Vault entries (see `docs/NOTIFICATIONS_DESIGN.md`).

| Command             | Purpose                                   |
| ------------------- | ----------------------------------------- |
| `npm run check`     | format, lint, tests, build, bundle budget |
| `npm run test:e2e`  | Playwright tests                          |
| `npm run gen:types` | database types                            |

## Known limitations

- Reviews and ratings have a database model but no interface.
- Without a verified domain, email reaches only the provider account owner; password reset works only for team addresses.
- No email confirmation or CAPTCHA.
- End-to-end tests use the live demo database.
- The free database project pauses when idle.

## Documentation

[Architecture](docs/ARCHITECTURE.md) · [Database](docs/DATABASE_DESIGN.md) · [Security](docs/SECURITY.md) · [Deployment](docs/DEPLOYMENT.md)
