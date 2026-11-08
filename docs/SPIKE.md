# Cloudflare Spike Evaluation

## 1. Overview
- **Framework**: Next.js 16.4.3 (App Router, TypeScript, Tailwind CSS v4)
- **Adapter**: `@opennextjs/cloudflare` v1.20.15 + `wrangler` v4.156.0
- **Bindings**:
  - D1 Database: `DB` (`propertydesk-db`)
  - R2 Bucket: `FILES` (`propertydesk-files`)
  - Assets: `ASSETS`

## 2. Bundle Size Metrics
From the production OpenNext build and Wrangler asset/bundle analysis:

| Component | Uncompressed Size | Gzipped Size | Cloudflare Limit |
| :--- | :--- | :--- | :--- |
| **Worker Script (`worker.js`)** | 2.22 KiB (2,278 B) | 0.72 KiB (734 B) | - |
| **Total Upload (Worker + Next.js Assets)** | 4,682.84 KiB (~4.57 MiB) | **992.70 KiB (~0.97 MiB)** | **3.0 MiB** (Free Worker Limit) |

> **Verdict**: The bundle is well within Cloudflare Worker's free tier gzipped size limit (992.70 KiB out of 3,072 KiB, or ~32% of budget).

## 3. D1 Read Implementation
- Implemented in `app/page.tsx` via `lib/cf.ts`.
- `lib/cf.ts` exposes `getCf()`, `getDB()`, and `getFiles()`, isolating Cloudflare bindings so the adapter can be swapped cleanly without polluting application code.
- Query tested:
  ```sql
  SELECT 1 as connected, datetime('now') as timestamp
  ```

## 4. Errors & Deployment Log
When running `wrangler deploy`:

1. **Authentication Error (interactive CLI / non-interactive environment)**:
   ```text
   X [ERROR] In a non-interactive environment, it's necessary to set a CLOUDFLARE_API_TOKEN environment variable for wrangler to work.
   Please go to https://developers.cloudflare.com/fundamentals/api/get-started/create-token/ for instructions on how to create an api token, and assign its value to CLOUDFLARE_API_TOKEN.
   ```

2. **Cloudflare Remote Resources Error (when deploying to preview/target account)**:
   ```text
   X [ERROR] A request to the Cloudflare API (/accounts/.../workers/scripts/propertydesk) failed.
   R2 bucket 'propertydesk-files' not found. Verify the bucket exists in your account and that the bucket_name in your configuration is correct. [code: 10085]
   ```
   *Note: Remote deployment requires authenticating with your Cloudflare account and provisioning the D1 database and R2 bucket in Cloudflare.*

---

## 5. Next Steps for You (Exact Commands)
To connect your own Cloudflare account and deploy:

1. **Log in to Cloudflare**:
   ```bash
   npx wrangler login
   ```
   *(or set `$env:CLOUDFLARE_API_TOKEN = "<YOUR_TOKEN>"`)*

2. **Create the D1 database**:
   ```bash
   npx wrangler d1 create propertydesk-db
   ```
   Copy the output `database_id` and update it in `wrangler.jsonc` under `d1_databases[0].database_id`.

3. **Create the R2 bucket**:
   ```bash
   npx wrangler r2 bucket create propertydesk-files
   ```

4. **Deploy**:
   ```bash
   npm run deploy
   ```

