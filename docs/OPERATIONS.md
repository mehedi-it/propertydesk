# PropertyDesk System Operations & Maintenance Guide

This document contains operational SOPs for production and staging environments on Cloudflare Workers and D1.

---

## 1. How to Deploy

The application is deployed to Cloudflare Workers using OpenNext:

1. **Build OpenNext bundle**:
   ```bash
   npx opennextjs-cloudflare build
   ```
2. **Preview bundle size (Dry Run)**:
   ```bash
   npx wrangler deploy --dry-run
   ```
   *Verify that the gzipped worker bundle stays well below the 3 MB limit (target: < 2800 KiB).*
3. **Deploy to Production**:
   ```bash
   npx wrangler deploy
   ```

---

## 2. How to Apply Database Migrations

Database migrations are located in `migrations/` and managed strictly through Wrangler D1:

- **Local Development**:
  ```bash
  npx wrangler d1 execute DB --local --file=migrations/0005_site_content.sql
  ```
- **Production Migration (Authorized Release Only)**:
  ```bash
  npx wrangler d1 execute DB --remote --file=migrations/0005_site_content.sql
  ```
  *(Never execute experimental scripts or demo data with `--remote`)*.

---

## 3. How to Rotate Secrets

Production secrets must never be committed to Git. Rotate them using Wrangler secret commands:

```bash
# Cloudinary Storage Credentials
npx wrangler secret put CLOUDINARY_CLOUD_NAME
npx wrangler secret put CLOUDINARY_API_KEY
npx wrangler secret put CLOUDINARY_API_SECRET

# Cron Scheduler Secret (Bearer Authentication)
npx wrangler secret put CRON_SECRET

# Cloudflare Turnstile Secret (Bot Protection)
npx wrangler secret put TURNSTILE_SECRET_KEY

# SMS Gateway Key
npx wrangler secret put BD_SMS_API_KEY
```

---

## 4. Backup and Restore

### Automated Read-Only Remote Backup
To dump the entire production database into an SQL file in `backups/`:
```bash
node scripts/backup-d1.mjs
```
The file will be saved as `backups/propertydesk-YYYY-MM-DD_HH-mm-ss.sql`.

### Restore
To restore a snapshot into a local or remote D1 database:
```bash
npx wrangler d1 execute DB --remote --file=backups/<filename>.sql
```

---

## 5. Removing Demo Data

If demo records ever need to be cleanly removed without impacting schema or production accounts:
```bash
npx wrangler d1 execute DB --local --file=db/demo-remove.sql
```

---

## 6. How to Reset an Admin PIN

In case the master administrator (`usr_admin_master`) PIN is forgotten:

1. Generate a new PBKDF2 hash using node crypto:
   ```bash
   node -e "const crypto = require('crypto'); const pin = 'NEW_6CHAR_PIN'; const salt = crypto.randomBytes(16).toString('hex'); crypto.pbkdf2(pin, salt, 100000, 64, 'sha512', (err, derived) => console.log('pbkdf2:' + salt + ':' + derived.toString('hex')));"
   ```
2. Update the credentials in D1:
   ```sql
   UPDATE pin_credentials 
   SET pin_hash = '<paste_hash_here>', failed_attempts = 0, locked_until = NULL 
   WHERE user_id = 'usr_admin_master';
   ```

---

## 7. How to Check Logs & Health

- **API Health Endpoint**:
  Accessible at `https://propertydesk.mehediit.com/api/health`. Returns HTTP 200 `{"ok":true}` if D1 is reachable.
- **Admin System Dashboard**:
  Visit `https://propertydesk.mehediit.com/admin/system` to inspect last run results of matching and SMS cron jobs, queue counts, and manual execution triggers.
- **Live Worker Logs**:
  ```bash
  npx wrangler tail
  ```

---

## 8. What to Do If Cloudflare Free Limits Are Hit

Cloudflare Free Plan constraints:
- **CPU Time**: 10 ms per request.
- **Daily Invocations**: 100,000 requests / day.
- **D1 Storage**: 5 GB max.

### Mitigation SOPs:
1. **In-Memory & Edge Caching**:
   - `getContent()` and `getContactSettings()` cache database responses in memory for 60 seconds (`CACHE_TTL_MS = 60 * 1000`).
   - If CPU usage spikes, increase cache TTL in `lib/content/service.ts` and `lib/settings.ts` from 60s to 300s.
2. **SQL Query Optimization**:
   - Ensure all filtered columns have D1 indices (all index definitions are listed in `db/schema.ts`).
   - All listing queries enforce strict SQL-level `LIMIT 20 OFFSET ...` pagination. Never load all rows into JavaScript memory.
3. **Queue Batching**:
   - Background jobs (`/api/cron/match` and `/api/cron/sms`) process in bounded batches of 20 items per tick to prevent CPU overrun.
4. **Upgrade Plan**:
   - If traffic exceeds 100k requests/day, transition Cloudflare Workers from Free to Workers Paid ($5/month for 10 million requests and 50 ms CPU time).

---

## 9. How to Enable Edge Caching

PropertyDesk includes an optional edge caching layer (`lib/edge-cache.ts`) using the Workers Cache API (`caches.default`) for anonymous GET requests to public pages. When enabled, responses are served directly from Cloudflare edge PoPs worldwide with zero D1 reads and sub-millisecond latency.

### How to Enable:
1. In `wrangler.jsonc` (or via Cloudflare Dashboard / `wrangler secret`), set:
   ```json
   "vars": {
     "ENABLE_EDGE_CACHE": "true"
   }
   ```
2. The cache key automatically incorporates the dynamic cache version (`_cv=<version>`).
3. Whenever an admin updates settings, publishes or edits properties, `bumpCacheVersion()` automatically changes the cache version key, immediately invalidating edge caches without requiring manual purge.
4. Edge cache is strictly bypasses for any request with a session cookie (`session_token`, `propertydesk_session`) or requests to `/admin`, `/buyer`, `/seller`, `/agent`, `/developer`, or `/api`.


