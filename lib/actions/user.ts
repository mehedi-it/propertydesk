"use server";

import { revalidatePath } from "next/cache";
import { eq, and, isNull, count } from "drizzle-orm";
import { getDb } from "@/lib/db";
import {
  users,
  pinCredentials,
  auditLogs,
  agentProfiles,
  developerProfiles,
  agentCompanies,
} from "@/db/schema";
import { requireRole, assertNotDemo, isDemoUser, DEMO_READONLY_ERROR } from "@/lib/auth";
import { hashPin, generatePin } from "@/lib/crypto";
import { queueSms, isSmsGatewayConfigured } from "@/lib/sms";
import { getSetting } from "@/lib/settings";
import { normalizeBdMobile } from "@/lib/validators/phone";

/**
 * Suspend User
 */
export async function adminSuspendUserAction(userId: string): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const user = await db
    .select()
    .from(users)
    .where(and(eq(users.id, userId), isNull(users.deleted_at)))
    .get();

  if (!user) {
    throw new Error("ব্যবহারকারী পাওয়া যায়নি");
  }

  // Prevent suspending the last active admin
  if (user.role === "admin") {
    const adminCount = await db
      .select({ count: count() })
      .from(users)
      .where(and(eq(users.role, "admin"), eq(users.account_status, "approved"), isNull(users.deleted_at)))
      .get();

    if ((adminCount?.count ?? 0) <= 1) {
      throw new Error("সিস্টেমে সর্বনিম্ন একজন সক্রিয় অ্যাডমিন আবশ্যক; সর্বশেষ অ্যাডমিনকে স্থগিত করা যাবে না।");
    }
  }

  await db
    .update(users)
    .set({
      account_status: "suspended",
      updated_at: now,
    })
    .where(eq(users.id, userId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "USER_SUSPENDED",
    record_type: "user",
    record_id: userId,
    updated_value: JSON.stringify({ mobile: user.mobile, status: "suspended" }),
    created_at: now,
  });

  await queueSms(
    user.id,
    "account_suspended",
    "আপনার PropertyDesk অ্যাকাউন্ট সাময়িকভাবে স্থগিত করা হয়েছে। বিস্তারিত জানতে সাপোর্টে যোগাযোগ করুন।"
  );

  revalidatePath(`/admin/users/${userId}`);
  revalidatePath("/admin/users");
}

/**
 * Reactivate User
 */
export async function adminReactivateUserAction(userId: string): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const user = await db
    .select()
    .from(users)
    .where(and(eq(users.id, userId), isNull(users.deleted_at)))
    .get();

  if (!user) {
    throw new Error("ব্যবহারকারী পাওয়া যায়নি");
  }

  // Prevent suspending the last active admin
  if (user.role === "admin") {
    const adminCount = await db
      .select({ count: count() })
      .from(users)
      .where(and(eq(users.role, "admin"), eq(users.account_status, "approved"), isNull(users.deleted_at)))
      .get();

    if ((adminCount?.count ?? 0) <= 1) {
      throw new Error("সিস্টেমে সর্বনিম্ন একজন সক্রিয় অ্যাডমিন আবশ্যক; সর্বশেষ অ্যাডমিনকে স্থগিত করা যাবে না।");
    }
  }

  await db
    .update(users)
    .set({
      account_status: "approved",
      updated_at: now,
    })
    .where(eq(users.id, userId));

  await db
    .update(pinCredentials)
    .set({
      failed_attempts: 0,
      locked_until: null,
      updated_at: now,
    })
    .where(eq(pinCredentials.user_id, userId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "USER_REACTIVATED",
    record_type: "user",
    record_id: userId,
    updated_value: JSON.stringify({ mobile: user.mobile, status: "approved" }),
    created_at: now,
  });

  await queueSms(
    user.id,
    "account_reactivated",
    "আপনার PropertyDesk অ্যাকাউন্ট পুনরায় সক্রিয় করা হয়েছে। আপনি এখন লগইন করতে পারবেন।"
  );

  revalidatePath(`/admin/users/${userId}`);
  revalidatePath("/admin/users");
}

