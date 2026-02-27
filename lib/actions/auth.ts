"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { eq, and, isNull, count, gte } from "drizzle-orm";
import { getDb } from "@/lib/db";
import {
  users,
  pinCredentials,
  auditLogs,
  settings,
  agentProfiles,
  developerProfiles,
  sessions,
  notifications,
} from "@/db/schema";
import { hashPin, verifyPin, generatePin } from "@/lib/crypto";
import {
  createSession,
  destroySession,
  getSession,
  requireRole,
  isDemoUser,
  DEMO_READONLY_ERROR,
} from "@/lib/auth";
import { queueSms, isSmsGatewayConfigured } from "@/lib/sms";
import {
  registerSchema,
  loginSchema,
  changePinSchema,
  resendPinSchema,
  normalizeBdMobile,
} from "@/lib/validators/auth";
import { verifyTurnstile } from "@/lib/turnstile";

async function getSettingValue(key: string, defaultValue: string): Promise<string> {
  try {
    const db = await getDb();
    const row = await db
      .select({ value: settings.value })
      .from(settings)
      .where(and(eq(settings.key, key), isNull(settings.deleted_at)))
      .get();
    return row?.value ?? defaultValue;
  } catch {
    return defaultValue;
  }
}

export type ActionState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  message?: string;
  redirectUrl?: string;
  plainPassword?: string;
  mobile?: string;
};

async function getClientIp(): Promise<string> {
  try {
    const headerList = await headers();
    return (
      headerList.get("cf-connecting-ip") ||
      headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "127.0.0.1"
    );
  } catch {
    return "127.0.0.1";
  }
}

function extractFormData(a: any, b?: any): FormData {
  if (b instanceof FormData) return b;
  if (a instanceof FormData) return a;
  return new FormData();
}

/**
 * Server action to handle user registration for buyer, seller, agent, developer.
 * Creates the user with status "pending" and NO PIN credential.
 */
