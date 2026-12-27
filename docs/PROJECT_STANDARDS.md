# QueueLess: Roadmap and Development Standards

> Living document. Update it whenever a decision changes. Last updated: 2026-12-20.

## 1. Quality bar

QueueLess is built as a polished, production-quality SaaS platform for a professional portfolio, not as a tutorial project. In practice:

- A consistent design system (tokens and shared components).
- Complete UI states: loading, empty, error and success.
- Accessible by default: keyboard, visible focus, contrast, semantic HTML.
- Verified engineering: strict TypeScript, tests for core logic, database-enforced integrity, Row Level Security.
- Honest documentation: implemented and planned features are clearly separated, and demo content is labelled.

## 2. Roadmap

The original 12 phases are unchanged. Every phase ends with a design checkpoint (section 3.1).

| Phase | Scope                                                           | Status      |
| ----- | --------------------------------------------------------------- | ----------- |
| 1     | Project initialization                                          | Done        |
| 2     | Design system                                                   | Done        |
| 3     | Landing page (10 sections)                                      | Done        |
| 4     | Authentication                                                  | Done        |
| 5     | Database                                                        | Done        |
| 6     | Business discovery                                              | Done        |
| 7     | Booking engine                                                  | Done        |
| 8     | Customer dashboard                                              | Done        |
| 9     | Business dashboard                                              | Done        |
| 10    | Advanced features (waiting list, realtime, rescheduling, email) | In progress |
| 11    | Quality assurance                                               | Planned     |
| 12    | Deployment                                                      | Planned     |

Phase 3 completed: all 10 landing page sections implemented, followed by the Landing Visual Upgrade, responsive refinement and accessibility improvements. See `docs/PROGRESS.md` for implementation details and verification status.

## 3. Process additions (approved 2026-12-05)

### 3.1 Design checkpoint (end of every phase)

Review the UI at 375px, 768px and 1280px:

- [ ] Spacing and alignment are consistent (vertical rhythm, container widths).
- [ ] Typography scale and hierarchy are clear (one `h1` per page, logical heading levels).
- [ ] Visual hierarchy: the primary action is obvious on every screen.
- [ ] Hover, focus-visible and disabled states exist and look intentional.
- [ ] Responsive behaviour is designed for each width, not just shrunk.
- [ ] Loading, empty and error states are present where data is involved.
- [ ] Contrast of normal text is at least 4.5:1.
- [ ] No console errors or warnings.

### 3.2 Landing Visual Upgrade

A separate step after all 10 landing sections exist and before the Phase 3 merge. Scope: consistent section rhythm and backgrounds, typography polish, the hero preview (section 7), imagery (section 5), scroll-reveal and hover interactions (section 4), responsive refinement, an accessibility pass. No new functionality.

## 4. Motion standards

Principle: motion guides attention and gives feedback. Content must never depend on it.

- Allowed: scroll-reveal (once per element), staggered entrances, hover and focus transitions, small state transitions.
- Not allowed: looping or autoplaying animation, parallax, scroll-jacking, long animations.
- Use `opacity` and `transform` for movement and entrance animations. Cheap paint properties (`color`, `background-color`, `border-color`, `box-shadow`) are acceptable for hover and focus feedback.
- Never animate layout properties such as `width`, `height`, `top` or `margin`.
- Guideline values: hover 150-200ms; reveal 400-500ms; movement of at most 16-24px; ease-out; stagger of 60-100ms between items.
- `prefers-reduced-motion`: no movement, content visible immediately. Verify in DevTools: Rendering panel, "Emulate CSS media feature prefers-reduced-motion".
- Content must never stay hidden if an animation fails to run.
- Movement (translate, scale) is wrapped in `motion-safe:`.

Tooling decision rule: CSS first (Tailwind transitions plus a small `IntersectionObserver` hook). Adopt Motion for React only if we need exit animations (modals, toasts, route transitions), layout animations, gesture-driven interactions or orchestration that CSS would make significantly longer or less accessible. The decision is recorded in section 13.

## 5. Imagery and assets

- Use only original assets or properly licensed images. Verify the licence terms at the time of use.
- Record every asset in `docs/ASSETS.md`: file, source URL, author, licence, date, modifications.
- Provide explicit `width` and `height` (prevents layout shift), `loading="lazy"` below the fold, modern formats and responsive sizes. Target under 200 KB per image unless justified.
- Meaningful `alt` text for content images. Empty `alt=""` for decorative images.

