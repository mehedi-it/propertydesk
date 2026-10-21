# PropertyDesk Secondary Admin Setup & Emergency Recovery

This guide explains how admin accounts are safely governed in PropertyDesk and how to restore admin access if all active admin credentials are unavailable.

---

## 1. Safety Guardrails in Application
- **Minimum One Admin Rule**: The system strictly forbids deleting or suspending the last active administrator via `adminSuspendUserAction` or user deletion handlers. Any attempt will throw an informative Bangla/English error:
  `"সিস্টেমে সর্বনিম্ন একজন সক্রিয় অ্যাডমিন আবশ্যক; সর্বশেষ অ্যাডমিনকে স্থগিত করা যাবে না।"`
- **Audited Admin Creation**: Any administrator can create another admin account at `/admin/users` with the role dropdown set to "অ্যাডমিন (Admin)". Every creation is logged to `audit_logs` with the creator's ID, timestamp, and target mobile number.

---

## 2. Recommended: Create a Secondary Administrator
1. Sign in to `/admin` as an existing administrator.
2. Navigate to **ব্যবহারকারী (Users)** at `/admin/users`.
3. Open **সরাসরি নতুন ব্যবহারকারী তৈরি করুন (Direct Admin Creation)**.
4. Enter the administrator's full name, valid Bangladeshi mobile number (e.g. `018XXXXXXXX`), and select **ভূমিকা: অ্যাডমিন (Admin)**.
5. Click **তৈরি ও নিশ্চিত করুন**.
6. If the SMS gateway is connected, the 6-character password is automatically queued and delivered via SMS.
7. If the SMS gateway is offline, a modal appears on screen with a **Copy** button and a direct **WhatsApp** trigger to deliver the password securely to the secondary administrator.

---

## 3. Emergency CLI Recovery (Local / Cloudflare D1)

If all admin credentials are lost or unreachable, you can directly activate or insert an administrator account using the Wrangler D1 CLI without bypassing security layers.

### Step A: Check Existing Admins
```powershell
npx wrangler d1 execute DB --local --command="SELECT id, name, mobile, role, account_status FROM users WHERE role = 'admin';"
```

### Step B: Reset Password via PBKDF2 Hash
PropertyDesk uses standard PBKDF2-SHA256 (`100,000` iterations) in the format `pbkdf2$iterations$salt$hash`.

For emergency local login with temporary PIN `135790`:
```sql
UPDATE pin_credentials 
SET pin_hash = 'pbkdf2$100000$73616c74736565646c6f63616c64656d6f$8d6e326300445a4be014aa27da8fa8f98a2624d678bb15df4d7c07b469b62ca7',
    failed_attempts = 0,
    locked_until = NULL,
    pin_expires_at = 253402300799000
WHERE user_id = (SELECT id FROM users WHERE role = 'admin' LIMIT 1);
```

Execute via Wrangler:
```powershell
npx wrangler d1 execute DB --local --command="UPDATE pin_credentials SET failed_attempts = 0, locked_until = NULL WHERE user_id = (SELECT id FROM users WHERE role = 'admin' LIMIT 1);"
```

### Step C: Promote Existing User to Admin
```powershell
npx wrangler d1 execute DB --local --command="UPDATE users SET role = 'admin', account_status = 'approved' WHERE mobile = '+8801788326333';"
```

---

## 4. Post-Recovery Procedure
1. Log in immediately at `/login`.
2. Navigate to `/change-pin` (or click **পাসওয়ার্ড পরিবর্তন** in the sidebar).
3. Set a new, strong 6-character alphanumeric password. This automatically invalidates any other active sessions.
4. Verify `/admin/audit` to confirm all recent actions are logged.