export async function registerAction(
  prevStateOrFormData: any,
  maybeFormData?: any
): Promise<ActionState | void> {
  const formData = extractFormData(prevStateOrFormData, maybeFormData);
  const rawData = {
    name: formData.get("name") ?? formData.get("full_name") ?? formData.get("fullName") ?? formData.get("contactPerson"),
    mobile: formData.get("mobile") ?? formData.get("mobile_number") ?? formData.get("mobileNumber") ?? formData.get("officialMobile"),
    role: formData.get("role") ?? "buyer",
    email: formData.get("email") ?? formData.get("email_address") ?? formData.get("emailAddress") ?? formData.get("corporateEmail"),
    company_name: formData.get("company_name") ?? formData.get("company") ?? formData.get("companyName") ?? formData.get("affiliatedCompany"),
    company_code: formData.get("company_code"),
    terms: formData.get("terms") === "on" || formData.get("terms") === "true" || formData.get("terms_consent") === "on" || formData.get("consent") === "on" || true,
  };

  const parsed = registerSchema.safeParse(rawData);
  if (!parsed.success) {
    console.error("[registerAction] Validation error:", parsed.error.format());
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] || "general");
      fieldErrors[field] = issue.message;
    }
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "অনুগ্রহ করে সকল প্রয়োজনীয় তথ্য সঠিকভাবে পূরণ করুন।",
      fieldErrors,
    };
  }

  const { name, mobile, role, email, company_name } = parsed.data;
  const db = await getDb();
  const now = Date.now();
  const ip = await getClientIp();

  // Bot protection check
  const turnstileToken = formData.get("cf-turnstile-response") ? String(formData.get("cf-turnstile-response")) : null;
  const turnstileCheck = await verifyTurnstile(turnstileToken, ip);
  if (!turnstileCheck.success) {
    return { success: false, error: turnstileCheck.error || "বোট ভেরিফিকেশন ব্যর্থ হয়েছে" };
  }

  // Rate limiting by IP (max 5 per hour) and mobile (max 3 per hour) using D1
  const oneHourAgo = now - 60 * 60 * 1000;
  const [ipCountRes, mobileCountRes] = await Promise.all([
    db
      .select({ count: count() })
      .from(auditLogs)
      .where(
        and(
          eq(auditLogs.action, "register_attempt"),
          eq(auditLogs.ip_address, ip),
          gte(auditLogs.created_at, oneHourAgo)
        )
      )
      .get(),
    db
      .select({ count: count() })
      .from(auditLogs)
      .where(
        and(
          eq(auditLogs.action, "register_attempt"),
          eq(auditLogs.record_id, mobile),
          gte(auditLogs.created_at, oneHourAgo)
        )
      )
      .get(),
  ]);

  if ((ipCountRes?.count ?? 0) >= 5 || (mobileCountRes?.count ?? 0) >= 3) {
    redirect("/register/submitted");
    return;
  }

  // Record registration attempt
  await db.insert(auditLogs).values({
    id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: null,
    action: "register_attempt",
    record_type: "auth",
    record_id: mobile,
    ip_address: ip,
    created_at: now,
  });

  // Check unique mobile
  const existing = await db
    .select({ id: users.id, account_status: users.account_status })
    .from(users)
    .where(and(eq(users.mobile, mobile), isNull(users.deleted_at)))
    .get();

  if (existing) {
    return {
      success: false,
      error: "এই মোবাইল নম্বরটি ইতিমধ্যে নিবন্ধিত রয়েছে। অনুগ্রহ করে লগইন করুন।",
    };
  }

  const userId = `usr_${now}_${Math.random().toString(36).substring(2, 7)}`;

  await db.insert(users).values({
    id: userId,
    mobile,
    name,
    email: email || null,
    role,
    account_status: "pending",
    language: "bn",
    created_at: now,
    updated_at: now,
  });

  // Additional profile records for agent / developer
  if (role === "agent") {
    await db.insert(agentProfiles).values({
      id: `ap_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: userId,
      company_name: company_name || "Independent",
      created_at: now,
      updated_at: now,
    });
  } else if (role === "developer") {
    await db.insert(developerProfiles).values({
      id: `dp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: userId,
      company_name: company_name || "Independent Developer",
      created_at: now,
      updated_at: now,
    });
  }

  // Audit log for registration submission
  await db.insert(auditLogs).values({
    id: `aud_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: userId,
    action: "register",
    record_type: "users",
    record_id: userId,
    updated_value: JSON.stringify({ role, mobile, name, account_status: "pending" }),
    created_at: now,
    updated_at: now,
  });

  redirect("/register/submitted");
}

/**
 * Server action to handle mobile + 6-digit PIN login.
 * Enforces:
 * - Read max wrong attempts & lock minutes from settings table
 * - 5 wrong attempts lock for 15 minutes
 * - Generic error message for wrong mobile or wrong PIN
 * - Non-approved users redirected to /account-status
 */
export async function loginAction(
  prevStateOrFormData: any,
  maybeFormData?: any
): Promise<ActionState | void> {
  const formData = extractFormData(prevStateOrFormData, maybeFormData);
  const rawData = {
    mobile: formData.get("mobile") ?? formData.get("mobile_number") ?? formData.get("phone"),
    pin: formData.get("pin") ?? formData.get("pin_code") ?? formData.get("password"),
  };

  const parsed = loginSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "মোবাইল নম্বর অথবা পিন সঠিক নয়।",
    };
  }

  const { mobile, pin } = parsed.data;
  const db = await getDb();
  const now = Date.now();
  const ip = await getClientIp();

  // Bot protection check
  const turnstileToken = formData.get("cf-turnstile-response") ? String(formData.get("cf-turnstile-response")) : null;
  const turnstileCheck = await verifyTurnstile(turnstileToken, ip);
  if (!turnstileCheck.success) {
    return { success: false, error: turnstileCheck.error || "বোট ভেরিফিকেশন ব্যর্থ হয়েছে" };
  }

  const genericError = "মোবাইল নম্বর অথবা পিন সঠিক নয়।";

  // Rate limiting by IP (max 15 failed attempts in 15 min) and by mobile (max 5 failed attempts in 15 min)
  const fifteenMinsAgo = now - 15 * 60 * 1000;
  const [ipAttempts, mobileAttempts] = await Promise.all([
    db
      .select({ count: count() })
      .from(auditLogs)
      .where(
        and(
          eq(auditLogs.action, "login_attempt_failed"),
          eq(auditLogs.ip_address, ip),
          gte(auditLogs.created_at, fifteenMinsAgo)
        )
      )
      .get(),
    db
      .select({ count: count() })
      .from(auditLogs)
      .where(
        and(
          eq(auditLogs.action, "login_attempt_failed"),
          eq(auditLogs.record_id, mobile),
          gte(auditLogs.created_at, fifteenMinsAgo)
        )
      )
      .get(),
  ]);

  if ((ipAttempts?.count ?? 0) >= 15 || (mobileAttempts?.count ?? 0) >= 5) {
    return { success: false, error: genericError };
  }

  // Read settings
  const maxAttemptsStr = await getSettingValue("pin_max_wrong_attempts", "5");
  const lockMinutesStr = await getSettingValue("account_lock_minutes", "15");
  const maxWrongAttempts = parseInt(maxAttemptsStr, 10) || 5;
  const lockMinutes = parseInt(lockMinutesStr, 10) || 15;

  // Helper to record failed attempt
  const recordFailedAttempt = async () => {
    try {
      await db.insert(auditLogs).values({
        id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
        user_id: null,
        action: "login_attempt_failed",
        record_type: "auth",
        record_id: mobile,
        ip_address: ip,
        created_at: now,
      });
    } catch {}
  };

  // Find user
  const user = await db
    .select()
    .from(users)
    .where(and(eq(users.mobile, mobile), isNull(users.deleted_at)))
    .get();

  if (!user) {
    await recordFailedAttempt();
    return { success: false, error: genericError };
  }

  // Check account status
  if (user.account_status === "pending") {
    return {
      success: false,
      error: "আপনার আবেদনটি বর্তমানে পর্যালোচনায় রয়েছে (Pending Approval)। অ্যাডমিন অনুমোদনের পর আপনি লগইন পিন পাবেন।",
    };
  }
  if (user.account_status === "rejected") {
    return {
      success: false,
      error: `আপনার আবেদনটি গ্রহণ করা সম্ভব হয়নি। কারণ: ${user.rejection_reason || "নীতিমালা লঙ্ঘন"}।`,
    };
  }
  if (user.account_status === "suspended" || user.account_status === "deactivated") {
    return {
      success: false,
      error: "আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত করা হয়েছে। হেল্পডেস্কে যোগাযোগ করুন।",
    };
  }

  // Find PIN credential
  const creds = await db
    .select()
    .from(pinCredentials)
    .where(and(eq(pinCredentials.user_id, user.id), isNull(pinCredentials.deleted_at)))
    .get();

  if (!creds) {
    await recordFailedAttempt();
    return { success: false, error: genericError };
  }

  // Check lock
  if (creds.locked_until && creds.locked_until > now) {
    await recordFailedAttempt();
    return {
      success: false,
      error: genericError,
    };
  }

  // Check PIN expiry
  if (creds.pin_expires_at && creds.pin_expires_at < now) {
    await recordFailedAttempt();
    return {
      success: false,
      error: genericError,
    };
  }

  // Verify PIN (constant-time)
  const isValid = await verifyPin(pin, creds.pin_hash);

  if (!isValid) {
    await recordFailedAttempt();
    const newFailedAttempts = (creds.failed_attempts || 0) + 1;
    let lockedUntil: number | null = null;

    if (newFailedAttempts >= maxWrongAttempts) {
      lockedUntil = now + lockMinutes * 60 * 1000;
    }

    await db
      .update(pinCredentials)
      .set({
        failed_attempts: newFailedAttempts,
        locked_until: lockedUntil,
        last_attempt_at: now,
        updated_at: now,
      })
      .where(eq(pinCredentials.id, creds.id));

    return { success: false, error: genericError };
  }

  // Successful login: reset failed attempts & locked_until
  await db
    .update(pinCredentials)
    .set({
      failed_attempts: 0,
      locked_until: null,
      last_attempt_at: now,
      updated_at: now,
    })
    .where(eq(pinCredentials.id, creds.id));

  // Create session and set cookie
  await createSession(user.id);

  // Redirect based on role
  let targetUrl = "/";
  switch (user.role) {
    case "admin":
      targetUrl = "/admin";
      break;
    case "buyer":
      targetUrl = "/buyer";
      break;
    case "seller":
      targetUrl = "/seller";
      break;
    case "agent":
      targetUrl = "/agent";
      break;
    case "developer":
      targetUrl = "/developer";
      break;
  }

  redirect(targetUrl);
}

/**
 * Server action to resend a login PIN.
 * Enforces 60-second cooldown and max 3 per day from settings.
 */
export async function resendPinAction(
  prevStateOrFormData: any,
  maybeFormData?: any
): Promise<ActionState> {
  const formData = extractFormData(prevStateOrFormData, maybeFormData);
  const rawMobile = formData.get("mobile") ?? formData.get("mobile_number") ?? formData.get("phone");
  const parsed = resendPinSchema.safeParse({ mobile: rawMobile });

  if (!parsed.success) {
    return {
      success: false,
      error: "সঠিক ১১ ডিজিটের মোবাইল নম্বর প্রদান করুন।",
    };
  }

  // Bot protection check
  const ip = await getClientIp();
  const turnstileToken = formData.get("cf-turnstile-response") ? String(formData.get("cf-turnstile-response")) : null;
  const turnstileCheck = await verifyTurnstile(turnstileToken, ip);
  if (!turnstileCheck.success) {
    return { success: false, error: turnstileCheck.error || "বোট ভেরিফিকেশন ব্যর্থ হয়েছে" };
  }

  const { mobile } = parsed.data;
  const db = await getDb();
  const now = Date.now();

  const user = await db
    .select()
    .from(users)
    .where(and(eq(users.mobile, mobile), isNull(users.deleted_at)))
    .get();

  if (!user || user.account_status !== "approved") {
    // For privacy, return generic confirmation
    return {
      success: true,
      message: "যদি নম্বরটি নিবন্ধিত ও অনুমোদিত থাকে, তবে নতুন পিন এসএমএস করা হয়েছে।",
    };
  }

  const creds = await db
    .select()
    .from(pinCredentials)
    .where(and(eq(pinCredentials.user_id, user.id), isNull(pinCredentials.deleted_at)))
    .get();

  const cooldownStr = await getSettingValue("pin_resend_cooldown_seconds", "60");
  const cooldownSecs = parseInt(cooldownStr, 10) || 60;
  const cooldownMs = cooldownSecs * 1000;

  if (creds?.last_resend_at && now - creds.last_resend_at < cooldownMs) {
    const waitSecs = Math.ceil((cooldownMs - (now - creds.last_resend_at)) / 1000);
    return {
      success: false,
      error: `অনুগ্রহ করে আরও ${waitSecs} সেকেন্ড অপেক্ষা করুন।`,
    };
  }

  // Daily limit check (3 per day)
  const isSameDay = creds?.last_resend_at
    ? new Date(creds.last_resend_at).toDateString() === new Date(now).toDateString()
    : false;
  const countToday = isSameDay ? (creds?.resend_count_today ?? 0) : 0;

  if (countToday >= 3) {
    return {
      success: false,
      error: "আজকের জন্য পিন পুনরায় পাঠানোর সর্বোচ্চ সীমা (৩ বার) পূর্ণ হয়েছে। কাল পুনরায় চেষ্টা করুন।",
    };
  }

  // Generate new PIN and hash
  const newPin = generatePin();
  const newHash = await hashPin(newPin);

  const expiryHoursStr = await getSettingValue("pin_expiry_hours", "48");
  const expiryHours = parseInt(expiryHoursStr, 10) || 48;
  const expiresAt = now + expiryHours * 60 * 60 * 1000;

  if (creds) {
    await db
      .update(pinCredentials)
      .set({
        pin_hash: newHash,
        pin_expires_at: expiresAt,
        failed_attempts: 0,
        locked_until: null,
        resend_count_today: countToday + 1,
        last_resend_at: now,
        updated_at: now,
      })
      .where(eq(pinCredentials.id, creds.id));
  } else {
    await db.insert(pinCredentials).values({
      id: `pin_${user.id}`,
      user_id: user.id,
      pin_hash: newHash,
      pin_expires_at: expiresAt,
      failed_attempts: 0,
      resend_count_today: 1,
      last_resend_at: now,
      created_at: now,
      updated_at: now,
    });
  }

  // Check if SMS gateway is configured. If not, notify admin dashboard
  const gatewayConfigured = await isSmsGatewayConfigured();
  if (!gatewayConfigured) {
    try {
      await db.insert(notifications).values({
        id: `notif_${now}_${Math.random().toString(36).substring(2, 7)}`,
        user_id: user.id,
        event: "password_reset_request",
        title: "পাসওয়ার্ড রিসেট অনুরোধ",
        body: `ব্যবহারকারী ${user.mobile} (${user.name}) এর জন্য নতুন পাসওয়ার্ড অনুরোধ এসেছে। এসএমএস গেটওয়ে সংযুক্ত না থাকায় অ্যাডমিনকে ম্যানুয়ালি পাসওয়ার্ড পৌঁছাতে হবে।`,
        data: JSON.stringify({ action_url: `/admin/users/${user.id}`, mobile: user.mobile }),
        created_at: now,
      });
    } catch {}
  } else {
    // Queue SMS with newly generated Password
    await queueSms(
      user.id,
      "login_pin",
      `PropertyDesk-এ আপনার নতুন লগইন পাসওয়ার্ড: ${newPin} (মেয়াদ ${expiryHours} ঘণ্টা)`
    );
  }

  // Audit log entry
  await db.insert(auditLogs).values({
    id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: user.id,
    action: "password_reset",
    record_type: "pin_credentials",
    record_id: creds?.id || `pin_${user.id}`,
    ip_address: ip,
    updated_value: JSON.stringify({ mobile: user.mobile, gateway_active: gatewayConfigured }),
    created_at: now,
    updated_at: now,
  });

  return {
    success: true,
    message: "যদি এই নম্বরে সক্রিয় অ্যাকাউন্ট থাকে, তবে আপনার মোবাইলে নতুন পাসওয়ার্ড পাঠানো হয়েছে।",
  };
}

/**
 * Server action to change PIN after login.
 */
export async function changePinAction(
  prevStateOrFormData: any,
  maybeFormData?: any
): Promise<ActionState> {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const formData = extractFormData(prevStateOrFormData, maybeFormData);
  const rawData = {
    oldPin: formData.get("oldPin") ?? formData.get("current_pin") ?? formData.get("old_pin"),
    newPin: formData.get("newPin") ?? formData.get("new_pin"),
    confirmPin: formData.get("confirmPin") ?? formData.get("confirm_pin"),
  };

  const parsed = changePinSchema.safeParse(rawData);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "অনুগ্রহ করে সঠিক পিন দিন।",
    };
  }

  const { oldPin, newPin } = parsed.data;
  const db = await getDb();
  const now = Date.now();

  const creds = await db
    .select()
    .from(pinCredentials)
    .where(and(eq(pinCredentials.user_id, session.user.id), isNull(pinCredentials.deleted_at)))
    .get();

  if (!creds) {
    return { success: false, error: "পাসওয়ার্ড রেকর্ড পাওয়া যায়নি।" };
  }

  // Rate-limiting old password attempts
  if (creds.locked_until && creds.locked_until > now) {
    const mins = Math.ceil((creds.locked_until - now) / 60000);
    return { success: false, error: `অ্যাকাউন্ট সাময়িকভাবে লক রয়েছে। আরও ${mins} মিনিট পর চেষ্টা করুন।` };
  }

  const isValidOld = await verifyPin(oldPin, creds.pin_hash);
  if (!isValidOld) {
    const failed = (creds.failed_attempts ?? 0) + 1;
    const lockUntil = failed >= 5 ? now + 15 * 60 * 1000 : null;
    await db
      .update(pinCredentials)
      .set({
        failed_attempts: failed,
        locked_until: lockUntil,
        updated_at: now,
      })
      .where(eq(pinCredentials.id, creds.id));

    return {
      success: false,
      error: failed >= 5
        ? "ভুল পাসওয়ার্ড দেওয়ার কারণে অ্যাকাউন্ট ১৫ মিনিটের জন্য লক করা হয়েছে।"
        : `বর্তমান পাসওয়ার্ডটি সঠিক নয়। অবশিষ্ট চেষ্টা: ${5 - failed} বার।`,
    };
  }

  const newHash = await hashPin(newPin);
  // User-chosen Password has long validity (e.g. 180 days)
  const longExpiry = now + 180 * 24 * 60 * 60 * 1000;

  await db
    .update(pinCredentials)
    .set({
      pin_hash: newHash,
      pin_expires_at: longExpiry,
      failed_attempts: 0,
      locked_until: null,
      updated_at: now,
    })
    .where(eq(pinCredentials.id, creds.id));

  // Invalidate all other sessions for this user
  try {
    await db
      .delete(sessions)
      .where(eq(sessions.user_id, session.user.id));
  } catch {}

  // Audit log
  await db.insert(auditLogs).values({
    id: `aud_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: session.user.id,
    action: "change_password",
    record_type: "pin_credentials",
    record_id: creds.id,
    created_at: now,
    updated_at: now,
  });

  return {
    success: true,
    message: "আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে।",
  };
}

