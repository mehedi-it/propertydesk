---
name: backend-wiring
description: Use to connect a converted page or feature to D1: schema, validators, service, guards, server actions, audit log, SMS events, tests.
---
Per feature, in order: 1) db/schema.ts + migration. 2) zod validators lib/validators/x.ts. 3) service lib/services/x.ts (the ONLY code that touches the DB; takes the acting user). 4) server action or route handler: requireRole() + requireApproved(), then service. 5) page swaps lib/mock for the service. 6) audit() on every admin write. 7) notify(event, ...) writes sms_logs + notifications. 8) tests (vitest).
Shared helpers, create once: lib/cf.ts (env bindings), lib/auth/session.ts, requireRole, requireApproved, audit, notify, paginate, formatBDT, lib/status.ts (allowed status transitions; invalid throws), lib/visibility.ts, lib/permissions.ts.
One serializer per audience: toPublicProperty, toBuyerProperty, toDeveloperProperty, toOwnerProperty, toAdminProperty. Pages and APIs never receive raw rows.
Done = build passes, tests pass, list changed files only.
