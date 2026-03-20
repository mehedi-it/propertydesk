"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, and, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import {
  matches,
  properties,
  buyerRequirements,
  developerRequirements,
  settings,
  wishlist,
  viewHistory,
  auditLogs,
  users,
} from "@/db/schema";
import { getSession, requireRole } from "@/lib/auth";
import { queueSms } from "@/lib/sms";
import { processMatchJobs } from "@/lib/matching";

/**
 * Admin action: Run matching now (processes pending match_jobs in batches of 20)
 */
export async function runMatchingNowAction(): Promise<{
  success: boolean;
  message: string;
  processed: number;
}> {
  await requireRole(["admin"]);
  const db = await getDb();
  const res = await processMatchJobs(20, db);

  revalidatePath("/admin/matching");
  return {
    success: true,
    message: `ম্যাচিং প্রক্রিয়া সম্পন্ন: ${res.processed} টি আইটেম যাচাইকৃত`,
    processed: res.processed,
  };
}

/**
 * Admin action: Approve a match
 * Sends SMS to the buyer or developer informing them of the approved match
 */
export async function adminApproveMatchAction(formData: FormData): Promise<void> {
  const admin = await requireRole(["admin"]);
  const matchId = String(formData.get("match_id"));
  const reviewNote = formData.get("review_note")
    ? String(formData.get("review_note"))
    : "অ্যাডমিন পর্যালোচনায় অনুমোদিত";

  const db = await getDb();
  const now = Date.now();

  const match = await db
    .select()
    .from(matches)
    .where(eq(matches.id, matchId))
    .get();

  if (!match) throw new Error("ম্যাচ রেকর্ড পাওয়া যায়নি");

  await db
    .update(matches)
    .set({
      status: "approved",
      review_note: reviewNote,
      updated_at: now,
    })
    .where(eq(matches.id, matchId));

  await db.insert(auditLogs).values({
    id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "match_approved",
    record_type: "matches",
    record_id: matchId,
    updated_value: JSON.stringify({ status: "approved", review_note: reviewNote }),
    created_at: now,
    updated_at: now,
  });

  // Fetch requirement to send SMS to the right party
  if (match.kind === "buyer_property") {
    const bReq = await db
      .select({ buyer_id: buyerRequirements.buyer_id, display_id: buyerRequirements.display_id })
      .from(buyerRequirements)
      .where(eq(buyerRequirements.id, match.requirement_id))
      .get();

    if (bReq) {
      await queueSms(
        bReq.buyer_id,
        "match_approved",
        `আপনার চাহিদা ${bReq.display_id}-এর বিপরীতে একটি নতুন যাচাইকৃত প্রপার্টি ম্যাচ অনুমোদিত হয়েছে। PropertyDesk-এ লগইন করে বিস্তারিত দেখুন।`
      );
    }
  } else {
    const dReq = await db
      .select({ developer_id: developerRequirements.developer_id, display_id: developerRequirements.display_id })
      .from(developerRequirements)
      .where(eq(developerRequirements.id, match.requirement_id))
      .get();

    if (dReq) {
      await queueSms(
        dReq.developer_id,
        "match_approved",
        `আপনার জমি চাহিদা ${dReq.display_id}-এর বিপরীতে একটি নতুন যাচাইকৃত জমি ম্যাচ অনুমোদিত হয়েছে। PropertyDesk-এ লগইন করে পর্যালোচনা করুন।`
      );
    }
  }

  redirect("/admin/matching/review");
}

/**
 * Admin action: Reject or dismiss a match
 */
export async function adminRejectMatchAction(formData: FormData): Promise<void> {
  const admin = await requireRole(["admin"]);
  const matchId = String(formData.get("match_id"));
  const reason = String(formData.get("reason") || "অনুপযুক্ত বা অমিল");

  const db = await getDb();
  const now = Date.now();

  await db
    .update(matches)
    .set({
      status: "dismissed",
      review_note: reason,
      updated_at: now,
    })
    .where(eq(matches.id, matchId));

  await db.insert(auditLogs).values({
    id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "match_dismissed",
    record_type: "matches",
    record_id: matchId,
    reason,
    updated_value: JSON.stringify({ status: "dismissed" }),
    created_at: now,
    updated_at: now,
  });

  redirect("/admin/matching/review");
}

/**
 * Admin manual match creation
 */
