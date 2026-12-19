# QueueLess – Project Handover

## 1. Project Overview

QueueLess is a SaaS appointment-booking platform designed to help customers discover businesses, book services and manage appointments.

**Technology stack:**

- React
- TypeScript
- Vite
- Tailwind CSS v4
- Supabase
- PostgreSQL
- TanStack Query
- React Router
- Vitest

**Repository path:** `C:\dev\queueless`

## 2. Current Git State

Last confirmed branch: `phase-5-database`

Latest confirmed commits:

| Commit    | Description                                      |
| --------- | ------------------------------------------------ |
| `92fac73` | docs: fix project standards roadmap              |
| `81e3829` | docs: update project progress for database phase |
| `1cc74b3` | docs: update project progress for database phase |

The developer reported a clean working tree after the latest commit.

Always verify the actual Git state before making changes. Do not assume these commit references are still the latest.

## 3. Project Progress

### Completed phases

- Phase 1: Project initialization.
- Phase 2: Design system.
- Phase 3: Landing page – all 10 sections and visual upgrade completed.
- Phase 4: Authentication – Supabase authentication, profiles, role validation, route guards and password reset implemented.

### Current phase

**Phase 5 – Database (In Progress)**

The following migration files were present during the developer's inspection on 2026-12-11:

1. `20261207204802_create_profiles.sql`
2. `20261210191634_extensions_and_enums.sql`
3. `20261210201826_categories_and_businesses.sql`
4. `20261211080312_business_services_and_schedule.sql`

The profiles migration is separate from the numbered database design migration plan.

### Implemented database functionality

- Profiles
- Extensions and enums
- Categories
- Businesses
- Services
- Working hours
- Business breaks
- Blocked periods
- RLS policies
- Column-level grants and revokes
- Database constraints and indexes
- Business ownership helper

Migration 3 tests 1–9 were reported as passed by the developer.

Phase 6 in progress. Steps 1-4 done (search function, data layer, URL contract, Explore page). Step 5 next: Featured Businesses from the database, remove BusinessSummary and demo-businesses.ts. Unverified items are listed in PROGRESS.md.

### Latest reported project verification

`npm run check`:

- Prettier: PASS
- ESLint: PASS
- Vitest: 7 test files, 55 tests passed
- TypeScript: PASS
- Vite production build: PASS

Non-blocking warning: JavaScript bundle exceeds 500 kB after minification.

These results are historical developer-reported results. Re-run checks when necessary.

## 4. Database Design

The approved database design is documented in:

`docs/DATABASE_DESIGN.md`

Important decisions:

- All primary keys use UUID.
- Timestamps use `timestamptz` and are stored in UTC.
- Business timezone is stored separately.
- Money uses `numeric(10,2)`.
- Currency for v1 is AZN.
- ISO weekday numbering: Monday = 1, Sunday = 7.
- One owner has one business.
- One business has one calendar.
- No staff/resource scheduling in v1.
- RLS and minimum required permissions are mandatory.
- Appointment writes must use controlled database functions.
- Double booking must be prevented at database level.

Read the complete database design before implementing further migrations.

## 5. Remaining Database Work

The next planned database migration is:

**Migration 4 – Appointments**

Before implementation:

1. Inspect the actual existing schema and migrations.
2. Review all related RLS policies and grants.
3. Compare the implementation with `docs/DATABASE_DESIGN.md`.
4. Identify dependencies and potential conflicts.
5. Explain the proposed architecture before writing SQL.
6. Wait for developer confirmation before implementation.

Planned appointment requirements include:

- Foreign keys and integrity constraints.
- Appointment status management.
- Double-booking exclusion constraint.
- Appropriate indexes.
- Customer and business-owner read policies.
- Controlled appointment writes without direct client INSERT, UPDATE or DELETE permissions.
- Appropriate customer profile visibility for business owners.

After Migration 4:

- Test constraints and RLS thoroughly.
- Regenerate database types using `npm run gen:types`.
- Run `npm run check`.
- Update documentation only after the developer confirms actual results.

Later work:

- Migration 5: Waiting list, notifications and reviews.
- Migration 6: Demo seed.
- Complete Phase 5 before starting Phase 6.

## 6. Required Documentation

Read these files before continuing:

1. `docs/PROGRESS.md`
2. `docs/PROJECT_STANDARDS.md`
3. `docs/DATABASE_DESIGN.md`
4. `docs/HANDOVER.md`

Also inspect:

- `supabase/migrations/`
- `src/types/database.types.ts`
- `package.json`

## 7. Mentoring and Development Protocol

The developer wants a mentoring-oriented collaboration, not autonomous implementation.

Follow these rules:

- Explain everything in Azerbaijani.
- All code, comments, UI text and commit messages must be in English.
- Explain concepts before implementation.
- Work on one logical unit at a time.
- Prefer simple, explicit and maintainable solutions.
- Explain SQL, PostgreSQL, Supabase, RLS, constraints and security decisions clearly.
- Ask the developer to predict expected test results when appropriate.
- Do not skip verification steps.
- Never claim a test passed unless the developer provides the actual result.
- Never invent database state, migration status, Git history or commit hashes.
- Inspect existing code before modifying it.
- Avoid unnecessary refactoring and unrelated changes.
- Make one logical change per commit.
- Update documentation after major milestones.

## 8. First Response Requirement

When receiving this handover:

**Do not write code or create migrations immediately.**

First:

1. Confirm the repository and current branch.
2. Inspect `git status` and recent commit history.
3. Read the four documentation files listed above.
4. Inspect the actual migration directory.
5. Compare the repository state with this handover document.
6. Report any inconsistencies or outdated information.

Then explain the current project state and propose the next logical step.

Wait for the developer's approval before implementing anything.

---

**Important:** This handover is a snapshot of the project as reported on 2026-12-11. The actual repository and database state always take precedence over this document.
