---
name: security-review
description: Use for the final review. Checks every route and serializer against the hard rules and acceptance tests. Read-only; writes docs/SECURITY_REVIEW.md.
---
Check and report pass/fail with file and line:
1. Every route, page and server action has requireRole + requireApproved.
2. No property image, URL or thumbnail reaches any non-admin response; R2 has no public URL.
3. Serializers: public, buyer, developer, seller outputs contain no ALWAYS_PRIVATE field. Search for raw db rows returned to pages.
4. Percentage note and bottom price appear only in admin code.
5. No inquiry, visit ID, commission code or tables.
6. PIN never logged or stored in plain text; lockout and rate limits work.
7. Every admin write calls audit().
8. Zod validation on every input; file upload checks.
9. Status transitions enforced; Closed Won sets property Sold.
10. Matching excludes non-active; no duplicate matches.
11. Backups: D1 export documented. Do not fix; list issues by severity.
