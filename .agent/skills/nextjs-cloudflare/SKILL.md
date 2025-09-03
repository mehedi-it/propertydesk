---
name: nextjs-cloudflare
description: Use for project setup, wrangler config, D1/R2 bindings, migrations, cron tick, secrets, deploy, and size/CPU problems on Cloudflare.
---
Setup: create the app with npm create cloudflare@latest (choose Next.js) or add @opennextjs/cloudflare + wrangler to a Next.js app (manual wrangler.jsonc). Scripts per Cloudflare docs: npm run dev, npm run preview (opennextjs-cloudflare build && preview), npm run deploy (build && deploy), npm run cf-typegen. Verify current commands in Cloudflare's OpenNext guide. Cloudflare also offers vinext (Next.js API on Vite, experimental/beta); try it only if the OpenNext spike fails size or CPU limits.
Bindings in wrangler.jsonc: DB (D1), FILES (R2, private, no public domain). Read them only in lib/cf.ts.
Migrations: drizzle-kit generate; wrangler d1 migrations apply DB --local first, then --remote.
Secrets: wrangler secret put SESSION_SECRET, SMS_API_KEY, SMS_SENDER_ID, TURNSTILE_SECRET.
Cron: a tiny separate Worker (workers/cron) with a cron trigger every minute calls POST /api/internal/tick with a secret header. The tick: send queued SMS, retry failed, process up to 20 match_jobs, exit fast if empty.
Images: R2 private. Upload through a route handler (type check by content, size limit), serve ONLY via /api/admin/files/[id] after an admin role check.
Spike first: one D1-backed page, deploy, record gzipped bundle size and error rate in docs/SPIKE.md.
