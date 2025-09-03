---
name: auth-sms
description: Use for registration, admin approval, PIN login, sessions, role guards, SMS sending, retry and SMS logs.
---
Read docs/requirements.md sections 4 and 10.
Flow: register -> pending -> admin approves -> SMS "account created" + login PIN -> login with mobile + PIN. No OTP at registration.
PIN: 6 digits, random (crypto.getRandomValues), stored hashed in D1 (users.pin_hash), initial PIN expires in 48h (setting), user can change PIN, resend generates a new PIN (60s cooldown, max 3/day), 5 wrong attempts lock 15 min (settings). Rate limit by mobile and IP using D1 counters. Turnstile on login and resend. Never put PIN in logs, audit_logs or sms_logs (mask text).
Session: signed HttpOnly cookie (jose). middleware guards by role and account_status=approved; others go to /account-status.
SMS: one adapter lib/sms.ts (provider from env). Credentials are Worker secrets. Every send writes sms_logs (event, recipient, status queued|sent|failed, reason, retry_count). Retry max 3 (1, 5, 30 min) by the cron tick. Admin toggles per event, admin alert numbers in settings. Events list: requirements.md section 10.
