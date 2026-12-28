# Performance

| Page            | Score before/after | LCP before/after | TBT before/after | CLS before/after |
| --------------- | ------------------ | ---------------- | ---------------- | ---------------- |
| /               |                    |                  |                  |                  |
| /explore        |                    |                  |                  |                  |
| /business/:slug |                    |                  |                  |                  |

- Vendor chunks (react, supabase, query) improve caching across deploys, not first-load size.
- Heavy libraries stay lazy (charts, validation).
- `npm run size` enforces 190 kB gzip of initial JavaScript.
