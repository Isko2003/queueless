# Security

- Authorisation lives in the database: RLS, column grants and checked functions. Route guards are UX only.
- Secrets exist only in Supabase function secrets and Vault. The browser has the publishable key.
- CSP and security headers are defined in vercel.json and applied to local preview for testing.
- Not done: external penetration test, rate limiting beyond Supabase defaults, CAPTCHA on sign-up.
