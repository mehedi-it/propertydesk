# Environment Variables

These variables are defined in `.dev.vars` for local development and as Cloudflare Worker secrets in production:

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `CRON_SECRET`
- `TURNSTILE_SITE_KEY` / `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (Cloudflare Turnstile site key for bot protection; optional, skipped silently if missing)
- `TURNSTILE_SECRET_KEY` (Cloudflare Turnstile secret key for server-side siteverify; optional, skipped silently if missing)
- `SMS_PROVIDER` (SMS delivery provider: 'fake' for development, or adapter name e.g. 'greenweb' / 'bangladesh_gateway')

## Database Migration Snippet

Convert existing local mobile numbers starting with `0` to the canonical `+880` format:

```sql
update users set mobile = '+880' || substr(mobile, 2) where mobile like '0%';
```

