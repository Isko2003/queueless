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