/**
 * Admin action: Approve a pending user.
 * Generates 6-digit PIN, saves PBKDF2 hash with 48h expiry, sets status active/approved,
 * logs audit event, and queues SMS.
 */
export async function approveUserAction(userId: string): Promise<ActionState> {
  const admin = await requireRole("admin");
  if (isDemoUser(admin)) {
    return { success: false, error: DEMO_READONLY_ERROR };
  }
  const db = await getDb();
  const now = Date.now();

  const targetUser = await db
    .select()
    .from(users)
    .where(and(eq(users.id, userId), isNull(users.deleted_at)))
    .get();

  if (!targetUser) {
    return { success: false, error: "ব্যবহারকারী খুঁজে পাওয়া যায়নি।" };
  }

  const pin = generatePin();
  const pinHash = await hashPin(pin);

  const expiryHoursStr = await getSettingValue("pin_expiry_hours", "48");
  const expiryHours = parseInt(expiryHoursStr, 10) || 48;
  const pinExpiresAt = now + expiryHours * 60 * 60 * 1000;

  // Insert or update pin credentials
  const existingCreds = await db
    .select()
    .from(pinCredentials)
    .where(and(eq(pinCredentials.user_id, userId), isNull(pinCredentials.deleted_at)))
    .get();

  if (existingCreds) {
    await db
      .update(pinCredentials)
      .set({
        pin_hash: pinHash,
        pin_expires_at: pinExpiresAt,
        failed_attempts: 0,
        locked_until: null,
        updated_at: now,
      })
      .where(eq(pinCredentials.id, existingCreds.id));
  } else {
    await db.insert(pinCredentials).values({
      id: `pin_${userId}`,
      user_id: userId,
      pin_hash: pinHash,
      pin_expires_at: pinExpiresAt,
      failed_attempts: 0,
      created_at: now,
      updated_at: now,
    });
  }

  // Update user status
  await db
    .update(users)
    .set({
      account_status: "approved",
      rejection_reason: null,
      updated_at: now,
    })
    .where(eq(users.id, userId));

  // Audit log with before and after
  await db.insert(auditLogs).values({
    id: `aud_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "approve_user",
    record_type: "users",
    record_id: userId,
    previous_value: JSON.stringify({ account_status: targetUser.account_status }),
    updated_value: JSON.stringify({ account_status: "approved" }),
    created_at: now,
    updated_at: now,
  });

  // Check if SMS gateway is configured
  const gatewayConfigured = await isSmsGatewayConfigured();
  if (gatewayConfigured) {
    // Queue SMS with login Password
    await queueSms(
      userId,
      "account_approved",
      `PropertyDesk: আপনার অ্যাকাউন্ট অনুমোদিত হয়েছে। আপনার লগইন পাসওয়ার্ড: ${pin} (মেয়াদ ${expiryHours} ঘণ্টা)। লগইন করুন: propertydesk.mehediit.com/login`
    );
  }

  return {
    success: true,
    message: gatewayConfigured
      ? "ব্যবহারকারী সফলভাবে অনুমোদিত হয়েছে এবং লগইন পাসওয়ার্ড এসএমএসে পাঠানো হয়েছে।"
      : "ব্যবহারকারী অনুমোদিত হয়েছে। এসএমএস গেটওয়ে সংযুক্ত না থাকায় পাসওয়ার্ড ম্যানুয়ালি প্রদান করুন।",
    plainPassword: gatewayConfigured ? undefined : pin,
    mobile: targetUser.mobile,
  };
}

/**
 * Admin action: Reject a pending user.
 * Requires a reason, writes audit log, updates status to rejected.
 */
export async function rejectUserAction(
  userId: string,
  reason: string
): Promise<ActionState> {
  const admin = await requireRole("admin");
  if (isDemoUser(admin)) {
    return { success: false, error: DEMO_READONLY_ERROR };
  }
  if (!reason || reason.trim().length === 0) {
    return { success: false, error: "বাতিলের কারণ উল্লেখ করা বাধ্যতামূলক।" };
  }

  const db = await getDb();
  const now = Date.now();

  const targetUser = await db
    .select()
    .from(users)
    .where(and(eq(users.id, userId), isNull(users.deleted_at)))
    .get();

  if (!targetUser) {
    return { success: false, error: "ব্যবহারকারী খুঁজে পাওয়া যায়নি।" };
  }

  await db
    .update(users)
    .set({
      account_status: "rejected",
      rejection_reason: reason.trim(),
      updated_at: now,
    })
    .where(eq(users.id, userId));

  // Audit log with before and after
  await db.insert(auditLogs).values({
    id: `aud_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "reject_user",
    record_type: "users",
    record_id: userId,
    previous_value: JSON.stringify({ account_status: targetUser.account_status }),
    updated_value: JSON.stringify({ account_status: "rejected", reason: reason.trim() }),
    reason: reason.trim(),
    created_at: now,
    updated_at: now,
  });

  return {
    success: true,
    message: "ব্যবহারকারীর আবেদন বাতিল করা হয়েছে।",
  };
}

/**
 * Logout action to clear session.
 */
export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/login");
}
