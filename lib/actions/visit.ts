"use server";

import { revalidatePath } from "next/cache";
import { eq, and, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { visits, visitStatusHistory, properties, users, auditLogs } from "@/db/schema";
import { getSession, requireRole } from "@/lib/auth";
import { queueSms } from "@/lib/sms";
import { z } from "zod";

const requestVisitSchema = z.object({
  property_id: z.string().min(1, "প্রপার্টি নির্বাচন আবশ্যক"),
  preferred_date: z.string().min(1, "তারিখ আবশ্যক"),
  preferred_time: z.string().min(1, "সময় আবশ্যক"),
  notes: z.string().optional(),
  requirement_id: z.string().optional(),
});

/**
 * Buyer or Agent requests a site visit
 */
export async function requestVisitAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) {
    throw new Error("লগইন আবশ্যক");
  }

  if (session.user.account_status !== "approved") {
    throw new Error("অনুমোদিত অ্যাকাউন্ট আবশ্যক");
  }

  const raw = {
    property_id: String(formData.get("property_id") || ""),
    preferred_date: String(formData.get("preferred_date") || ""),
    preferred_time: String(formData.get("preferred_time") || ""),
    notes: formData.get("notes") ? String(formData.get("notes")) : undefined,
    requirement_id: formData.get("requirement_id") ? String(formData.get("requirement_id")) : undefined,
  };

  const parsed = requestVisitSchema.parse(raw);
  const db = await getDb();
  const now = Date.now();

  // Find property by ID or display_id
  const prop = await db
    .select({ id: properties.id, display_id: properties.display_id, area: properties.area })
    .from(properties)
    .where(eq(properties.id, parsed.property_id))
    .get();

  if (!prop) {
    throw new Error("প্রপার্টি পাওয়া যায়নি");
  }

  const visitId = `vst_${now}_${Math.random().toString(36).substring(2, 7)}`;

  await db.insert(visits).values({
    id: visitId,
    property_id: prop.id,
    buyer_id: session.user.id,
    requirement_id: parsed.requirement_id || null,
    preferred_date: parsed.preferred_date,
    preferred_time: parsed.preferred_time,
    status: "requested",
    notes: parsed.notes || null,
    created_at: now,
    updated_at: now,
  });

  // Visit Status History
  await db.insert(visitStatusHistory).values({
    id: `vsh_${now}_${Math.random().toString(36).substring(2, 7)}`,
    visit_id: visitId,
    old_status: "none",
    new_status: "requested",
    changed_by_user_id: session.user.id,
    note: parsed.notes || "সাইট পরিদর্শনের আবেদন দাখিল",
    created_at: now,
    updated_at: now,
  });

  // Audit Log
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: session.user.id,
    action: "VISIT_REQUESTED",
    record_type: "visit",
    record_id: visitId,
    updated_value: JSON.stringify({
      property_display_id: prop.display_id,
      preferred_date: parsed.preferred_date,
      preferred_time: parsed.preferred_time,
    }),
    created_at: now,
  });

  // SMS to Admin (no Visit ID in message per SRS)
  await queueSms(
    "usr_admin_master",
    "visit_requested",
    `নতুন সাইট পরিদর্শনের আবেদন: প্রপার্টি ${prop.display_id} (${prop.area})। প্রস্তাবিত সময়: ${parsed.preferred_date}, ${parsed.preferred_time}।`
  );

  revalidatePath("/buyer/visits");
  revalidatePath("/agent/visits");
  revalidatePath("/admin/visits");
}

/**
 * Admin updates visit status (confirm, reschedule, complete, cancel, assign representative)
 */
