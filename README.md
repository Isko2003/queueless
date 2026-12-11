# QueueLess

Less Waiting. More Living.

+🚧 In development.

## What is QueueLess?

QueueLess is a reservation platform that lets customers book appointments with service businesses and helps businesses manage those bookings.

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

## Status

- Authentication and the landing page are implemented, and the database schema is in progress. Business discovery, booking and the dashboards are planned and not available yet. See `docs/PROGRESS.md` for detailed status.
