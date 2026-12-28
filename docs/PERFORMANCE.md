# Performance

| Page            | Score before/after | LCP before/after | TBT before/after | CLS before/after |
| --------------- | ------------------ | ---------------- | ---------------- | ---------------- |
| /               | 92 / 95            | 2.1s / 2.5s      | 310ms / 40ms     | 0 / 0.002        |
| /explore        | 72 / 69            | 3.0s / 3.0s      | 230ms / 40ms     | 0.521 / 0.522    |
| /business/:slug | 69 / 85            | 3.2s / 3.4s      | 170ms / 210ms    | 0.428 / 0        |

- Vendor chunks (react, supabase, query) improve caching across deploys, not first-load size.
- Heavy libraries stay lazy (charts, validation).
- `npm run size` enforces 190 kB gzip of initial JavaScript.