## 6. Demo data

- Demo businesses and content are clearly labelled in the UI (a visible "Demo" label or note).
- On the landing page, show the Demo note only when at least one displayed business has `is_demo = true`.
- In code, demo data lives in files and constants with a `demo` or `DEMO_` prefix. In the database it lives in `supabase/seed.sql` with a header comment.
- Fictional names only. Use `example.com` for emails. Do not present invented ratings or testimonials as real.

## 7. Hero preview

An illustrative booking interface built from our own React components. It is decorative: not interactive, hidden from assistive technology (`aria-hidden`), not focusable, and never presented as a working booking interface. No fake user counts or testimonials.

## 8. Design references

Linear, Cal.com and Calendly are references for visual quality, typography, spacing, interactions and UX decisions. We study the principles and never copy layouts, copy, assets or brand identity.

## 9. Engineering conventions

- UI text is English. Code is English. Mentoring communication is Azerbaijani.
- i18n-ready habits: no concatenated sentences, `Intl`-based formatting helpers, list content stored as data, no fixed-width text containers.
- Components use semantic tokens only (`bg-primary`), never raw palette classes (`bg-indigo-600`).
- Components use named exports. Pages use default exports. Classes are composed with `cn()`.
- Use the `@/` alias for imports outside the current folder's siblings.
- Component props extend native element props. Variants use union types with `Record` maps.
- Dependency direction: `pages` to `features` to shared code. Page-specific components live next to the page.
- Routes come from the `ROUTES` constant.
- TypeScript is strict. No `any`. Avoid `as` assertions.
- Untrusted input (URL, forms, API) is parsed once at the boundary into a typed object; invalid values fall back to defaults. Keep heavy libraries out of modules imported by the main bundle.
- Accessibility baseline: semantic HTML, labelled form fields, `aria-label` on icon-only buttons, visible focus.
- Heading levels never skip. When a region has no visible heading, add a visually hidden one.
- Only `VITE_` public values reach the browser. Secrets never enter the frontend.
- Git: Conventional Commits, one branch per phase, LF line endings.
- Pure logic is unit-tested with Vitest.
- Clickable cards use the stretched-link pattern: one real link on the heading, an `::after` overlay, and a focus ring on the card via `has-[:focus-visible]`.
- Shared UI in `components/` never imports from `features/`. Feature-aware composition happens in `app/` and `pages/`, using slots (props or children).
- Server state uses TanStack Query. Each feature keeps `api.ts` (functions that throw on error), `query-keys.ts` and `use-*.ts` hooks. Query keys include the user id.
- Route guards (`GuestOnlyRoute`, `ProtectedRoute`, `RoleRoute`) are layout routes. They improve UX only. RLS enforces access.
- After every migration run `npm run gen:types` and commit the result.
- UI components never import supabase or generated database types. They use feature hooks and domain types. Rows are mapped in `mappers.ts` using an honest boundary type, because generated RPC return types do not carry nullability.
- Form drafts live in component state; committed filters live in the URL. Reset a draft from props by adjusting state during render, not with an effect or a key.
- Scrolling caused by a user click happens in the click handler, not in an effect, so Back and Forward keep the browser scroll restoration.
- Loading UI must consider `isPaused`: a query can be pending and paused when the browser is offline.
- Presentation formatting (price, duration, time) lives in pure functions in src/utils/format.ts with tests.
- After a user-triggered content change (for example pagination), move focus to a programmatically focusable heading at the start of the new content. Use tabIndex={-1} and focus({ preventScroll: true }) in the click handler, not in an effect.
- A sticky header needs scroll-padding-top on html so focused elements and anchors are not hidden behind it.

## 10. Change control

- A new dependency needs: its purpose, alternatives considered, and a decision-log entry.
- Existing components are rewritten only for a stated reason.

## 11. Definition of done (per task)

- [ ] `npm run format`, `npm run lint`, `npm run test:run` and `npm run build` all pass.
- [ ] No console errors. Keyboard check done.
- [ ] Design checkpoint done if the task ends a phase.
- [ ] This document is updated if a standard changed.
- [ ] Commits are small, use Conventional Commits, and are pushed.

## 12. Known follow-ups

