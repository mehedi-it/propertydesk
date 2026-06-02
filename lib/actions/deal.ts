"use server";

import { revalidatePath } from "next/cache";
import { eq, and, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { deals, dealStatusHistory, properties, users, auditLogs } from "@/db/schema";
import { requireRole } from "@/lib/auth";
import { queueSms } from "@/lib/sms";
import { z } from "zod";

export type DealStatus =
  | "pending"
  | "negotiation"
  | "booking_pending"
  | "closed_won"
  | "closed_lost"
  | "cancelled";

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  pending: ["negotiation", "booking_pending", "cancelled"],
  negotiation: ["booking_pending", "closed_lost", "cancelled"],
  booking_pending: ["closed_won", "closed_lost", "cancelled"],
  closed_lost: ["negotiation", "pending"],
  cancelled: ["pending", "negotiation"],
  closed_won: ["cancelled"], // Admin reversal if deal collapses
};

/**
 * Creates a deal from an accepted offer or direct initiation
 */
export async function createDealAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const propertyId = String(formData.get("property_id") || "");
  const buyerId = String(formData.get("buyer_id") || "");
  const finalPrice = formData.get("final_price") ? Number(formData.get("final_price")) : null;
  const closingDate = formData.get("closing_date") ? String(formData.get("closing_date")) : null;
  const notes = formData.get("notes") ? String(formData.get("notes")) : null;
  const initialStatus = (formData.get("status") ? String(formData.get("status")) : "pending") as DealStatus;

  const prop = await db
    .select({ id: properties.id, display_id: properties.display_id })
    .from(properties)
    .where(eq(properties.id, propertyId))
    .get();

  if (!prop) {
    throw new Error("প্রপার্টি রেকর্ড পাওয়া যায়নি");
  }

  const dealId = `deal_${now}_${Math.random().toString(36).substring(2, 7)}`;

  await db.insert(deals).values({
    id: dealId,
    property_id: prop.id,
    buyer_id: buyerId,
    status: initialStatus,
    final_price: finalPrice,
    closing_date: closingDate,
    notes,
    created_at: now,
    updated_at: now,
  });

  await db.insert(dealStatusHistory).values({
    id: `dsh_${now}_${Math.random().toString(36).substring(2, 7)}`,
    deal_id: dealId,
    old_status: "none",
    new_status: initialStatus,
    changed_by_user_id: admin.id,
    notes: notes || "প্রাতিষ্ঠানিক ডিল রেকর্ড তৈরি করা হয়েছে",
    created_at: now,
    updated_at: now,
  });

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "DEAL_CREATED",
    record_type: "deal",
    record_id: dealId,
    updated_value: JSON.stringify({
      property: prop.display_id,
      buyer_id: buyerId,
      status: initialStatus,
      final_price: finalPrice,
    }),
    created_at: now,
  });

  await queueSms(
    buyerId,
    "deal_created",
    `প্রপার্টি ${prop.display_id}-এর জন্য আনুষ্ঠানিক চুক্তি প্রক্রিয়া (Deal) চালু হয়েছে। বিস্তারিত ড্যাশবোর্ডে দেখুন।`
  );

  revalidatePath("/admin/deals");
}

/**
 * Validates allowed transitions from SRS and writes deal_status_history and audit_logs.
 * Closed Won sets property status to 'sold'.
 */
