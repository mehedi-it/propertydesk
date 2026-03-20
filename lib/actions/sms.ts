"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { smsLogs, auditLogs } from "@/db/schema";
import { requireRole } from "@/lib/auth";
import { sendSms } from "@/lib/sms";
import { updateSetting } from "@/lib/settings";
import { normalizeBdMobile } from "@/lib/validators/phone";

/**
 * Admin manually retries a failed or queued SMS
 */
export async function adminRetrySmsAction(smsId: string): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const sms = await db.select().from(smsLogs).where(eq(smsLogs.id, smsId)).get();
  if (!sms) {
    throw new Error("এসএমএস রেকর্ড পাওয়া যায়নি");
  }

  const result = await sendSms(sms.recipient, sms.message_masked);
  const newAttempts = (sms.retry_count || 0) + 1;

  if (result.success) {
    await db
      .update(smsLogs)
      .set({
        status: "sent",
        retry_count: newAttempts,
        sent_at: now,
        failure_reason: null,
        updated_at: now,
      })
      .where(eq(smsLogs.id, smsId));
  } else {
    await db
      .update(smsLogs)
      .set({
        status: "failed",
        retry_count: newAttempts,
        failure_reason: result.error || "Manual retry failed",
        updated_at: now,
      })
      .where(eq(smsLogs.id, smsId));
  }

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "SMS_MANUAL_RETRY",
    record_type: "sms",
    record_id: smsId,
    updated_value: JSON.stringify({ recipient: sms.recipient, success: result.success }),
    created_at: now,
  });

  revalidatePath("/admin/sms/logs");
}

/**
 * Admin updates SMS configuration & event toggles
 */
export async function adminUpdateSmsSettingsAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");

  const senderName = String(formData.get("sender_name") || "PropertyDesk");
  const rawAdminMobile = String(formData.get("admin_alert_mobile") || "");
  const adminAlertMobile = normalizeBdMobile(rawAdminMobile) || rawAdminMobile;

  await updateSetting("sms_sender_name", senderName, admin.id, "sms");
  if (adminAlertMobile) {
    await updateSetting("admin_alert_mobile", adminAlertMobile, admin.id, "sms");
  }

  // Event toggles
  const events = [
    "account_approved",
    "login_pin",
    "property_submitted",
    "property_approved",
    "visit_requested",
    "visit_confirmed",
    "deal_status_updated",
  ];

  for (const evt of events) {
    const isEnabled = formData.has(`evt_${evt}`) ? "true" : "false";
    await updateSetting(`sms_evt_${evt}`, isEnabled, admin.id, "sms");
  }

  revalidatePath("/admin/sms/settings");
}

