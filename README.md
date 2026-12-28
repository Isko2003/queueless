Live demo: https://queueless-dev.vercel.app/

# QueueLess

Less Waiting. More Living.

🚧 In development.

## What is QueueLess?

QueueLess is a reservation platform that lets customers book appointments with service businesses and helps businesses manage those bookings.

## Features

### Implemented

- Authentication
- Landing page
- Business discovery: search by name, service, location and category, sorting, numbered pagination and business detail pages (online booking is planned for Phase 7)
- Online booking with server-side availability and double-booking prevention
- Customer dashboard: appointments, cancellation, rescheduling, profile and avatar
- Business dashboard: profile, services, schedule, booking management and analytics

### Planned

## Tech Stack

- React
- TypeScript
- Tailwind CSS
- Vite
- React Router
- TanStack Query
- React Hook Form and Zod
- Supabase (PostgreSQL, Authentication, Row Level Security)
- Vitest
- Lucide
- Inter (Fontsource)

## Getting Started

**Requirements:** Node.js 22.22+ (22.x, 24.x or 26+) and a Supabase project

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file and fill in your Supabase project URL and publishable key:

   ```bash
   cp .env.example .env.local
   ```

3. Start the dev server:

   ```bash
   npm run dev
   ```

4. Run the e2e test:
   ```bash
   npm run test:e2e
   ```

## Status

Authentication, the landing page, business discovery and business detail pages are implemented. Online booking and dashboards are planned for upcoming phases. See `docs/PROGRESS.md` for detailed status.

## Known Limitations

- **Email delivery:** Supabase's default SMTP service only sends authentication emails to authorized project team members and is not suitable for production use. Password reset and other authentication emails require a custom SMTP provider, such as Resend. Resend integration for application notifications does not automatically configure Supabase Auth email delivery.

- **Email verification and CAPTCHA:** Email confirmation and CAPTCHA protection are currently disabled. Users can create accounts without verifying email ownership, and the application has no CAPTCHA-based protection against automated registrations. Business creation permissions are still governed by application logic and database RLS policies.

- **Supabase Free Plan:** Free-tier projects may be automatically paused after seven days of insufficient database activity. A paused project makes the demo temporarily unavailable until the project is restored.
