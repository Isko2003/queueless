# QueueLess – Project Handover

## 1. Project Overview

QueueLess is a SaaS appointment-booking platform designed to help customers discover local businesses, explore services and book appointments.

**Technology stack:**

- React 19
- TypeScript (strict mode)
- Vite 8
- Tailwind CSS v4
- Supabase
- PostgreSQL 17
- TanStack Query v5
- React Router
- React Hook Form
- Zod 4
- Vitest

**Repository:** `Isko2003/queueless`

**Local path:** `C:\dev\queueless`

**Portfolio project:** A learning-oriented SaaS application developed with production-quality architecture, security and testing standards.

## 2. Current Git State

Last confirmed branch: `phase-6-discovery`

Latest confirmed commit at the time of this handover:

| Commit    | Description                                   |
| --------- | --------------------------------------------- |
| `20630bf` | docs: document the featured businesses source |

The developer reported a clean working tree, with the branch synced to `origin/phase-6-discovery`, after this commit.

This is a historical checkpoint, not a guarantee of the current Git state.

**Always verify before making changes:**

```powershell
git branch --show-current
git status
git log -5 --oneline --decorate
git fetch origin
git status -sb
```

Never assume commit references, branch state or working-tree cleanliness are still current.

## 3. Project Progress

### Completed phases

- Phase 1: Project initialization.
- Phase 2: Design system.
- Phase 3: Landing page – all 10 sections and visual upgrade completed.
- Phase 4: Authentication – Supabase authentication, profiles, role validation, route guards and password reset implemented.
- Phase 5: Database – schema, migrations, RLS policies, constraints, appointments, waiting list, notifications and reviews completed.

### Current phase

Phase 6 (discovery) is complete and merged. Phase 7 (booking engine) is next: design first (time zones, slot generation, create_appointment with the overlap constraint), then migrations and the booking flow.

Branch: `phase-6-discovery`

The following steps are completed:

1. **Database search:** Migration 6, `search_businesses` RPC, trigram indexes and 29 SQL checks.
2. **Business data layer:** Types, row-to-UI mappers, fallback category handling, query keys and `useBusinessSearch`.
3. **Explore URL contract:** Search parameter builder and Zod parser separated into different files.
4. **Explore page:** Search and filters, business results, numbered pagination, loading skeletons, empty, error and offline states. Explore page is lazy-loaded.
5. **Featured Businesses:** Landing page reads the newest four active businesses from the database. `BusinessCard` uses `BusinessListing`, the skeleton is shared, and `BusinessSummary` and `demo-businesses.ts` have been removed.

**Next: Step 6 – Business details page at `/business/:slug`.**

Step 7 is the final design checkpoint and Phase 6 closure.

Detailed progress, verification results and outstanding issues are maintained in `docs/PROGRESS.md`.

### Implemented database functionality

- Profiles
- Extensions and enums
- Categories
- Businesses
- Services
- Working hours
- Business breaks
- Blocked periods
- Appointments
- Waiting list
- Notifications
- Reviews
- RLS policies
- Column-level grants and revokes
- Database constraints and indexes
- Business ownership helper
- `search_businesses` discovery RPC

Database architecture and implementation details are documented in `docs/DATABASE_DESIGN.md` and `docs/PROGRESS.md`.

### Latest reported verification

The latest reported full project check for Step 5:

- `npm run check`: PASS
- Vitest: 151 tests passed
- Production build: PASS
- Main chunk: 581.72 kB (gzip 170.92 kB)
- ExplorePage chunk: 7.69 kB
- Zod chunk: 40.22 kB
- Schemas chunk: 83.68 kB

The main JavaScript chunk exceeds Vite's 500 kB warning threshold.

These are historical developer-reported results. Do not claim they represent the current working tree. Re-run checks after relevant changes.

Other verification details and unverified browser checks are recorded in `docs/PROGRESS.md`.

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

Read the database design and inspect the actual migrations before making database changes.

## 5. Remaining Work

Phase 5 database implementation is complete.

### Phase 6 remaining steps

**Step 6 – Business details page**

Implement the business details route:

`/business/:slug`

The page is expected to display:

- Business information and category.
- Active services.
- Service selection.
- Working hours.
- Break periods.
- Appropriate loading, error and not-found states.

Important existing design decisions:

- Fetch business details and related information through an appropriately secured Supabase query.
- Respect RLS policies for all related tables.
- Display working hours in the business's local timezone.
- Do not implement an "Open now" status before timezone handling is implemented in Phase 7.
- Display prices in AZN using `Intl.NumberFormat`.
- Format service durations clearly.
- Booking is not implemented yet. The booking button must remain unavailable and display: `Online booking opens in the next update.`
- Reviews are not part of this page yet; they belong to Phase 10.
- Missing or inactive businesses must display a not-found state with a link back to Explore.
- Update the document title to reflect the business name.

