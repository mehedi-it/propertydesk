"use server";

import { redirect } from "next/navigation";
import { eq, and, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import {
  buyerRequirements,
  developerRequirements,
  auditLogs,
  users,
} from "@/db/schema";
import { getSession, requireRole } from "@/lib/auth";
import { queueSms } from "@/lib/sms";
import {
  buyerRequirementSchema,
  developerRequirementSchema,
  calculateSizeSqft,
} from "@/lib/validators/requirement";
import {
  enqueueMatchJob,
  matchBuyerRequirement,
  matchDeveloperRequirement,
} from "@/lib/matching";

async function getNextBuyerDisplayId(db: any): Promise<string> {
  const rows = await db
    .select({ display_id: buyerRequirements.display_id })
    .from(buyerRequirements)
    .all();
  let maxNum = 200;
  for (const r of rows) {
    const match = r.display_id?.match(/BUY-(\d+)/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  return `BUY-${maxNum + 1}`;
}

async function getNextDevDisplayId(db: any): Promise<string> {
  const rows = await db
    .select({ display_id: developerRequirements.display_id })
    .from(developerRequirements)
    .all();
  let maxNum = 20;
  for (const r of rows) {
    const match = r.display_id?.match(/DREQ-(\d+)/);
    if (match) {
      const n = parseInt(match[1], 10);
      if (n > maxNum) maxNum = n;
    }
  }
  return `DREQ-${maxNum + 1}`;
}

/**
 * Buyer creates a new requirement
 */
export async function createBuyerRequirementAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  if (session.user.account_status !== "approved") {
    redirect("/account-status");
  }

  if (session.user.role !== "buyer" && session.user.role !== "admin") {
    redirect("/ui-states/access-denied");
  }

  const rawData: Record<string, any> = {};
  formData.forEach((value, key) => {
    rawData[key] = value;
  });

  // Handle areas if multiple or comma-separated
  let areas = rawData.areas;
  if (!areas && rawData.preferred_areas) {
    areas = rawData.preferred_areas;
  }
  if (typeof areas === "string" && areas.startsWith("[")) {
    try {
      areas = JSON.parse(areas);
    } catch {}
  }

  const validated = buyerRequirementSchema.parse({
    ...rawData,
    category: rawData.property_category || rawData.category || "commercial-plot",
    areas: areas || ["আগ্রাবাদ সি/এ", "নাসিরাবাদ"],
    budget_max: rawData.budget_max || rawData.max_budget || 5000000,
    budget_min: rawData.budget_min || rawData.min_budget || null,
    size_max: rawData.size_max || rawData.max_size || 10,
    size_min: rawData.size_min || rawData.min_size || null,
    size_unit: rawData.size_unit || "katha",
  });

  const db = await getDb();
  const now = Date.now();
  const id = `breq_${now}_${Math.random().toString(36).substring(2, 7)}`;
  const displayId = await getNextBuyerDisplayId(db);

  const sizeMaxSqft = calculateSizeSqft(validated.size_max, validated.size_unit);
  const sizeMinSqft = validated.size_min
    ? calculateSizeSqft(validated.size_min, validated.size_unit)
    : null;

  await db.insert(buyerRequirements).values({
    id,
    display_id: displayId,
    buyer_id: session.user.id,
    category: validated.category,
    areas: JSON.stringify(validated.areas),
    budget_mode: validated.budget_mode,
    budget_min: validated.budget_min || null,
    budget_max: validated.budget_max,
    size_mode: validated.size_mode,
    size_min: validated.size_min || null,
    size_max: validated.size_max,
    size_unit: validated.size_unit,
    size_min_sqft: sizeMinSqft,
    size_max_sqft: sizeMaxSqft,
    road_width_min: validated.road_width_min || null,
    features: validated.features || null,
    timeline: validated.timeline || null,
    comments: validated.comments || null,
    status: "pending_review",
    created_at: now,
    updated_at: now,
  });

  await db.insert(auditLogs).values({
    id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: session.user.id,
    action: "buyer_requirement_created",
    record_type: "buyer_requirements",
    record_id: id,
    updated_value: JSON.stringify({ display_id: displayId, status: "pending_review" }),
    created_at: now,
    updated_at: now,
  });

  redirect("/buyer/requirements");
}

/**
 * Developer creates a new land requirement
 */
export async function createDeveloperRequirementAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  if (session.user.account_status !== "approved") {
    redirect("/account-status");
  }

  if (session.user.role !== "developer" && session.user.role !== "admin") {
    redirect("/ui-states/access-denied");
  }

  const rawData: Record<string, any> = {};
  formData.forEach((value, key) => {
    rawData[key] = value;
  });

  let areas = rawData.areas;
  if (!areas && rawData.preferred_areas) {
    areas = rawData.preferred_areas;
  }
  if (typeof areas === "string" && areas.startsWith("[")) {
    try {
      areas = JSON.parse(areas);
    } catch {}
  }

  const validated = developerRequirementSchema.parse({
    ...rawData,
    company_name: rawData.company_name || session.user.name || "কর্ণফুলী ডেভেলপার্স লিঃ",
    areas: areas || ["খুলশী", "নাসিরাবাদ"],
    size_max: rawData.size_max || 20,
    size_min: rawData.size_min || 10,
    size_unit: rawData.size_unit || "katha",
  });

  const db = await getDb();
  const now = Date.now();
  const id = `dreq_${now}_${Math.random().toString(36).substring(2, 7)}`;
  const displayId = await getNextDevDisplayId(db);

  const sizeMaxSqft = calculateSizeSqft(validated.size_max, validated.size_unit);
  const sizeMinSqft = validated.size_min
    ? calculateSizeSqft(validated.size_min, validated.size_unit)
    : null;

  await db.insert(developerRequirements).values({
    id,
    display_id: displayId,
    developer_id: session.user.id,
    company_name: validated.company_name,
    areas: JSON.stringify(validated.areas),
    size_min: validated.size_min || null,
    size_max: validated.size_max,
    size_unit: validated.size_unit,
    size_min_sqft: sizeMinSqft,
    size_max_sqft: sizeMaxSqft,
    road_width_min: validated.road_width_min || null,
    frontage_min: validated.frontage_min || null,
    land_type: validated.land_type || null,
    ratio: validated.ratio || "50:50",
    owner_terms: validated.owner_terms || null,
    legal_needs: validated.legal_needs || null,
    status: "pending_review",
    created_at: now,
    updated_at: now,
  });

  await db.insert(auditLogs).values({
    id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: session.user.id,
    action: "developer_requirement_created",
    record_type: "developer_requirements",
    record_id: id,
    updated_value: JSON.stringify({ display_id: displayId, status: "pending_review" }),
    created_at: now,
    updated_at: now,
  });

  redirect("/developer/requirements");
}

/**
 * Admin approves a buyer or developer requirement
 */
export async function adminApproveRequirementAction(formData: FormData): Promise<void> {
  const admin = await requireRole(["admin"]);
  const id = String(formData.get("id"));
  const type = String(formData.get("type") || "buyer");
  const db = await getDb();
  const now = Date.now();

  if (type === "buyer") {
    const req = await db
      .select()
      .from(buyerRequirements)
      .where(eq(buyerRequirements.id, id))
      .get();

    if (!req) throw new Error("চাহিদা রেকর্ড পাওয়া যায়নি");

    await db
      .update(buyerRequirements)
      .set({ status: "active", updated_at: now })
      .where(eq(buyerRequirements.id, id));

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "buyer_requirement_approved",
      record_type: "buyer_requirements",
      record_id: id,
      previous_value: JSON.stringify({ status: req.status }),
      updated_value: JSON.stringify({ status: "active" }),
      created_at: now,
      updated_at: now,
    });

    // Run matching trigger
    await enqueueMatchJob("requirement", id, db);
    await matchBuyerRequirement(id, db);

    await queueSms(
      req.buyer_id,
      "requirement_approved",
      `আপনার ক্রয় চাহিদা ${req.display_id} সফলভাবে অনুমোদিত হয়েছে। স্বয়ংক্রিয় ম্যাচিং প্রক্রিয়া চলমান রয়েছে।`
    );

    redirect("/admin/requirements/buyer");
  } else {
    const req = await db
      .select()
      .from(developerRequirements)
      .where(eq(developerRequirements.id, id))
      .get();

    if (!req) throw new Error("ডেভেলপার চাহিদা রেকর্ড পাওয়া যায়নি");

    await db
      .update(developerRequirements)
      .set({ status: "active", updated_at: now })
      .where(eq(developerRequirements.id, id));

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "developer_requirement_approved",
      record_type: "developer_requirements",
      record_id: id,
      previous_value: JSON.stringify({ status: req.status }),
      updated_value: JSON.stringify({ status: "active" }),
      created_at: now,
      updated_at: now,
    });

    // Run matching trigger
    await enqueueMatchJob("requirement", id, db);
    await matchDeveloperRequirement(id, db);

    await queueSms(
      req.developer_id,
      "developer_requirement_approved",
      `আপনার জমি চাহিদা ${req.display_id} সফলভাবে অনুমোদিত হয়েছে।`
    );

    redirect("/admin/requirements/developer");
  }
}