export async function adminManualMatchAction(formData: FormData): Promise<void> {
  const admin = await requireRole(["admin"]);
  const requirementId = String(formData.get("requirement_id")).trim();
  const propertyId = String(formData.get("property_id")).trim();
  const note = String(formData.get("note") || "অ্যাডমিন ম্যানুয়াল সংযুক্তি");

  const db = await getDb();
  const now = Date.now();

  // Determine if buyer requirement or developer requirement
  const bReq = await db
    .select()
    .from(buyerRequirements)
    .where(eq(buyerRequirements.id, requirementId))
    .get();

  let kind: "buyer_property" | "developer_land" = "buyer_property";
  let targetUserId = "";

  if (bReq) {
    kind = "buyer_property";
    targetUserId = bReq.buyer_id;
  } else {
    const dReq = await db
      .select()
      .from(developerRequirements)
      .where(eq(developerRequirements.id, requirementId))
      .get();
    if (dReq) {
      kind = "developer_land";
      targetUserId = dReq.developer_id;
    } else {
      throw new Error("চাহিদা আইডি পাওয়া যায়নি");
    }
  }

  // Check property exists
  const prop = await db
    .select()
    .from(properties)
    .where(eq(properties.id, propertyId))
    .get();

  if (!prop) {
    throw new Error("প্রপার্টি রেকর্ড পাওয়া যায়নি");
  }

  // Upsert match
  const matchId = `mtch_man_${now}_${Math.random().toString(36).substring(2, 7)}`;
  const existing = await db
    .select({ id: matches.id })
    .from(matches)
    .where(
      and(
        eq(matches.kind, kind),
        eq(matches.requirement_id, requirementId),
        eq(matches.property_id, propertyId)
      )
    )
    .get();

  if (existing) {
    await db
      .update(matches)
      .set({
        type: "exact",
        score: 100,
        status: "approved",
        review_note: note,
        matched_json: JSON.stringify(["অ্যাডমিন ম্যানুয়াল ম্যাচ"]),
        updated_at: now,
      })
      .where(eq(matches.id, existing.id));
  } else {
    await db.insert(matches).values({
      id: matchId,
      kind,
      requirement_id: requirementId,
      property_id: propertyId,
      type: "exact",
      score: 100,
      matched_json: JSON.stringify(["অ্যাডমিন ম্যানুয়াল ম্যাচ"]),
      unmatched_json: JSON.stringify([]),
      status: "approved",
      review_note: note,
      created_at: now,
      updated_at: now,
    });
  }

  await db.insert(auditLogs).values({
    id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "manual_match_created",
    record_type: "matches",
    record_id: existing?.id || matchId,
    reason: note,
    created_at: now,
    updated_at: now,
  });

  if (targetUserId) {
    await queueSms(
      targetUserId,
      "manual_match_created",
      `আপনার চাহিদার বিপরীতে একটি বিশেষ প্রাতিষ্ঠানিক ম্যাচ অনুমোদিত হয়েছে। PropertyDesk-এ লগইন করে বিস্তারিত পর্যালোচনা করুন।`
    );
  }

  redirect("/admin/matching");
}

/**
 * Admin action: Update matching settings (price_tolerance_pct, size_tolerance_pct)
 */
export async function adminUpdateMatchingSettingsAction(formData: FormData): Promise<void> {
  const admin = await requireRole(["admin"]);
  const priceTol = String(formData.get("price_tolerance_pct") || "50");
  const sizeTol = String(formData.get("size_tolerance_pct") || "20");

  const db = await getDb();
  const now = Date.now();

  // Upsert price_tolerance_pct
  const pRow = await db.select().from(settings).where(eq(settings.key, "price_tolerance_pct")).get();
  if (pRow) {
    await db.update(settings).set({ value: priceTol, updated_at: now }).where(eq(settings.key, "price_tolerance_pct"));
  } else {
    await db.insert(settings).values({
      id: `set_${now}_1`,
      key: "price_tolerance_pct",
      value: priceTol,
      category: "matching",
      created_at: now,
      updated_at: now,
    });
  }

  // Upsert size_tolerance_pct
  const sRow = await db.select().from(settings).where(eq(settings.key, "size_tolerance_pct")).get();
  if (sRow) {
    await db.update(settings).set({ value: sizeTol, updated_at: now }).where(eq(settings.key, "size_tolerance_pct"));
  } else {
    await db.insert(settings).values({
      id: `set_${now}_2`,
      key: "size_tolerance_pct",
      value: sizeTol,
      category: "matching",
      created_at: now,
      updated_at: now,
    });
  }

  await db.insert(auditLogs).values({
    id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "matching_settings_updated",
    record_type: "settings",
    record_id: "matching",
    updated_value: JSON.stringify({ price_tolerance_pct: priceTol, size_tolerance_pct: sizeTol }),
    created_at: now,
    updated_at: now,
  });

  revalidatePath("/admin/matching/settings");
}

/**
 * Buyer action: Toggle wishlist for a property
 */
export async function toggleWishlistAction(propertyId: string): Promise<{ inWishlist: boolean }> {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const now = Date.now();

  const existing = await db
    .select()
    .from(wishlist)
    .where(
      and(
        eq(wishlist.user_id, session.user.id),
        eq(wishlist.property_id, propertyId),
        isNull(wishlist.deleted_at)
      )
    )
    .get();

  if (existing) {
    await db
      .update(wishlist)
      .set({ deleted_at: now, updated_at: now })
      .where(eq(wishlist.id, existing.id));
    revalidatePath("/buyer/wishlist");
    return { inWishlist: false };
  } else {
    const id = `wish_${now}_${Math.random().toString(36).substring(2, 7)}`;
    await db.insert(wishlist).values({
      id,
      user_id: session.user.id,
      property_id: propertyId,
      created_at: now,
      updated_at: now,
    });
    revalidatePath("/buyer/wishlist");
    return { inWishlist: true };
  }
}

/**
 * Record view history for a user viewing a property
 */
export async function recordViewHistory(arg1: string, arg2?: string): Promise<void> {
  try {
    const session = await getSession();
    if (!session) return;

    // Support both recordViewHistory(propertyId) and legacy recordViewHistory(userId, propertyId)
    const propertyId = arg2 ? arg2 : arg1;
    if (!propertyId) return;

    const db = await getDb();
    const now = Date.now();
    const id = `view_${now}_${Math.random().toString(36).substring(2, 7)}`;
    await db.insert(viewHistory).values({
      id,
      user_id: session.user.id,
      property_id: propertyId,
      viewed_at: now,
      created_at: now,
      updated_at: now,
    });
  } catch (err) {
    // Non-blocking
  }
}

/**
 * Clear view history for a user
 */
export async function clearViewHistoryAction(): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/login");

  const db = await getDb();
  await db
    .delete(viewHistory)
    .where(eq(viewHistory.user_id, session.user.id));

  revalidatePath("/buyer/recent");
}