- Navbar: close on `Escape` and manage focus (Phase 11).
- Production SPA rewrite configuration for Vercel (Phase 12).
- Booking route decision: `/booking/:businessId` or `/business/:slug/book` (before Phase 7).
- Phase 3 final checks: contrast measurements, search URL cases, `bg-gradient-to-b` behaviour.
- Business details page is still pending in Phase 6; business cards link to `ROUTES.business(slug)`.
- Before deployment (Phase 12), audit all landing page copy: every claim must describe a feature that exists.
- Email confirmation is OFF for development. Enable it with a real SMTP provider before deployment (Phase 12).
- Dashboards are placeholders until Phase 8 and 9. README must not list them as implemented.
- Supabase default email service delivers only to organization members (2 emails per hour). Configure custom SMTP before deployment (Phase 12) and re-enable email confirmation.
- Password changes from settings should require the current password (Phase 11).
- Anonymise instead of deleting user data in production.
- No staff or resource scheduling: one calendar per business (document in the README).
- Booking function must reject owners booking their own business and enforce valid status transitions.
- Public reviews expose `customer_id`. Serve reviews through a view that shows only a display name (Phase 10).
- Owners need to see names of waiting-list customers: extend the profiles policy (Phase 10).
- Add automatic expiry for pending appointments and past waiting-list entries (status `expired`).
- Business cards ignore logo and cover images until Storage is wired up (Phase 9).
- Seeded businesses share one `created_at` (a single transaction), so "newest" falls back to name order.
- The SPA cannot return a real HTTP 404 for unknown businesses; the page shows a not-found state and sets the title.
- Add an "open now" indicator with business time zone handling (Phase 7).
- api.ts holds both search and details queries; the details mapper ships in the main chunk (about 2 kB). Split into per-route modules if the main chunk grows.
- Phase 7 must handle time zones (businesses.timezone) and may add an "open now" indicator to the details page.
- Page titles do not reflect Explore filters; revisit if needed.
- Booking creation has no idempotency key. və - Expire unanswered pending appointments (Phase 10).
- Avatar files are not removed when a user account is deleted.
- logo_url and cover_image_url are still free text; restrict them when image upload is built.
- Business logo and cover upload is not built yet; do it before the QA phase.
- The "booked business" read policy is evaluated per row; check query plans if data grows.

## 13. Decision log

- 2026-12-05: Design checkpoints and the Landing Visual Upgrade approved.
- 2026-12-05: UI language is English. Mentoring communication is Azerbaijani.
- 2026-12-05: Motion library not yet adopted. CSS-first, decision rule in section 4.
- React Router in declarative mode (TanStack Query will be the data layer).
- Inter is self-hosted through Fontsource.
- `tailwind-merge` v3 is used with Tailwind v4.
- Vitest is used for unit tests.
- 2026-12-05: Business cards live in `features/businesses`. Card visuals are generated from category icons for now. Photography is evaluated in the Landing Visual Upgrade.
- 2026-12-06: Motion library not adopted for the landing page. Revisit in Phase 8-9 for exit and layout animations.
- 2026-12-06: No stock photography in Phase 3. Hero uses an illustrative component preview, business cards use generated visuals.
- 2026-12-08: TanStack Query v5 manages server state (profile, later bookings). AuthProvider keeps only the session.
- 2026-12-10: Database design approved (`docs/DATABASE_DESIGN.md`): one business per owner, one calendar per business, cascade on user deletion.
- 2026-12-11: Demo seed file is `supabase/seed.sql` (Supabase default, loaded by `db reset`). It is not a migration and only contains `is_demo = true` data.
- 2026-12-11: The `?role=business-owner` param is parsed by a plain function (`parseRoleParam`), not Zod. Unknown values fall back to `customer`. The database trigger accepts only `business_owner`, everything else becomes `customer`.
- 2026-12-20: Featured Businesses shows the newest four active businesses. There is no curation flag yet.
- 2026-12-20: Select filter changes replace the current browser history entry. Search submission, pagination and Clear filters push a new history entry.
- 2026-12-20: The business details page loads everything in one embedded query; the booking button is disabled until Phase 7.
- 2026-12-22: Phase 6 closed. Discovery uses a database search function, URL-driven filters, numbered pagination and a single embedded query for business details.
- 2026-12-24: Availability and booking are validated and written only in the database.
- 2026-12-27: Any signed-in user can book and manage their own bookings; the business dashboard stays owner-only.
