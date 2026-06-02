"use server";

import { revalidatePath } from "next/cache";
import { eq, and, isNull, desc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { offers, properties, users, auditLogs } from "@/db/schema";
import { requireRole } from "@/lib/auth";
import { queueSms } from "@/lib/sms";
import { z } from "zod";

const offerSchema = z.object({
  property_id: z.string().min(1, "প্রপার্টি আবশ্যক"),
  buyer_id: z.string().min(1, "ক্রেতা আবশ্যক"),
  proposed_price: z.coerce.number().positive("প্রস্তাবিত মূল্য আবশ্যক"),
  counter_offer: z.coerce.number().positive().optional(),
  notes: z.string().optional(),
  offer_date: z.string().min(1, "তারিখ আবশ্যক"),
});

/**
 * Admin records an initial or subsequent offer (Strictly Append-Only)
 */
export async function recordOfferAction(formData: FormData): Promise<void> {
  const admin = await requireRole(["admin", "agent"]);
  const db = await getDb();
  const now = Date.now();

  const raw = {
    property_id: String(formData.get("property_id") || ""),
    buyer_id: String(formData.get("buyer_id") || ""),
    proposed_price: formData.get("proposed_price"),
    counter_offer: formData.get("counter_offer") || undefined,
    notes: formData.get("notes") ? String(formData.get("notes")) : undefined,
    offer_date: formData.get("offer_date") ? String(formData.get("offer_date")) : new Date().toISOString().split("T")[0],
  };

  const parsed = offerSchema.parse(raw);

  const prop = await db
    .select({
      id: properties.id,
      display_id: properties.display_id,
      owner_user_id: properties.owner_user_id,
      submitted_by_user_id: properties.submitted_by_user_id,
    })
    .from(properties)
    .where(eq(properties.id, parsed.property_id))
    .get();

  if (!prop) {
    throw new Error("প্রপার্টি রেকর্ড পাওয়া যায়নি");
  }

  // IDOR prevention: Agent can only record offers on properties they submitted or manage
  if (admin.role !== "admin" && prop.submitted_by_user_id !== admin.id && prop.owner_user_id !== admin.id) {
    throw new Error("অননুমোদিত অ্যাক্সেস: এই প্রপার্টিতে অফার যুক্ত করার অনুমতি নেই");
  }

  const offerId = `off_${now}_${Math.random().toString(36).substring(2, 7)}`;

  await db.insert(offers).values({
    id: offerId,
    property_id: prop.id,
    buyer_id: parsed.buyer_id,
    proposed_price: parsed.proposed_price,
    counter_offer: parsed.counter_offer || null,
    notes: parsed.notes || null,
    status: parsed.counter_offer ? "countered" : "submitted",
    offer_date: parsed.offer_date,
    created_at: now,
    updated_at: now,
  });

  // Audit Log
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: parsed.counter_offer ? "OFFER_COUNTERED" : "OFFER_SUBMITTED",
    record_type: "offer",
    record_id: offerId,
    updated_value: JSON.stringify({
      property: prop.display_id,
      buyer_id: parsed.buyer_id,
      proposed_price: parsed.proposed_price,
      counter_offer: parsed.counter_offer,
    }),
    created_at: now,
  });

  // SMS (price is not broadcast publicly, but buyer/admin gets notified)
  await queueSms(
    parsed.buyer_id,
    parsed.counter_offer ? "offer_countered" : "offer_submitted",
    `প্রপার্টি ${prop.display_id}-এ অফার/নেগোসিয়েশন আপডেট হয়েছে। বিস্তারিত দেখতে লগইন করুন।`
  );

  revalidatePath("/admin/offers");
}

/**
 * Admin marks an offer accepted by appending an accepted offer row
 */
export async function acceptOfferAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const propertyId = String(formData.get("property_id") || "");
  const buyerId = String(formData.get("buyer_id") || "");
  const finalPrice = Number(formData.get("final_price") || 0);
  const notes = String(formData.get("notes") || "উভয় পক্ষের সম্মতিতে অফার গৃহীত");

  const prop = await db
    .select({ id: properties.id, display_id: properties.display_id })
    .from(properties)
    .where(eq(properties.id, propertyId))
    .get();

  if (!prop) {
    throw new Error("প্রপার্টি রেকর্ড পাওয়া যায়নি");
  }

  const offerId = `off_${now}_${Math.random().toString(36).substring(2, 7)}`;

  // Append new row with status 'accepted'
  await db.insert(offers).values({
    id: offerId,
    property_id: prop.id,
    buyer_id: buyerId,
    proposed_price: finalPrice,
    notes,
    status: "accepted",
    offer_date: new Date().toISOString().split("T")[0],
    created_at: now,
    updated_at: now,
  });

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "OFFER_ACCEPTED",
    record_type: "offer",
    record_id: offerId,
    updated_value: JSON.stringify({
      property: prop.display_id,
      buyer_id: buyerId,
      accepted_price: finalPrice,
    }),
    created_at: now,
  });

  await queueSms(
    buyerId,
    "offer_accepted",
    `অভিনন্দন! প্রপার্টি ${prop.display_id}-এ আপনার প্রস্তাবিত অফার সম্মত হয়েছে। চুক্তি প্রক্রিয়া শুরুর জন্য ড্যাশবোর্ড দেখুন।`
  );

  revalidatePath("/admin/offers");
  revalidatePath("/admin/deals");
}