/**
 * Reset PIN: Generates a new random 6-digit PIN, hashes it with PBKDF2,
 * queues an SMS to the user, writes audit log, and shows NOTHING in the UI.
 */
export async function adminResetPinAction(userId: string): Promise<{ success: boolean; plainPassword?: string; mobile?: string; error?: string }> {
  const admin = await requireRole("admin");
  if (isDemoUser(admin)) {
    return { success: false, error: DEMO_READONLY_ERROR };
  }
  const db = await getDb();
  const now = Date.now();

  const user = await db
    .select()
    .from(users)
    .where(and(eq(users.id, userId), isNull(users.deleted_at)))
    .get();

  if (!user) {
    throw new Error("ব্যবহারকারী পাওয়া যায়নি");
  }

  // Generate random 6-digit PIN
  const newPin = generatePin();
  const pinHash = await hashPin(newPin);

  const expiryHours = Number(await getSetting("pin_expiry_hours", "48")) || 48;
  const pinExpiresAt = now + expiryHours * 60 * 60 * 1000;

  // Update pin_credentials table
  const cred = await db
    .select({ id: pinCredentials.id })
    .from(pinCredentials)
    .where(eq(pinCredentials.user_id, userId))
    .get();

  if (cred) {
    await db
      .update(pinCredentials)
      .set({
        pin_hash: pinHash,
        pin_expires_at: pinExpiresAt,
        failed_attempts: 0,
        locked_until: null,
        updated_at: now,
      })
      .where(eq(pinCredentials.id, cred.id));
  } else {
    await db.insert(pinCredentials).values({
      id: `pin_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: userId,
      pin_hash: pinHash,
      pin_expires_at: pinExpiresAt,
      failed_attempts: 0,
      locked_until: null,
      created_at: now,
      updated_at: now,
    });
  }

  // Audit Log (PIN is NEVER logged in plain text)
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "USER_PIN_RESET",
    record_type: "user",
    record_id: userId,
    updated_value: JSON.stringify({ mobile: user.mobile, reset_by: admin.id }),
    created_at: now,
  });

  const gatewayConfigured = await isSmsGatewayConfigured();
  if (gatewayConfigured) {
    // Queue SMS with the new PIN (shows NOTHING in the UI per SRS)
    await queueSms(
      user.id,
      "login_pin",
      `আপনার PropertyDesk অ্যাকাউন্টের নতুন লগইন পাসওয়ার্ড: ${newPin}। এটি ${expiryHours} ঘণ্টা কার্যকর থাকবে। কাউকে এই পাসওয়ার্ড শেয়ার করবেন না।`
    );
  }

  revalidatePath(`/admin/users/${userId}`);
  revalidatePath("/admin/users");

  return {
    success: true,
    plainPassword: gatewayConfigured ? undefined : newPin,
    mobile: user.mobile,
  };
}

/**
 * Direct Admin User Creation
 * Creates user directly (any role; agents with company EPIC/BTI/CPDL/Other).
 * Immediately approved, PBKDF2 PIN generated and queued via SMS (never shown/logged).
 */
export async function adminCreateUserAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const name = String(formData.get("name") || "").trim();
  const rawMobile = String(formData.get("mobile") || "").trim();
  const mobile = normalizeBdMobile(rawMobile);
  const role = (String(formData.get("role") || "buyer").toLowerCase().trim()) as any;
  const email = formData.get("email") ? String(formData.get("email")).trim() : null;
  const companyCode = formData.get("company_code") ? String(formData.get("company_code")).toLowerCase().trim() : null;
  const companyName = formData.get("company_name") ? String(formData.get("company_name")).trim() : null;

  if (!name || !mobile) {
    throw new Error("নাম ও সঠিক মোবাইল নম্বর আবশ্যক।");
  }

  // Check unique active mobile
  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(and(eq(users.mobile, mobile), isNull(users.deleted_at)))
    .get();

  if (existing) {
    throw new Error("এই মোবাইল নম্বর দিয়ে ইতিমধ্যে একটি অ্যাকাউন্ট বিদ্যমান রয়েছে।");
  }

  const userId = `usr_${now}_${Math.random().toString(36).substring(2, 7)}`;

  // Insert user as immediately approved
  await db.insert(users).values({
    id: userId,
    name,
    mobile,
    email,
    role,
    account_status: "approved",
    created_at: now,
    updated_at: now,
  });

  // Role-specific profile
  if (role === "agent") {
    let companyId: string | null = null;
    if (companyCode) {
      const comp = await db.select().from(agentCompanies).where(eq(agentCompanies.code, companyCode)).get();
      if (comp) companyId = comp.id;
    }

    await db.insert(agentProfiles).values({
      id: `prof_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: userId,
      company_id: companyId,
      company_name: companyName || companyCode?.toUpperCase() || "Independent",
      created_at: now,
      updated_at: now,
    });
  } else if (role === "developer") {
    await db.insert(developerProfiles).values({
      id: `prof_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: userId,
      company_name: companyName || name,
      contact_person: name,
      created_at: now,
      updated_at: now,
    });
  }

  // Generate PBKDF2 PIN
  const newPin = generatePin();
  const pinHash = await hashPin(newPin);
  const expiryHours = Number(await getSetting("pin_expiry_hours", "48")) || 48;
  const pinExpiresAt = now + expiryHours * 60 * 60 * 1000;

  await db.insert(pinCredentials).values({
    id: `pin_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: userId,
    pin_hash: pinHash,
    pin_expires_at: pinExpiresAt,
    failed_attempts: 0,
    locked_until: null,
    created_at: now,
    updated_at: now,
  });

  // Audit log (never logging plain PIN)
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "USER_CREATED_BY_ADMIN",
    record_type: "user",
    record_id: userId,
    updated_value: JSON.stringify({ name, mobile, role, company_code: companyCode }),
    created_at: now,
  });

  const gatewayConfigured = await isSmsGatewayConfigured();
  if (gatewayConfigured) {
    // Queue SMS with PIN
    await queueSms(
      userId,
      "welcome_pin",
      `PropertyDesk-এ আপনার অ্যাকাউন্ট অনুমোদিত হয়েছে। আপনার লগইন পাসওয়ার্ড: ${newPin}। এটি ${expiryHours} ঘণ্টা কার্যকর থাকবে।`
    );
  }

  revalidatePath("/admin/users");
  revalidatePath("/admin/agents");
}