/**
 * Admin rejects a buyer or developer requirement
 */
export async function adminRejectRequirementAction(formData: FormData): Promise<void> {
  const admin = await requireRole(["admin"]);
  const id = String(formData.get("id"));
  const type = String(formData.get("type") || "buyer");
  const reason = String(formData.get("reason") || "তথ্য অসম্পূর্ণ বা অনুপযুক্ত");
  const db = await getDb();
  const now = Date.now();

  if (type === "buyer") {
    await db
      .update(buyerRequirements)
      .set({ status: "rejected", updated_at: now })
      .where(eq(buyerRequirements.id, id));

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "buyer_requirement_rejected",
      record_type: "buyer_requirements",
      record_id: id,
      reason,
      updated_value: JSON.stringify({ status: "rejected" }),
      created_at: now,
      updated_at: now,
    });

    redirect("/admin/requirements/buyer");
  } else {
    await db
      .update(developerRequirements)
      .set({ status: "rejected", updated_at: now })
      .where(eq(developerRequirements.id, id));

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "developer_requirement_rejected",
      record_type: "developer_requirements",
      record_id: id,
      reason,
      updated_value: JSON.stringify({ status: "rejected" }),
      created_at: now,
      updated_at: now,
    });

    redirect("/admin/requirements/developer");
  }
}

/**
 * Cancel a requirement (by owner)
 */
export async function cancelRequirementAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) redirect("/login");

  const id = String(formData.get("id"));
  const db = await getDb();
  const now = Date.now();

  // Try buyer requirement
  const bReq = await db
    .select()
    .from(buyerRequirements)
    .where(eq(buyerRequirements.id, id))
    .get();

  if (bReq && (bReq.buyer_id === session.user.id || session.user.role === "admin")) {
    await db
      .update(buyerRequirements)
      .set({ status: "cancelled", updated_at: now })
      .where(eq(buyerRequirements.id, id));

    redirect("/buyer/requirements");
  }

  // Try developer requirement
  const dReq = await db
    .select()
    .from(developerRequirements)
    .where(eq(developerRequirements.id, id))
    .get();

  if (dReq && (dReq.developer_id === session.user.id || session.user.role === "admin")) {
    await db
      .update(developerRequirements)
      .set({ status: "cancelled", updated_at: now })
      .where(eq(developerRequirements.id, id));

    redirect("/developer/requirements");
  }
}

