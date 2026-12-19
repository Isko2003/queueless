# QueueLess – Project Progress

## Working Protocol

- Mentoring mode: concept, architecture, implementation, code explanation, testing, developer participation, confirmation.
- Explanations are in Azerbaijani. Code, comments, UI text and commit messages are in English.
- Each message completes one logical unit.
- Verification is recorded only after the developer runs the relevant checks and reports the actual result.
- One logical change per commit.
- Commit hashes are copied from actual Git history, never invented.
- Documentation must be updated after every major milestone.
- Always inspect existing code, migrations and database state before making changes.
- Never assume that a planned feature or migration has been implemented.
- Phase 5 must be completed and verified before starting Phase 6.

---

## Phase 3: Landing Page (DONE)

- Completed all 10 sections: Navbar, Hero with illustrative booking preview, Search, How It Works timeline, Categories, Featured Businesses with labelled demo data, Why QueueLess, Business Benefits, CTA and Footer.
- Visual upgrade: sticky Navbar, alternating section backgrounds, scroll reveal with reduced-motion support.
- Accessibility: skip link, global focus ring, per-page titles and scroll reset on navigation.
- Vitest coverage was added.

**Verification (developer-reported):**

- `npm run check`: PASS.
- Lighthouse on production preview:
  - Performance: 98–100
  - Accessibility: 96
  - Best Practices: 100
  - SEO: 82 before the meta description update.

**Known follow-ups:** See `docs/PROJECT_STANDARDS.md`, section 12.

---

## Phase 4: Authentication (DONE)

**Branch:** `phase-4-authentication`

Completed:

- Supabase client with validated environment configuration.
- `profiles` table, role trigger and RLS.
- Generated database types.
- `AuthProvider` and `useAuth`.
- Registration with database-side role validation.
- Login and password reset.
- TanStack Query with `useProfile`.
- Route guards: guest-only, protected and role.
- Safe redirect helper.
- Lazy-loaded pages.

**Last known phase commit:** `3421591`

**Merge commit:** `833ad2a`

**Verification (developer-reported):**

- `npm run check`: PASS at the time, with 50 tests before later schema additions.
- Manual role trigger verification through the form and a direct API call.
- Password reset verified with a real email.

**Known follow-ups:** See `docs/PROJECT_STANDARDS.md`, section 12.

---

### Phase 5: Database (done, branch `phase-5-database`)

- Completed: five migrations (extensions and enums; categories and businesses; services and schedule; appointments with the overlap exclusion constraint; waiting list, notifications and reviews with a rating trigger and Realtime), RLS on every table, column-level grants, generated types, `gen:types` script, demo seed script.
- Verification (developer-reported): SQL checks per migration: 2 (exclusion demo), 8, 34, 19 and 45; RLS, grants and function audit queries; `npm run check` passes (55 tests).
- Last commit on the branch: fill in. Merge commit: fill in after the merge.
- Audit (developer-reported): RLS enabled on 11 of 11 public tables; anon has SELECT only on 6 public tables; client writes limited to explicit columns; two SECURITY DEFINER functions, both with an empty search_path; demo seed verified (8 businesses, 19 services).
- Last commit on the branch and merge: PR #3, merge commit `b140654` (developer-reported).
- Advisors (developer-reported): Security and Performance Advisor show no errors. Supabase CLI updated to 3.6.0.

**Branch:** `phase-5-database`

### Existing migration files

The developer inspected `supabase/migrations/` on 2026-12-11. Four migration files were present:

1. `20261207204802_create_profiles.sql`
2. `20261210191634_extensions_and_enums.sql`
3. `20261210201826_categories_and_businesses.sql`
4. `20261211080312_business_services_and_schedule.sql`

The profiles migration is separate from the numbered database design migration plan.

### Completed implementation

- Profiles database migration.
- Extensions and enums migration.
- Categories and businesses migration.
- Database types generation script.
- Generated Supabase database types.
- Services and scheduling migration.
- Database design documentation updated for businesses, services and scheduling.
- RLS, grants, constraints and ownership helper implementation for the completed tables.

### Migration: Services and Scheduling

Implemented tables:

- `services`
- `working_hours`
- `business_breaks`
- `blocked_periods`

Implemented security and database rules:

- PostgreSQL CHECK and UNIQUE constraints.
- Foreign keys.
- Indexes.
- Row Level Security (RLS).
- Column-level GRANT and REVOKE permissions.
- `public.owns_business(uuid)` security-invoker helper function.
- Public access restrictions for inactive businesses and services.
- Owner-only write permissions where specified.
- `services.business_id` is deliberately not updateable through client permissions.

### Migration 3 – Tests 1–9 (PASSED)

All nine test groups were executed. The developer reported the expected results:

1. Owner A successfully inserts a service into their own business. Result: `count = 2`.
2. Owner B cannot insert a service into Owner A's business. Result: `42501` – RLS violation.
3. Updating `business_id` is blocked by column-level permissions. Result: `42501` – permission denied.
4. CHECK and UNIQUE constraints:
   - `23514` – invalid service price.
   - `23514` – invalid service duration.
   - `23505` – duplicate service name.
