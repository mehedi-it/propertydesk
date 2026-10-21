# PropertyDesk Production Deployment Runbook

Exact commands to build, verify, and deploy PropertyDesk to Cloudflare Workers and D1.

---

## 1. Prerequisites Check

Verify Node.js version (v20+ recommended) and Cloudflare Wrangler authentication:
```bash
node -v
npx wrangler whoami
```

---

## 2. Secrets & Configuration Setup

Ensure production secrets are loaded into Cloudflare Workers:
```bash
npx wrangler secret put CLOUDINARY_CLOUD_NAME
npx wrangler secret put CLOUDINARY_API_KEY
npx wrangler secret put CLOUDINARY_API_SECRET
npx wrangler secret put CRON_SECRET
npx wrangler secret put TURNSTILE_SECRET_KEY
```

---

## 3. Database Migration

Execute pending schema migrations against the remote D1 instance:
```bash
npx wrangler d1 execute DB --remote --file=migrations/0001_init.sql
npx wrangler d1 execute DB --remote --file=migrations/0002_data_model.sql
npx wrangler d1 execute DB --remote --file=migrations/0003_sessions.sql
npx wrangler d1 execute DB --remote --file=migrations/0004_contact_messages.sql
npx wrangler d1 execute DB --remote --file=migrations/0005_site_content.sql
```

---

## 4. Local Build & QA Verification

Run local static analysis, privacy checks, and build test:
```bash
npm.cmd run build
node scripts/check-rules.mjs
node scripts/check-privacy.mjs
node scripts/check-content.mjs
node scripts/smoke.mjs
```

---

## 5. Cloudflare Worker Compilation (OpenNext)

Compile Next.js App Router for Cloudflare edge execution:
```bash
npx opennextjs-cloudflare build
```

---

## 6. Pre-flight Bundle Dry-Run Check

Verify the compressed bundle size:
```bash
npx wrangler deploy --dry-run
```
*Note: Confirm that the gzipped size is strictly below 2800 KiB.*

---

## 7. Live Production Deployment

Deploy the compiled Worker to the live edge network:
```bash
npx wrangler deploy
```

---

## 8. Post-Deployment Smoke Verification

1. Ping the health check:
   ```bash
   curl -I https://propertydesk.mehediit.com/api/health
   ```
   *Expected response: HTTP 200 with `{"ok":true}`.*
2. Check admin system monitor at `https://propertydesk.mehediit.com/admin/system`.
3. Inspect live worker telemetry:
   ```bash
   npx wrangler tail
   ```