export async function adminUpdateVisitAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const visitId = String(formData.get("visit_id") || "");
  const intent = String(formData.get("intent") || ""); // confirm, reschedule, complete, cancel, assign
  const assignedUserId = formData.get("assigned_user_id") ? String(formData.get("assigned_user_id")) : undefined;
  const newDate = formData.get("preferred_date") ? String(formData.get("preferred_date")) : undefined;
  const newTime = formData.get("preferred_time") ? String(formData.get("preferred_time")) : undefined;
  const feedback = formData.get("feedback") ? String(formData.get("feedback")) : undefined;
  const cancelReason = formData.get("cancel_reason") ? String(formData.get("cancel_reason")) : undefined;
  const note = formData.get("note") ? String(formData.get("note")) : undefined;

  const currentVisit = await db
    .select({
      visit: visits,
      property_display_id: properties.display_id,
      buyer_mobile: users.mobile,
    })
    .from(visits)
    .innerJoin(properties, eq(visits.property_id, properties.id))
    .innerJoin(users, eq(visits.buyer_id, users.id))
    .where(and(eq(visits.id, visitId), isNull(visits.deleted_at)))
    .get();

  if (!currentVisit) {
    throw new Error("ভিজিট রেকর্ড পাওয়া যায়নি");
  }

  const oldStatus = currentVisit.visit.status;
  let newStatus = oldStatus;
  const updates: Record<string, any> = { updated_at: now };

  if (intent === "confirm") {
    newStatus = "confirmed";
    updates.status = "confirmed";
    if (assignedUserId) updates.assigned_user_id = assignedUserId;
  } else if (intent === "reschedule") {
    newStatus = "rescheduled";
    updates.status = "rescheduled";
    if (newDate) updates.preferred_date = newDate;
    if (newTime) updates.preferred_time = newTime;
  } else if (intent === "complete") {
    newStatus = "completed";
    updates.status = "completed";
    if (feedback) updates.feedback = feedback;
  } else if (intent === "cancel") {
    newStatus = "cancelled";
    updates.status = "cancelled";
    updates.cancel_reason = cancelReason || "প্রশাসনিক বা ক্লায়েন্ট অনুরোধে বাতিল";
  } else if (intent === "no_show") {
    newStatus = "no_show";
    updates.status = "no_show";
    if (feedback) updates.feedback = feedback;
  } else if (intent === "assign") {
    if (assignedUserId) updates.assigned_user_id = assignedUserId;
  }

  await db.update(visits).set(updates).where(eq(visits.id, visitId));

  // Write visit status history if status changed
  if (newStatus !== oldStatus) {
    await db.insert(visitStatusHistory).values({
      id: `vsh_${now}_${Math.random().toString(36).substring(2, 7)}`,
      visit_id: visitId,
      old_status: oldStatus,
      new_status: newStatus,
      changed_by_user_id: admin.id,
      note: note || cancelReason || feedback || `স্ট্যাটাস পরিবর্তন: ${newStatus}`,
      created_at: now,
      updated_at: now,
    });
  }

  // Audit Log
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: `VISIT_${newStatus.toUpperCase()}`,
    record_type: "visit",
    record_id: visitId,
    reason: cancelReason || undefined,
    updated_value: JSON.stringify({
      old_status: oldStatus,
      new_status: newStatus,
      property: currentVisit.property_display_id,
      assigned_to: assignedUserId || currentVisit.visit.assigned_user_id,
    }),
    created_at: now,
  });

  // SMS Notifications (No Visit ID in SMS per SRS)
  const propId = currentVisit.property_display_id;
  const buyerId = currentVisit.visit.buyer_id;

  if (newStatus === "confirmed") {
    await queueSms(
      buyerId,
      "visit_confirmed",
      `প্রপার্টি ${propId}-এর সাইট পরিদর্শন নিশ্চিত হয়েছে। তারিখ: ${currentVisit.visit.preferred_date}, সময়: ${currentVisit.visit.preferred_time}।`
    );
    if (updates.assigned_user_id) {
      await queueSms(
        updates.assigned_user_id,
        "visit_confirmed",
        `আপনাকে প্রপার্টি ${propId}-এর সাইট পরিদর্শনে প্রতিনিধি হিসেবে নিযুক্ত করা হয়েছে। সময়: ${currentVisit.visit.preferred_date}, ${currentVisit.visit.preferred_time}।`
      );
    }
  } else if (newStatus === "rescheduled") {
    await queueSms(
      buyerId,
      "visit_rescheduled",
      `প্রপার্টি ${propId}-এর সাইট পরিদর্শন পুনঃনির্ধারিত হয়েছে। নতুন তারিখ: ${newDate || currentVisit.visit.preferred_date}, সময়: ${newTime || currentVisit.visit.preferred_time}।`
    );
  } else if (newStatus === "cancelled") {
    await queueSms(
      buyerId,
      "visit_cancelled",
      `প্রপার্টি ${propId}-এর সাইট পরিদর্শন বাতিল করা হয়েছে। কারণ: ${cancelReason || "অনিবার্য কারণ"}`
    );
  }

  revalidatePath("/admin/visits");
  revalidatePath("/buyer/visits");
  revalidatePath("/agent/visits");
}

