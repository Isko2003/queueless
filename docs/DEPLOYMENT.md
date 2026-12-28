# Deployment

- Vercel builds `main`; every pull request gets a preview.
- Variables: VITE_SUPABASE_URL, VITE_SUPABASE_PUBLISHABLE_KEY. Changing them needs a redeploy.
- Supabase: Site URL and redirect URLs; APP_URL secret for email links.
- Database changes are applied separately with `supabase db push`.
- Smoke test: E2E_BASE_URL=<url> npm run test:e2e.
- Limits: default SMTP, no email confirmation or CAPTCHA, free project pauses when idle.
