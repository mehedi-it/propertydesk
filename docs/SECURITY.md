# PropertyDesk Security Review & Audit Report

**Date:** 2026-11-01  
**Status:** PASSED  
**Scope:** Complete Codebase Security Audit (Server Actions, Route Handlers, Database Queries, Authentication, Authorization, Privacy Serializers, Sensitive Data Handling, Rate Limiting, HTTP Security Headers).

---

## 1. Executive Summary

A comprehensive security review and penetration audit was conducted on PropertyDesk in accordance with `.agent/rules/project.md` and the system specifications. All identified potential security vulnerabilities, IDOR risks, information leak vectors, and rate limit gaps have been addressed and validated.

---

## 2. Security Audit & Remediations Matrix

| Category | Requirement | Audit Findings & Remediations | Status |
| :--- | :--- | :--- | :---: |
| **Authentication & Session Guards** | Every server action & route handler verifies session and role before execution | Verified across all server actions in `lib/actions/*` and routes under `app/api/*`. Role layouts (`admin`, `buyer`, `seller`, `agent`, `developer`) enforce `requireRole()`. Unapproved users (`pending`, `suspended`) are blocked. | **SECURE** |
| **IDOR Protection** | URL/Form IDs verified against authenticated user ID & role | Remediated `lib/actions/offer.ts` to ensure agents can only submit offers for their assigned properties. Fixed `lib/actions/matching.ts` `recordViewHistory` to derive identity exclusively from `getSession()` rather than caller arguments. | **SECURE** |
| **Cron & API Endpoints** | Fail-closed cron authentication; admin session on export & media | `app/api/cron/match/route.ts` and `app/api/cron/sms/route.ts` now fail closed with 401 when `CRON_SECRET` is unset, empty, or mismatched (fallback removed). `app/api/export/csv/route.ts` and `app/api/admin/media/[key]/route.ts` strictly enforce an active approved admin session. | **SECURE** |
| **Rate Limiting & PIN Security** | Rate limit by IP & mobile in D1; constant-time PIN comparison; generic login error | Implemented D1-based rate limiting in `lib/actions/auth.ts` (max 5 failed logins / 15m; max 5 registrations/hr per IP). Constant-time PBKDF2 verification via `crypto.subtle.timingSafeEqual`. Unified error message: `"মোবাইল নম্বর অথবা পিন সঠিক নয়।"`. | **SECURE** |
| **Injection & Open Redirects** | Zero `dangerouslySetInnerHTML` with user data; zero raw SQL concat; strict redirect validation | Zero instances of `dangerouslySetInnerHTML` and zero raw SQL string interpolations across the entire codebase. Next.js redirects use validated internal route paths. Cookies use `httpOnly: true`, `sameSite: "lax"`, and `secure: production`. | **SECURE** |
| **Sensitive Data Exposure** | No plaintext PINs in logs, audit logs, SMS logs, or client responses; safe terminal logs | Terminal SMS logs suppressed in production (`NODE_ENV === "production"`). Masked PIN display in development terminal (`[REDACTED]`). Removed PIN leaks from `ActionState` and responses in `lib/actions/auth.ts`. | **SECURE** |
| **HTTP Security Headers** | Modern defensive headers configured in `next.config.ts` | Configured `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and tailored `Content-Security-Policy`. | **SECURE** |
| **Test & Leftover Routes** | Test routes disabled in production; `/ui-states` restricted to admin | Added `if (process.env.NODE_ENV === "production") notFound();` to `/spike`, `/post`, `/buyer-guide`, and `/developer-guide`. Restricted `/ui-states` to authenticated admins (`await requireRole("admin")`). | **SECURE** |
| **Public Privacy & Serializers** | Zero property images, zero private technical fields or values exposed publicly | Verified with `scripts/check-privacy.mjs`. Enforces strict allow-lists via `lib/serializers/property.ts:toPublic()`. No private phone, bottom price, seller ID, or address leaks. | **SECURE** |
| **Unauthenticated Route Guards** | Verification that protected roles redirect to login | Extended `scripts/check-privacy.mjs` to test unauthenticated access to `/admin`, `/buyer`, `/seller`, `/agent`, `/developer`, ensuring immediate 307/302 redirects to `/login`. | **SECURE** |

---

## 3. Detailed Verification Items

### 3.1. Authentication & PIN Security
- **Algorithm:** PBKDF2-SHA256 via Web Crypto (`crypto.subtle`), 100,000 iterations, 16-byte cryptographically secure random salt per user.
- **Constant-Time Comparison:** Evaluated using `timingSafeEqual`.
- **Brute-Force Prevention:** Handled in D1 table `pin_credentials` (`failed_attempts` tracking and `locked_until` timestamps) plus IP-based rate limiting in `audit_logs`.
- **Zero Plaintext Storage:** Neither PINs nor raw session tokens are stored in database tables or audit logs. Only PBKDF2 hash (PIN) and SHA-256 hash (session tokens) are persisted.

### 3.2. Authorization & RBAC
- Role layouts call `await requireRole(expectedRole)` on the server.
- Super-admin accounts are permitted read/action access across role consoles where specified.
- Non-approved users (`account_status !== "approved"`) are redirected to `/account-status` when attempting to access role actions or dashboards.

### 3.3. Cron Hardening
- Cron jobs (`/api/cron/match` and `/api/cron/sms`) require an `Authorization: Bearer <CRON_SECRET>` header.
- Fails closed immediately if `process.env.CRON_SECRET` is undefined, empty, or differs from the header.

### 3.4. HTTP Security Headers
Added in `next.config.ts`:
```http
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; frame-ancestors 'none'; form-action 'self'; base-uri 'self';
```

---

## 4. Conclusion

All 10 required security review aspects have been audited, patched, and verified. The codebase satisfies all requirements specified in `.agent/rules/project.md` and the SRS.

