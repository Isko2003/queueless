# Business discovery design (Phase 6)

Status: approved 2026-12-14.

## Decisions

1. Pagination: numbered pages in the URL (`?page=2`), page size 12, `placeholderData: keepPreviousData`.
2. Text search (query, location) is submitted with the Search button or Enter. Category and sort apply immediately.
3. Rating filter and rating sort are hidden behind `RATING_FILTER_ENABLED = false` until real reviews exist (Phase 10).
4. The business page shows a disabled booking button with "Online booking opens in the next update." until Phase 7.

## Search lives in the database

`public.search_businesses(...)` is a `security invoker` SQL function (RLS applies) that also filters `is_active` explicitly.

- `p_query`: matches the business name or the name of an active service (`exists`, so no duplicate rows).
- `p_location`: matches city or address.
- `p_category_slug`, `p_min_rating`, `p_sort` (`name`, `newest`, `rating`), `p_limit` (1-50), `p_offset`.
- User input is trimmed, capped at 100 characters, and LIKE wildcards (`%`, `_`, `\`) are escaped.
- Ordering always ends with `b.id`, so pagination is deterministic.
- `count(*) over ()` returns the total in the same query. An out-of-range page returns no rows, so no total; the UI handles it.
- Trigram GIN indexes (`pg_trgm`) on `businesses.name` and `services.name`.

## URL contract: `/explore`

| Param      | Rule                                                                                            |
| ---------- | ----------------------------------------------------------------------------------------------- |
| `query`    | Trimmed, max 100 characters; empty means absent. Values longer than 100 characters are ignored. |
| `location` | Trimmed, max 100 characters; values longer than 100 characters are ignored.                     |
| `category` | Must be a known category slug; otherwise ignored.                                               |
| `sort`     | `name` (default) or `newest`; `rating` is ignored until Phase 10.                               |
| `page`     | Positive integer, default 1, capped at 1000.                                                    |

- The first value wins for repeated params.
- The URL builder (`explore-search.ts`) and parser (`explore-params.ts`) are separate files so Zod stays out of the landing bundle.

Invalid values fall back to defaults. Canonical URLs omit defaults. Parsing is done once in `parseExploreSearch` (Zod); the same type is used by `buildExploreSearch`.

## Screens and states

- Explore: filter form (`role="search"`), result count in a live region (`role="status"`), card grid, numbered pagination (`nav` with `aria-label`, `aria-current="page"`).
- States: loading skeleton, empty (with "clear filters"), error (retry), out-of-range page (link to page 1).
- Business page `/business/:slug`: business, category, active services, working hours and breaks, not-found state for missing or inactive businesses.
- The Demo label comes from `businesses.is_demo`.

## Steps

1. Migration 6 (`search_businesses`) with SQL tests
2. Data layer: types, row-to-UI mapping with a fallback for unknown category slugs, query keys, `useBusinessSearch`
3. `parseExploreSearch` and tightening `ExploreSearch.category` to `CategorySlug`
4. Explore page
5. Landing "Featured Businesses" reads from the database; remove `demo-businesses.ts`
6. Business details page
7. Design checkpoint and phase closure