/**
 * Direct Admin Edit User Action
 */
export async function adminEditUserAction(userId: string, formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const user = await db
    .select()
    .from(users)
    .where(and(eq(users.id, userId), isNull(users.deleted_at)))
    .get();

  if (!user) throw new Error("ব্যবহারকারী পাওয়া যায়নি");

  const name = String(formData.get("name") || user.name).trim();
  const email = formData.has("email") ? String(formData.get("email")).trim() : user.email;
  const role = formData.has("role") ? (String(formData.get("role")).trim() as any) : user.role;
  const companyName = formData.get("company_name") ? String(formData.get("company_name")).trim() : null;
  const companyCode = formData.get("company_code") ? String(formData.get("company_code")).toLowerCase().trim() : null;

  await db
    .update(users)
    .set({
      name,
      email: email || null,
      role,
      updated_at: now,
    })
    .where(eq(users.id, userId));

  if (role === "agent" && (companyCode || companyName)) {
    const existingAgent = await db.select().from(agentProfiles).where(eq(agentProfiles.user_id, userId)).get();
    let companyId: string | null = null;
    if (companyCode) {
      const comp = await db.select().from(agentCompanies).where(eq(agentCompanies.code, companyCode)).get();
      if (comp) companyId = comp.id;
    }
    if (existingAgent) {
      await db
        .update(agentProfiles)
        .set({
          company_id: companyId || existingAgent.company_id,
          company_name: companyName || existingAgent.company_name,
          updated_at: now,
        })
        .where(eq(agentProfiles.id, existingAgent.id));
    }
  }

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "USER_EDITED_BY_ADMIN",
    record_type: "user",
    record_id: userId,
    updated_value: JSON.stringify({ name, email, role }),
    created_at: now,
  });

  revalidatePath(`/admin/users/${userId}`);
  revalidatePath("/admin/users");
}
