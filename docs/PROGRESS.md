# QueueLess – Project Progress

## Working Protocol

- Mentoring mode: concept, architecture, implementation, code explanation, testing, developer participation and confirmation.
- Explanations are in Azerbaijani. Code, comments, UI text, documentation content and commit messages are in English.
- Each message should complete one logical unit.
- Do not move to the next step until the current unit is implemented, reviewed, verified and documented.
- Verification is recorded only after the developer runs the relevant checks and reports the actual result.
- Never claim that a test, build, browser check or commit succeeded without actual output or reliable verification.
- Prepare test files and test cases whenever possible. The developer focuses on implementing the main learning task and running tests.
- One logical change per commit.
- Commit hashes are copied from actual Git history, never invented.
- Documentation must be updated after every major milestone.
- Always inspect existing code, migrations and database state before making changes.
- Never assume that a planned feature or migration has been implemented.
- Keep future-phase functionality separate from the current implementation.
- Prefer simple, explicit and maintainable solutions over unnecessary abstractions.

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

## Phase 5: Database (DONE)

**Branch:** `phase-5-database`

**Merge commit:** `b140654` (PR #3, developer-reported).

Completed five database migrations:

1. Extensions and enums.
2. Categories and businesses.
3. Services and scheduling.
4. Appointments with the overlap exclusion constraint.
5. Waiting list, notifications and reviews with a rating trigger and Realtime.

Also completed:

- RLS policies on every relevant table.
- Column-level grants and revokes.
- Database constraints and indexes.
- Business ownership helper.
- Generated Supabase database types.
- `npm run gen:types` script.
- Demo seed script.

**Verification (developer-reported):**

- SQL checks per migration: 2, 8, 34, 19 and 45.
- RLS, grants and function audit queries.
- Migration 3 tests 1–9 passed.
- `npm run check`: PASS with 55 tests at the time.
- Supabase CLI updated to 3.6.0.
- Security and Performance Advisors reported no errors.

**Security audit (developer-reported):**

- RLS enabled on 11 of 11 public tables.
- Anonymous role has SELECT only on 6 public tables.
- Client writes are limited to explicit columns.
- Two SECURITY DEFINER functions, both with an empty `search_path`.
- Demo seed verified: 8 businesses and 19 services.

These are historical developer-reported results. They are not a substitute for checking the current database state.

---

### Phase 6: Business discovery (done, branch `phase-6-discovery`)

- Completed: discovery design; migration 6 (`search_businesses`, trigram indexes; 29 SQL checks); data layer (query, mapper with a fallback category, query keys); explore URL contract (builder and zod parser in separate files); Explore page (filter form, results, numbered pagination, loading, empty, error and offline states); Featured Businesses on the landing page from the database; business details page (one embedded query for services, working hours and breaks; booking button disabled until Phase 7); formatters for price, duration and time; shared category visual; lazy-loaded pages; focus moves to the results heading after pagination; scroll padding below the sticky Navbar.
- Verification (seen output): `npm run check` passes with <N> tests. Main chunk <X> kB (gzip <Y>); ExplorePage <..> kB; BusinessDetailsPage <..> kB; the zod and schemas chunks are unchanged since Step 4.
- Verification (developer-reported): details page shows services sorted by name, hours with a break and a closed Sunday, the not-found state and a single network request; Explore offline state and recovery; Featured Businesses states (demo note, skeletons, error with retry, empty state).
- Lighthouse (developer-reported, production preview, mobile): landing <P/A/BP/SEO>; /explore <P/A/BP/SEO>; business page <P/A/BP/SEO>. Failing audits: <names or none>.
- Design checkpoint (developer-reported): <problems found and fixed, or "no problems found" for 375/768/1280px>.
- Not verified: <everything you skipped, for example select history after the replace fix, offline on the details page>.
- Merge commit: fill in from `git log` after the merge.
- Next step: Phase 7 (booking engine).
- Merge commit: 3d43ec8 (PR #4), Lighthouse and tests: developer-reported without problems, scores not recorded.

### Phase 7: Booking engine (done, branch `phase-7-booking`)

- Completed: CI workflow and branch ruleset; get_available_slots and create_appointment (codes BK001-BK006, pending limit); booking page in the business time zone; confirmation page.
- Verification (seen output): 12 slot checks, 19 booking checks, a two-request race (one booked, one BK003), npm run check with 211 tests.
- Verification (developer-reported): booking flow, taken-slot message, offline error, another account cannot open a confirmation.
- Known limits: no idempotency key; no notifications or pending expiry (Phase 10); customers cannot list or cancel bookings yet (Phase 8).
- Merge commit: merge: 3705355 (PR #5).

### Phase 8: Customer dashboard (done, branch `phase-8-customer-dashboard`)

- Completed: appointment lists (upcoming, history, cancelled); cancellation and rescheduling enforced in the database; profile editing with avatar upload; overview stats and recent activity; bookings available to every signed-in user.
- Verification (developer-reported): SQL checks (10 cancel, 17 reschedule, 13 profile and storage), 257 tests, browser checks, CI.
- Deferred: notifications (Phase 10); "Completed" stays 0 until Phase 9; lists are limited to 200 rows; avatar files stay after account deletion.
- Merge commit: merge 558a851 (PR #6).

### Phase 9: Business dashboard (done, branch `phase-9-business-dashboard`)

- Completed: business profile; services; working hours, breaks and blocked time; booking management; overview and analytics with charts; rejection reason shown to the customer; booked history stays readable after deactivation.
- Verification (developer-reported): SQL checks (5 profile, 11 schedule, 18 booking status, 8 analytics), 318 tests, browser checks.
- Deferred: logo and cover image upload; notifications (Phase 10); owner booking list limited to 200 rows.
- Merge commit: 3c59ec2 (PR #7).

### Phase 10: Notifications and waiting list (done, branch `phase-10-notifications`)

- Completed: notification triggers, Realtime badge and notification page; waiting list with single-person notification; reminders and expiry with pg_cron; email outbox with an Edge Function.
- Verification (developer-reported): SQL checks (13 notifications, 7 waiting list, 9 maintenance, 8 email), 334 tests, browser checks, one real email delivered.
- Limits: without a verified domain email reaches only the Resend account owner; no email preferences; the next waiting person is not notified after an expiry.
- Merge commit: 68ce365 (PR #8).

### Phase 11: Quality (done, branch `phase-11-quality`)

- Completed: business logo and cover upload; component and end-to-end tests; accessibility checks and focus management; vendor chunks and bundle budget; layout shift fix; security headers and audit; error boundary.
- Verification (developer-reported): npm run check, Playwright, npm audit with 0 vulnerabilities.
- Limits: E2E runs against the live demo database; no screen-reader audit; performance numbers are single runs.
- Merge commit: fill in after the merge.

### Phase 12: Deployment (done)

**Branch:** `phase-12-deployment`

**Production URL:** https://queueless-dev.vercel.app

**Completed:**

- Node.js version standardized with `engines: { "node": "24.x" }`.
- Playwright configured to support external `E2E_BASE_URL`.
- Production URL checked using an HTTP HEAD request.
- Production security headers inspected.
- Production E2E tests executed against the deployed Vercel application.

**Verification (developer-reported, with command output):**

- `curl.exe -I https://queueless-dev.vercel.app`: HTTP 200 OK.
- Vercel response included `X-Vercel-Cache: HIT`.
- Security headers observed:
  - Content-Security-Policy
  - Strict-Transport-Security
  - X-Content-Type-Options
  - Referrer-Policy
  - Permissions-Policy
- Production Playwright E2E results:
  - 39 passed
  - 7 skipped
  - 0 failed
  - Total: 46 tests
- E2E execution completed in approximately 32 seconds.

**Not verified:**

- Signed-in accessibility tests for Dashboard, Profile and Notifications (6 skipped tests across desktop and mobile).
- Mobile navigation focus test (1 skipped test).
- Manual authenticated user flows against the production deployment.
- Email delivery to arbitrary recipients through Resend.
- Final production verification after merging the Phase 12 pull request.
- README screenshots captured from the actual production application.
- README `What I Learned` section.
- Final documentation review and formatting checks.

**Known limitations:**

- Resend domain `queueless.app` is not yet verified. Email delivery to arbitrary recipients is therefore not confirmed.
- Supabase Auth email configuration is separate from the notification Edge Function's Resend configuration.
- Automated registration protection and email confirmation are not enabled.
- Supabase Free Plan availability may be affected by project inactivity.

**Pending:**

- Capture four screenshots using demo data only: Homepage, Explore, Reservation and Business Analytics.
- Add screenshots to `docs/screenshots/`.
- Add the `What I Learned` section to README.
- Add the Screenshots section to README before Features.
- Run final formatting and project checks.
- Commit documentation and deployment changes.
- Open and merge the Phase 12 pull request.
- Re-run production verification after the merge.

**Important:** The 7 skipped E2E tests are not failures, but their functionality remains unverified. Do not describe the deployment as fully verified until the outstanding checks have been addressed or explicitly documented as limitations.

### Latest verification

**Full project check (developer-reported):**

- `npm run check`: PASS.
- Vitest: 151 tests passed.
- Production build: PASS.

**Latest reported bundle sizes:**

| Bundle            |      Size |
| ----------------- | --------: |
| Main chunk        | 581.72 kB |
| Main chunk (gzip) | 170.92 kB |
| ExplorePage       |   7.69 kB |
| Zod               |  40.22 kB |
| Schemas           |  83.68 kB |

The main JavaScript chunk exceeds Vite's 500 kB warning threshold.

The Zod and schemas chunk sizes remained unchanged after the Featured Businesses implementation. This suggests the landing page does not import Zod, but a fresh browser Network check has not been completed.

**Additional verification (developer-reported):**

- Explore offline state and recovery worked.
- Featured Businesses displayed four demo businesses.
- Demo note appeared above the cards.
- Four loading skeletons appeared.
- Error state displayed a retry action.
- Empty state displayed a link to business-owner registration.
- Seeded businesses appeared in alphabetical order.

### Technical decisions

- `search_businesses` is a security-invoker RPC.
- Search explicitly filters active businesses.
- Search input and location input are trimmed and limited to 100 characters.
- Search special characters `%`, `_` and `\` are escaped.
- Category filtering uses category slugs.
- Pagination uses a page size of 12.
- Search results use deterministic ordering.
- Total result count is returned through `count(*) over()`.
- TanStack Query uses `keepPreviousData`.
- Query `staleTime` is 60 seconds.
- Rating filtering and sorting remain disabled until Phase 10.
- Explore page is lazy-loaded.
- `parseExploreSearch` is kept separate from `explore-search.ts` to avoid importing Zod into the landing page bundle.
- Select changes use history replacement (`replace`); search submission, pagination and Clear filters use history push.
- Featured Businesses currently displays the newest four active businesses because a curation flag does not exist yet.
- The landing page uses a plain search parameter object rather than importing `explore-params`.

### Known discrepancies and limitations

- Seeded businesses share the same `created_at` because they were inserted in a single transaction. PostgreSQL's transaction timestamp is stable within that transaction. Therefore, the `newest` sort falls back to alphabetical name ordering for these seeded records.
- Rating filters and rating sorting are intentionally disabled until Phase 10.
- Business cards link to `/business/:slug`, but the business details page is not implemented yet.
- Business logo and cover images remain unused until Storage is wired up in Phase 9.
- Booking is not implemented yet.
- Reviews are not displayed on the business details page; they belong to Phase 10.

### Not yet verified

- Browser Network check confirming the landing page loads only the expected JavaScript chunks.
- Select history replacement behaviour after the committed fix.
- Focus behaviour when the Next pagination link disappears on the last page.
- Scroll restoration when using browser Back after pagination.
- Lighthouse audit for `/explore`.
- Full landing-to-Explore user flow.
- Business card navigation target after the details page is implemented.

Do not mark these checks as completed without actual developer-reported results.

### Remaining steps

**Step 6 – Business details page**

Route: `/business/:slug`

Expected functionality:

- Business information and category.
- Active services.
- Service selection.
- Working hours and breaks.
- Loading, error and not-found states.
- AZN price formatting.
- Human-readable service duration.
- Correct document title.

Important decisions:

- Use an appropriately secured Supabase query for the business and related records.
- Inspect the actual schema, relationship names and RLS policies before implementation.
- Do not display an "Open now" status until timezone handling is implemented in Phase 7.
- Show business hours in the business's local timezone.
- Booking button remains unavailable with the text: `Online booking opens in the next update.`
- Do not add reviews yet; reviews belong to Phase 10.
- Missing or inactive businesses must show a not-found state and a link back to Explore.

**Step 7 – Design checkpoint and Phase 6 closure**

- Review the discovery experience.
- Check responsive behaviour and accessibility.
- Verify navigation and browser history.
- Review outstanding issues.
- Run the required checks.
- Update documentation with actual results.
- Close Phase 6 only after the design checkpoint and required verification are complete.

**Latest documented Step 5 commit:** `20630bf` – `docs: document the featured businesses source`.

**Next step:** Step 6 – Business details page.

---

## Current Project Status

- **Current phase:** Phase 6 – Business Discovery.
- **Current branch:** `phase-6-discovery`.
- **Last documented commit:** `20630bf` – `docs: document the featured businesses source`.
- **Completed Phase 6 steps:** Steps 1–5.
- **Next implementation step:** Step 6 – Business details page at `/business/:slug`.
- **Final Phase 6 step:** Step 7 – Design checkpoint and phase closure.
- **Latest reported full verification:** `npm run check`, 151 tests passed, production build passed.
- **Outstanding checks:** Listed under Phase 6 – Not yet verified.

**Important:** This document is a progress snapshot dated 2026-12-20, based on developer-reported results and previously inspected project information. Always inspect actual Git history, working-tree state, source code, migrations and database state before assuming that a task is completed.