5. Owner B cannot update or delete Owner A's service. Owner A still sees `Haircut` with price `15.00`.
6. Duplicate working-hours entry for the same business and day is rejected. Result: `23505`.
7. Working-hours constraints:
   - `23514` – invalid opening and closing times.
   - `23514` – invalid day of week.
   - Closed day with NULL opening and closing times is accepted.
8. `owns_business()` returns `true` for Owner A and `false` for Owner B.
9. Anonymous access:
   - Active business: 1 visible service and 2 visible working-hours records.
   - Deactivated service: 0 visible services.
   - Deactivated business: 0 visible services and 0 visible working-hours records.
   - Anonymous execution of `owns_business()` is blocked with `42501`.

**Migration 3 test status:** All 9 test groups passed.

### Latest verification

The developer ran `npm run check` and reported:

- Prettier: PASS.
- ESLint: PASS.
- Vitest: 7 test files passed, 55 tests passed.
- TypeScript (`tsc -b`): PASS.
- Vite production build: PASS.

**Non-blocking warning:**

- Vite reported a JavaScript chunk larger than 500 kB after minification.
- The production build completed successfully.
- Bundle optimization may be considered as a follow-up.

### Current migration status

| Migration | Scope                                               | Status                        |
| --------- | --------------------------------------------------- | ----------------------------- |
| 1         | Extensions and enums                                | Implemented                   |
| 2         | Categories and businesses                           | Implemented                   |
| 3         | Services, working hours, breaks and blocked periods | Implemented; Tests 1–9 passed |
| 4         | Appointments                                        | Not yet created               |
| 5         | Waiting list, notifications and reviews             | Not yet created               |
| 6         | Demo seed                                           | Not yet completed             |

The status above reflects the migration files inspected on 2026-12-11. Always verify the actual repository before relying on this snapshot.

### Remaining work

1. Inspect existing schema and policies before designing Migration 4.
2. Implement appointments, including:
   - Foreign keys and integrity constraints.
   - Double-booking exclusion constraint.
   - Required indexes.
   - Customer and business-owner read policies.
   - Owner access to customer profiles for customers with appointments at their business.
   - No direct client INSERT, UPDATE or DELETE on appointments.
   - Verified: 19 SQL checks (overlap, buffer, composite FK, RLS visibility, deferred FK).
3. Test Migration 4 thoroughly, including RLS and overlapping appointments.
4. Regenerate database types using `npm run gen:types`.
5. Run `npm run check` and report the actual result.
6. Implement and test Migration 5.
7. Implement and verify the demo seed.
8. Update database documentation and progress records after each milestone.
9. Complete Phase 5 before moving to Phase 6 – Business Discovery.

---

## Phase 6: Discovery (IN PROGRESS)

**Branch:** `phase-6-discovery`
**Design:** `docs/DISCOVERY_DESIGN.md` (approved 2026-12-14)

### Completed

- Step 1: ...
- Step 2: ...
- Step 3: ...

### Phase 6: Business discovery (in progress, branch `phase-6-discovery`)

- Completed: discovery design; migration 6 (`search_businesses`, trigram indexes; 29 SQL checks); data layer (query, mapper with a fallback category, query keys); explore URL contract (builder and zod parser in separate files); Explore page (filter form, results, numbered pagination, loading, empty, error and offline states); lazy-loaded Explore page.
- Verification (seen output): `npm run check` passes with 151 tests. Main chunk 580.27 kB (gzip 170.60); ExplorePage 8.93 kB; zod and schemas in separate chunks.
- Verification (developer-reported): offline state and recovery; select changes pushed one history entry per arrow press (fixed with replace); focus stays on the activated page link; landing loaded only the main chunk.
- Not verified: focus when "Next" disappears on the last page; scroll restoration on Back with pagination; Lighthouse for /explore; the full landing-to-explore flow.
- Last commit before Step 5: `6c3607a`.
- Next step: Step 5 (Featured Businesses read from the database).

### Technical decisions

- ...

### Verification

- Developer-reported: ...
- Tool-verified (2026-12-16, clean clone of the branch): ...
- Not yet verified: ...

### Known discrepancies

- ...

### Remaining

- Step 4: ...
- Step 5: ...
- Step 6: ...
- Step 7: ...

**Last code commit at the time of writing:** `...`
**Exact next step:** ...

---

## Current Project Status

- Current phase: Phase 5 – Database.
- Current branch: `phase-5-database`.
- Latest confirmed commit: `1cc74b3` – `docs: update project progress for database phase`.
- Working tree: `docs/PROGRESS.md` has uncommitted changes.
- Latest completed database milestone: Services and Scheduling migration, with SQL Tests 1–9 passed.
- Latest project verification: `npm run check` passed, with 55 tests.
- Next step: Review the existing schema and plan Migration 4 – Appointments.

**Important:** This document is a progress snapshot, not a substitute for repository verification. Always inspect actual migration files, Git history and database state before assuming that a task is completed.
