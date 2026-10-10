import { eq, and, isNull } from "drizzle-orm";
import { users, pinCredentials, agentProfiles, auditLogs } from "@/db/schema";
import { generatePin, hashPin } from "@/lib/crypto";
import { queueSms } from "@/lib/sms";
import { getSetting } from "@/lib/settings";
import { normalizeBdMobile } from "@/lib/validators/phone";

export type OwnerAssignmentResult = {
  ownerUserId: string;
  ownerRole: string;
  ownerName: string;
  sourceCompany: string | null;
};

/**
 * Resolves an existing user (auto-approving if pending) OR creates a new approved
 * Seller/Agent account inline with PBKDF2 PIN credentials, welcome SMS, and audit log.
 */
export async function resolveOrCreatePropertyOwner(params: {
  db: any;
  admin: { id: string; name: string };
  formData: FormData;
}): Promise<OwnerAssignmentResult> {
  const { db, admin, formData } = params;
  const now = Date.now();

  const ownerMode = String(formData.get("owner_mode") || "existing").trim();
  const newOwnerMobileRaw = String(formData.get("new_owner_mobile") || "").trim();
  const newOwnerName = String(formData.get("new_owner_name") || "").trim();
  const newOwnerRoleRaw = String(formData.get("new_owner_role") || "seller").toLowerCase().trim();
  const newOwnerRole = newOwnerRoleRaw === "agent" ? "agent" : "seller";
  const newOwnerCompany = String(formData.get("new_owner_company") || "").trim() || null;

  // Mode B: Create New Account Inline
  if (ownerMode === "create_new" || (ownerMode !== "existing" && newOwnerMobileRaw)) {
    const mobile = normalizeBdMobile(newOwnerMobileRaw);
    if (!mobile) {
      throw new Error("সঠিক বাংলাদেশী মোবাইল নম্বর দিন (01[3-9]xxxxxxxx)। / Enter a valid BD mobile number.");
    }
    if (!newOwnerName) {
      throw new Error("মালিক বা তথ্য প্রদানকারীর নাম আবশ্যক। / Owner / Informant full name is required.");
    }

    // Reuse existing user by normalized mobile if already present
    const existing = await db
      .select({ id: users.id, name: users.name, role: users.role, account_status: users.account_status })
      .from(users)
      .where(and(eq(users.mobile, mobile), isNull(users.deleted_at)))
      .get();

    if (existing) {
      if (existing.account_status !== "approved") {
        await db
          .update(users)
          .set({ account_status: "approved", updated_at: now })
          .where(eq(users.id, existing.id));

        await db.insert(auditLogs).values({
          id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
          user_id: admin.id,
          action: "USER_AUTO_APPROVED_ON_ASSIGNMENT",
          record_type: "user",
          record_id: existing.id,
          updated_value: JSON.stringify({
            mobile,
            prev_status: existing.account_status,
            new_status: "approved",
          }),
          created_at: now,
        });
      }

      return {
        ownerUserId: existing.id,
        ownerRole: existing.role,
        ownerName: existing.name,
        sourceCompany: newOwnerCompany,
      };
    }

    // Create new approved user
    const userId = `usr_${now}_${Math.random().toString(36).substring(2, 7)}`;
    await db.insert(users).values({
      id: userId,
      name: newOwnerName,
      mobile,
      role: newOwnerRole,
      account_status: "approved",
      is_demo: 0,
      created_at: now,
      updated_at: now,
    });

    if (newOwnerRole === "agent") {
      await db.insert(agentProfiles).values({
        id: `prof_${now}_${Math.random().toString(36).substring(2, 7)}`,
        user_id: userId,
        company_name: newOwnerCompany || "Other",
        created_at: now,
        updated_at: now,
      });
    }

    // Generate & hash 6-char PIN via lib/crypto.ts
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

    await db.insert(auditLogs).values({
      id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "USER_CREATED_INLINE_BY_ADMIN",
      record_type: "user",
      record_id: userId,
      updated_value: JSON.stringify({ name: newOwnerName, mobile, role: newOwnerRole, company: newOwnerCompany }),
      created_at: now,
    });

    await queueSms(
      userId,
      "welcome_pin",
      `PropertyDesk-এ আপনার অ্যাকাউন্ট অনুমোদিত হয়েছে। আপনার লগইন পিন: ${newPin}। এটি ${expiryHours} ঘণ্টা কার্যকর থাকবে।`
    );

    return {
      ownerUserId: userId,
      ownerRole: newOwnerRole,
      ownerName: newOwnerName,
      sourceCompany: newOwnerCompany,
    };
  }

  // Mode A: Existing Account Selection
  const selectedId = String(formData.get("owner_user_id") || "").trim() || admin.id;
  if (selectedId === admin.id) {
    return {
      ownerUserId: admin.id,
      ownerRole: "admin",
      ownerName: admin.name,
      sourceCompany: null,
    };
  }

  const existingUser = await db
    .select({
      id: users.id,
      name: users.name,
      role: users.role,
      mobile: users.mobile,
      account_status: users.account_status,
    })
    .from(users)
    .where(and(eq(users.id, selectedId), isNull(users.deleted_at)))
    .get();

  if (!existingUser) {
    return {
      ownerUserId: admin.id,
      ownerRole: "admin",
      ownerName: admin.name,
      sourceCompany: null,
    };
  }

  // Auto-approve pending user if Admin assigns a property to them
  if (existingUser.account_status !== "approved") {
    await db
      .update(users)
      .set({ account_status: "approved", updated_at: now })
      .where(eq(users.id, existingUser.id));

    await db.insert(auditLogs).values({
      id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "USER_AUTO_APPROVED_ON_ASSIGNMENT",
      record_type: "user",
      record_id: existingUser.id,
      updated_value: JSON.stringify({
        mobile: existingUser.mobile,
        prev_status: existingUser.account_status,
        new_status: "approved",
      }),
      created_at: now,
    });

    await queueSms(
      existingUser.id,
      "account_approved",
      "আপনার PropertyDesk অ্যাকাউন্ট অনুমোদিত হয়েছে এবং প্রপার্টি তালিকায় যুক্ত করা হয়েছে।"
    );
  }

  return {
    ownerUserId: existingUser.id,
    ownerRole: existingUser.role,
    ownerName: existingUser.name,
    sourceCompany: null,
  };
}

