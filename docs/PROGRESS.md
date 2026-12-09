## Working protocol

- Mentoring mode: concept, architecture, implementation, code explanation, testing, developer participation, confirmation.
- Explanations are in Azerbaijani. Code and UI text are in English.
- Each message completes one logical unit (one section or feature).
- Verification is recorded only after the developer runs `npm run check` and reports the result.
- One logical change per commit. Commit hashes are copied from `git log`, never invented.

### Phase 3: Landing page (done)

- Completed: 10 sections (Navbar, Hero with illustrative booking preview, Search, How It Works timeline, Categories, Featured Businesses with labelled demo data, Why QueueLess, Business Benefits, CTA, Footer). Visual upgrade: sticky Navbar, alternating section backgrounds, scroll reveal with reduced-motion support. Accessibility: skip link, global focus ring, per-page titles, scroll reset on navigation. Vitest with 17 tests. Project standards document.
- Last commit on the branch: `622fde6` (plus the meta description and docs commits). Merge commit: fill in from `git log` after the merge.
- Verification (developer-reported): `npm run check` passes. Lighthouse on the production preview: Performance 98-100, Accessibility 96, Best Practices 100, SEO 82 (before the meta description).
- Remaining follow-ups: Lighthouse accessibility audits below 100, `/login` and `/register` routes (Phase 4).

### Phase 4: Authentication (done, branch `phase-4-authentication`)

- Completed: Supabase client with validated env config; `profiles` table, role trigger and RLS via migration; generated database types; `AuthProvider` and `useAuth`; registration (role from URL, validated by the database trigger), login, password reset; TanStack Query with `useProfile`; route guards (guest-only, protected, role) with a safe redirect helper; lazy-loaded pages.
- Last commit on the branch: fill in from `git log`. Merge commit: fill in after the merge.
- Verification (developer-reported): `npm run check` passes (50 tests before the schema additions). Manual: role trigger verified through the form and a direct API call, password reset verified with a real email.
- Known follow-ups: see `docs/PROJECT_STANDARDS.md` section 12.
- Last commit on the branch: 3421591 and Merge commit: 833ad2a