export async function updateDealStatusAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const dealId = String(formData.get("deal_id") || "");
  const targetStatus = String(formData.get("status") || "").toLowerCase().trim();
  const notes = formData.get("notes") ? String(formData.get("notes")) : undefined;
  const closingDate = formData.get("closing_date") ? String(formData.get("closing_date")) : undefined;
  const finalPrice = formData.get("final_price") ? Number(formData.get("final_price")) : undefined;

  const currentDeal = await db
    .select({
      deal: deals,
      property: properties,
    })
    .from(deals)
    .innerJoin(properties, eq(deals.property_id, properties.id))
    .where(and(eq(deals.id, dealId), isNull(deals.deleted_at)))
    .get();

  if (!currentDeal) {
    throw new Error("ডিল রেকর্ড পাওয়া যায়নি");
  }

  const oldStatus = currentDeal.deal.status;

  // Validate allowed transition
  const validNext = ALLOWED_TRANSITIONS[oldStatus] || [];
  if (targetStatus !== oldStatus && !validNext.includes(targetStatus)) {
    throw new Error(
      `অননুমোদিত স্ট্যাটাস পরিবর্তন: '${oldStatus}' থেকে '${targetStatus}' গ্রহণযোগ্য নয়। অনুমোদিত: ${validNext.join(", ")}`
    );
  }

  const updates: Record<string, any> = {
    status: targetStatus,
    updated_at: now,
  };
  if (notes !== undefined) updates.notes = notes;
  if (closingDate !== undefined) updates.closing_date = closingDate;
  if (finalPrice !== undefined && !isNaN(finalPrice)) updates.final_price = finalPrice;

  await db.update(deals).set(updates).where(eq(deals.id, dealId));

  // Closed Won sets property to Sold
  if (targetStatus === "closed_won") {
    await db
      .update(properties)
      .set({
        status: "sold",
        updated_at: now,
      })
      .where(eq(properties.id, currentDeal.property.id));
  }

  // If cancelling a closed deal, allow reverting property to active if admin wants
  if (oldStatus === "closed_won" && targetStatus === "cancelled") {
    await db
      .update(properties)
      .set({
        status: "active",
        updated_at: now,
      })
      .where(eq(properties.id, currentDeal.property.id));
  }

  // Record Deal Status History
  await db.insert(dealStatusHistory).values({
    id: `dsh_${now}_${Math.random().toString(36).substring(2, 7)}`,
    deal_id: dealId,
    old_status: oldStatus,
    new_status: targetStatus,
    changed_by_user_id: admin.id,
    notes: notes || `ডিল স্ট্যাটাস হালনাগাদ: ${oldStatus} -> ${targetStatus}`,
    created_at: now,
    updated_at: now,
  });

  // Audit Log
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: `DEAL_${targetStatus.toUpperCase()}`,
    record_type: "deal",
    record_id: dealId,
    reason: notes,
    updated_value: JSON.stringify({
      old_status: oldStatus,
      new_status: targetStatus,
      property: currentDeal.property.display_id,
      final_price: updates.final_price ?? currentDeal.deal.final_price,
    }),
    created_at: now,
  });

  // Queue SMS to buyer (no prices or internal notes in SMS per SRS)
  await queueSms(
    currentDeal.deal.buyer_id,
    "deal_status_updated",
    `প্রপার্টি ${currentDeal.property.display_id}-এর লেনদেন স্ট্যাটাস পরিবর্তন হয়েছে: ${targetStatus}। বিস্তারিত জানতে লগইন করুন।`
  );

  revalidatePath(`/admin/deals/${dealId}`);
  revalidatePath("/admin/deals");
}

/**
 * Admin can reactivate a sold or closed property
 */
export async function reactivatePropertyAction(propertyId: string): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const prop = await db
    .select()
    .from(properties)
    .where(eq(properties.id, propertyId))
    .get();

  if (!prop) {
    throw new Error("প্রপার্টি পাওয়া যায়নি");
  }

  await db
    .update(properties)
    .set({
      status: "active",
      updated_at: now,
    })
    .where(eq(properties.id, propertyId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "PROPERTY_REACTIVATED",
    record_type: "property",
    record_id: propertyId,
    updated_value: JSON.stringify({
      display_id: prop.display_id,
      previous_status: prop.status,
      new_status: "active",
    }),
    created_at: now,
  });

  revalidatePath(`/admin/deals`);
  revalidatePath(`/admin/properties`);
}