Follow `docs/DISCOVERY_DESIGN.md` for the complete approved design.

**Step 7 – Design checkpoint and Phase 6 closure**

- Review the completed discovery experience.
- Verify accessibility, responsive behaviour and navigation.
- Review outstanding issues in `docs/PROGRESS.md`.
- Update documentation with verified results.
- Complete the phase only after the required checks and review.

### Later phases

Follow the roadmap in `docs/PROJECT_STANDARDS.md`.

Do not implement future-phase functionality prematurely or describe planned features as completed.

Before implementing any database changes:

1. Inspect the actual existing schema and migrations.
2. Review related RLS policies and grants.
3. Compare implementation with the approved database design.
4. Identify dependencies and potential conflicts.
5. Explain the proposed architecture before writing SQL.
6. Wait for developer confirmation before implementation.

## 6. Required Documentation

Read these files before continuing:

1. `docs/PROGRESS.md`
2. `docs/PROJECT_STANDARDS.md`
3. `docs/DISCOVERY_DESIGN.md`
4. `docs/DATABASE_DESIGN.md`
5. `docs/HANDOVER.md`

Also inspect relevant source code, database migrations and `package.json` before implementation.

Important project documentation:

- `docs/PROJECT_STANDARDS.md` – Roadmap, coding standards, quality requirements and decisions.
- `docs/DISCOVERY_DESIGN.md` – Approved Phase 6 discovery architecture and UI behaviour.
- `docs/DATABASE_DESIGN.md` – Database architecture and security requirements.
- `docs/PROGRESS.md` – Completed work, verification results, known discrepancies and next steps.
- `docs/HANDOVER.md` – Current project context and continuation instructions.

Documentation must reflect verified repository state. Do not silently replace developer-reported results with assumptions.

## 7. Mentoring and Development Protocol

The developer wants a mentoring-oriented collaboration, not autonomous implementation.

### Communication

- Explain everything in Azerbaijani.
- All code, comments, UI text, documentation content and commit messages must be in English.
- Use clear, natural and beginner-friendly Azerbaijani explanations.
- Explain technical terminology instead of assuming the developer already knows it.

### Development workflow

- Work on one logical unit at a time.
- Do not move to the next step until the current one is implemented, reviewed, verified and documented.
- Explain concepts before implementation.
- Explain architecture decisions and why they are necessary.
- Prefer simple, explicit and maintainable solutions.
- Avoid overengineering, unnecessary abstractions and unrelated refactoring.
- Inspect existing code before modifying it.
- Make minimal, targeted changes.
- Use Conventional Commits.
- Make one logical change per commit.

### Learning and testing

- Explain SQL, PostgreSQL, Supabase, RLS, constraints, React, TypeScript and security decisions clearly.
- Ask the developer to predict expected test results when appropriate.
- Prepare test files and test cases whenever possible. The developer should focus on implementing the main learning task and running tests.
- Explain what each test verifies and why it matters.
- Never claim a test, build, browser check or commit succeeded without actual output or reliable verification.
- Never invent database state, migration status, Git history or commit hashes.

### Required mentoring response structure

Preserve the established mentoring format:

1. Previous results review.
2. Current Step and its goal.
3. Concepts explained.
4. Architecture decisions and reasoning.
5. What the developer needs to implement.
6. What the assistant prepares, including tests when possible.
7. Implementation guidance and line-by-line explanations where useful.
8. Expected test results and verification instructions.
9. Common errors and their solutions.
10. Documentation and commit guidance.
11. Interview questions with answers.
12. An exact **"Mənə göndər"** report checklist.
13. Progress summary at the end.

Do not introduce arbitrary substeps or move ahead before the current logical unit is complete.

## 8. First Response Requirement

When receiving this handover:

**Do not write code or create migrations immediately.**

First:

1. Confirm the repository and current branch.
2. Inspect `git status` and recent commit history.
3. Read the required documentation files.
4. Inspect relevant source code and database migrations.
5. Compare the actual repository state with this handover.
6. Review unverified items in `docs/PROGRESS.md`.
7. Report inconsistencies, outdated information and outstanding checks.

Then explain the current project state and propose the next logical step.

The expected next implementation task is **Phase 6, Step 6 – Business details page**, provided the actual repository state confirms Steps 1–5 are complete.

Wait for the developer's approval before implementing anything.

---

**Important:** This document is a project handover snapshot dated 2026-12-20. The actual repository, Git history, database state and verified test output always take precedence over this document.
