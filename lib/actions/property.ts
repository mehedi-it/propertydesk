"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq, and, isNull, desc, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db";
import {
  properties,
  propertyFieldValues,
  propertyImages,
  mediaLibrary,
  categories,
  areas,
  auditLogs,
  users,
} from "@/db/schema";
import { getSession, requireRole } from "@/lib/auth";
import { queueSms } from "@/lib/sms";
import {
  basePropertySchema,
  landPostSchema,
  apartmentPostSchema,
  buildingPostSchema,
  developmentPostSchema,
  agentSubmitSchema,
  calculateSizeSqft,
} from "@/lib/validators/property";
import { formatPublicTitle, type AdminCrmData } from "@/lib/serializers/property";
import { resolveOrCreatePropertyOwner } from "@/lib/services/admin-owner-resolver";
import { enqueueMatchJob, matchProperty } from "@/lib/matching";
import { bumpCacheVersion } from "@/lib/cache";

export type PropertyActionState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  message?: string;
  propertyId?: string;
};

/**
 * Generate next sequential display ID, e.g. "PROP-1001", "PROP-1002"
 */
async function getNextDisplayId(db: any): Promise<string> {
  const allProps = await db.select({ display_id: properties.display_id }).from(properties).all();
  let maxNum = 1000;
  for (const p of allProps) {
    const match = p.display_id?.match(/PROP-(\d+)/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxNum) maxNum = num;
    }
  }
  return `PROP-${maxNum + 1}`;
}

/**
 * Post Property Server Action (used by /seller/post/* and /agent/submit)
 */
export async function postPropertyAction(formData: FormData): Promise<void> {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const role = session.user.role;
  if (role !== "seller" && role !== "agent" && role !== "admin") {
    redirect("/ui-states/access-denied");
  }

  if (session.user.account_status !== "approved") {
    redirect("/account-status");
  }

  const rawData: Record<string, any> = {};
  formData.forEach((value, key) => {
    rawData[key] = value;
  });

  // Determine category & schema
  const categorySlug = (rawData.category || "land").toLowerCase().trim();
  let validatedData: any;

  try {
    if (role === "agent") {
      validatedData = agentSubmitSchema.parse(rawData);
    } else if (categorySlug.includes("apartment") || categorySlug.includes("flat")) {
      validatedData = apartmentPostSchema.parse(rawData);
    } else if (categorySlug.includes("building")) {
      validatedData = buildingPostSchema.parse(rawData);
    } else if (categorySlug.includes("develop")) {
      validatedData = developmentPostSchema.parse(rawData);
    } else {
      validatedData = landPostSchema.parse(rawData);
    }
  } catch (err: any) {
    console.error("Property validation error:", err);
    return;
  }

  const db = await getDb();
  const now = Date.now();
  const propId = `prop_${now}_${Math.random().toString(36).substring(2, 8)}`;
  const displayId = await getNextDisplayId(db);

  // Match or verify category
  let catRow = await db
    .select()
    .from(categories)
    .where(and(eq(categories.id, categorySlug), isNull(categories.deleted_at)))
    .get();

  if (!catRow) {
    catRow = await db
      .select()
      .from(categories)
      .where(isNull(categories.deleted_at))
      .get();
  }

  const categoryName = catRow ? catRow.name_bn : "প্রপার্টি";
  const sizeSqft = calculateSizeSqft(validatedData.size_value, validatedData.size_unit);
  const autoLabel = formatPublicTitle(
    categoryName,
    validatedData.size_value,
    validatedData.size_unit,
    validatedData.area
  );

  // Check matching area_id
  let areaId: string | null = null;
  const areaSlug = validatedData.area.toLowerCase().replace(/[^a-z0-9]/g, "-");
  const areaRow = await db
    .select({ id: areas.id })
    .from(areas)
    .where(and(eq(areas.id, areaSlug), isNull(areas.deleted_at)))
    .get();
  if (areaRow) {
    areaId = areaRow.id;
  }

  // Construct category extra details
  const extraDetails: Record<string, any> = {};
  const ignoredKeys = new Set([
    "category",
    "purpose",
    "division",
    "district",
    "upazila",
    "area",
    "block",
    "road_no",
    "sector",
    "full_address",
    "size_value",
    "size_unit",
    "asking_price",
    "price_type",
    "negotiable",
    "bottom_price",
    "description",
    "road_width",
    "facing",
    "corner",
    "condition",
    "utilities",
    "legal_status",
  ]);

  for (const [k, v] of Object.entries(validatedData)) {
    if (!ignoredKeys.has(k) && v !== undefined && v !== null && v !== "") {
      extraDetails[k] = v;
    }
  }

  const defaultPublicFields = [
    "display_id",
    "category",
    "location",
    "price",
    "size",
    "road_width",
    "facing",
    "corner",
    "condition",
    "utilities",
    "description",
    "verification_badge",
  ];

  // Insert Property
  await db.insert(properties).values({
    id: propId,
    display_id: displayId,
    owner_user_id: session.user.id,
    submitted_by_user_id: session.user.id,
    category_id: catRow ? catRow.id : "land",
    category: catRow ? catRow.id : "land",
    purpose: validatedData.purpose || "sale",
    private_title: validatedData.private_title || null,
    auto_label: autoLabel,
    division: validatedData.division || "Chattogram",
    district: validatedData.district || "Chattogram",
    upazila: validatedData.upazila,
    area: validatedData.area,
    area_id: areaId,
    thana_id: rawData.thana_id ? Number(rawData.thana_id) || null : null,
    location_area_id: rawData.location_area_id ? Number(rawData.location_area_id) || null : null,
    block: validatedData.block || null,
    road_no: validatedData.road_no || null,
    sector: validatedData.sector || null,
    full_address: validatedData.full_address || null,
    size_value: validatedData.size_value,
    size_unit: validatedData.size_unit,
    size_sqft: sizeSqft,
    asking_price: validatedData.asking_price,
    price_type: validatedData.price_type || "total",
    negotiable: validatedData.negotiable ? 1 : 0,
    bottom_price: validatedData.bottom_price || null,
    description: validatedData.description || null,
    road_width: validatedData.road_width || null,
    facing: validatedData.facing || null,
    corner: validatedData.corner ? 1 : 0,
    condition: validatedData.condition || null,
    utilities: validatedData.utilities || null,
    legal_status: validatedData.legal_status || null,
    verification_status: "unverified",
    listing_agent_id: role === "agent" ? session.user.id : null,
    source_company: role === "agent" ? (validatedData.source_company || null) : null,
    category_details: JSON.stringify(extraDetails),
    public_fields: JSON.stringify(defaultPublicFields),
    status: "pending_review",
    created_at: now,
    updated_at: now,
  });

  // Save specific field values to property_field_values
  for (const [key, val] of Object.entries(extraDetails)) {
    const isPrivate =
      key.includes("owner") ||
        key.includes("contact") ||
        key.includes("internal") ||
        key.includes("secret")
        ? 1
        : 0;

    await db.insert(propertyFieldValues).values({
      id: `pfv_${now}_${Math.random().toString(36).substring(2, 7)}`,
      property_id: propId,
      field_name: key,
      field_value: String(val),
      field_type: typeof val,
      is_private: isPrivate,
      created_at: now,
      updated_at: now,
    });
  }

  // Attach selected media_library items as propertyImages (strictly verified by ownership or admin)
  try {
    const rawMediaIds = formData.get("media_ids");
    if (rawMediaIds && typeof rawMediaIds === "string") {
      const parsedIds = JSON.parse(rawMediaIds);
      if (Array.isArray(parsedIds) && parsedIds.length > 0) {
        const cleanIds = parsedIds.filter((x): x is string => typeof x === "string" && x.length > 0).slice(0, 10);
        if (cleanIds.length > 0) {
          const mediaConditions = [
            inArray(mediaLibrary.id, cleanIds),
            isNull(mediaLibrary.deleted_at),
          ];
          if (role !== "admin") {
            mediaConditions.push(eq(mediaLibrary.uploaded_by, session.user.id));
          }
          const mediaRows = await db
            .select()
            .from(mediaLibrary)
            .where(and(...mediaConditions))
            .all();

          for (let idx = 0; idx < mediaRows.length; idx++) {
            const m = mediaRows[idx];
            await db.insert(propertyImages).values({
              id: `pimg_${now}_${idx}_${Math.random().toString(36).substring(2, 6)}`,
              property_id: propId,
              r2_key: m.public_id,
              file_name: m.filename,
              mime_type: m.mime_type,
              size_bytes: m.file_size,
              is_cover: idx === 0 ? 1 : 0,
              sort_order: idx,
              created_at: now,
              updated_at: now,
            });
          }
        }
      }
    }
  } catch (mediaErr) {
    console.warn("[postPropertyAction] Failed to attach media_ids:", mediaErr);
  }

  // Audit Log
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: session.user.id,
    action: "PROPERTY_SUBMIT",
    record_type: "property",
    record_id: propId,
    updated_value: JSON.stringify({ display_id: displayId, category: catRow?.id, area: validatedData.area }),
    created_at: now,
  });

  // SMS Event for admin
  await queueSms(
    "usr_admin_master",
    "property_submitted",
    `নতুন প্রপার্টি লিস্টিং ${displayId} দাখিল করা হয়েছে। অনুমোদনের জন্য এডমিন প্যানেল দেখুন।`
  );

  if (role === "agent") {
    redirect("/agent/listings");
  } else {
    redirect("/seller/properties");
  }
}

/**
 * Correction / Resubmission Action by Owner
 */
export async function updatePropertyCorrectionAction(
  propertyId: string,
  formData: FormData
): Promise<void> {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const prop = await db
    .select()
    .from(properties)
    .where(and(eq(properties.id, propertyId), isNull(properties.deleted_at)))
    .get();

  if (!prop) {
    return;
  }

  // Owner check
  if (prop.owner_user_id !== session.user.id && prop.submitted_by_user_id !== session.user.id && session.user.role !== "admin") {
    return;
  }

  const now = Date.now();

  const updates: Record<string, any> = {
    updated_at: now,
    status: "pending_review", // Resubmit to pending_review
  };

  const askingPrice = formData.get("asking_price");
  if (askingPrice) updates.asking_price = Number(askingPrice);

  const bottomPrice = formData.get("bottom_price");
  if (bottomPrice) updates.bottom_price = Number(bottomPrice);

  const description = formData.get("description");
  if (description) updates.description = String(description);

  const fullAddress = formData.get("full_address");
  if (fullAddress) updates.full_address = String(fullAddress);

  const clarificationNote = formData.get("clarification_note");
  if (clarificationNote) {
    await db.insert(propertyFieldValues).values({
      id: `pfv_${now}_${Math.random().toString(36).substring(2, 7)}`,
      property_id: propertyId,
      field_name: "seller_clarification",
      field_value: String(clarificationNote),
      field_type: "string",
      is_private: 1,
      created_at: now,
      updated_at: now,
    });
  }

  await db.update(properties).set(updates).where(eq(properties.id, propertyId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: session.user.id,
    action: "PROPERTY_CORRECTION_SUBMITTED",
    record_type: "property",
    record_id: propertyId,
    updated_value: JSON.stringify({ display_id: prop.display_id }),
    created_at: now,
  });

  redirect(`/seller/properties/${propertyId}`);
}

/**
 * Admin Review Server Action (Approve, Reject, Request Correction, Edit)
 */
export async function adminReviewPropertyAction(
  propertyId: string,
  formData: FormData
): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();

  const prop = await db
    .select()
    .from(properties)
    .where(eq(properties.id, propertyId))
    .get();

  if (!prop) {
    return;
  }

  const intent = String(formData.get("intent") || "approve");
  const now = Date.now();

  if (intent === "approve") {
    // Approve & Publish sets active
    const publicFieldsRaw = formData.get("public_fields");
    let publicFields = prop.public_fields;
    if (publicFieldsRaw) {
      try {
        publicFields = JSON.stringify(JSON.parse(String(publicFieldsRaw)));
      } catch {
        // keep existing
      }
    }

    const percentageNote = formData.get("percentage_note");

    await db
      .update(properties)
      .set({
        status: "active",
        verification_status: "verified",
        percentage_note: percentageNote ? String(percentageNote) : prop.percentage_note,
        public_fields: publicFields,
        updated_at: now,
      })
      .where(eq(properties.id, propertyId));

    await db.insert(auditLogs).values({
      id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "PROPERTY_APPROVED",
      record_type: "property",
      record_id: propertyId,
      updated_value: JSON.stringify({ display_id: prop.display_id, new_status: "active" }),
      created_at: now,
    });

    await queueSms(
      prop.submitted_by_user_id,
      "property_approved",
      `আপনার লিস্টিং ${prop.display_id} সফলভাবে অনুমোদিত ও সক্রিয় (Active) করা হয়েছে।`
    );

    // Matching trigger on approval
    try {
      await enqueueMatchJob("property", propertyId, db);
      await matchProperty(propertyId, db);
    } catch (mErr) {
      console.error("Error triggering matching on property approval:", mErr);
    }

    await bumpCacheVersion(admin.id);
    redirect("/admin/properties");
  } else if (intent === "request_correction") {
    const reason = String(formData.get("correction_reason") || "তথ্য সংশোধন প্রয়োজন");

    await db
      .update(properties)
      .set({
        status: "correction_requested",
        admin_feedback: reason,
        updated_at: now,
      })
      .where(eq(properties.id, propertyId));

    await db.insert(auditLogs).values({
      id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "PROPERTY_CORRECTION_REQUESTED",
      record_type: "property",
      record_id: propertyId,
      reason: reason,
      updated_value: JSON.stringify({ display_id: prop.display_id, feedback: reason }),
      created_at: now,
    });

    await queueSms(
      prop.submitted_by_user_id,
      "property_correction_requested",
      `আপনার লিস্টিং ${prop.display_id}-এ সংশোধন প্রয়োজন। বিস্তারিত দেখতে ড্যাশবোর্ডে লগইন করুন।`
    );

    await bumpCacheVersion(admin.id);
    redirect("/admin/properties");
  } else if (intent === "reject") {
    const reason = String(formData.get("rejection_reason") || "অননুমোদিত বা অসম্পূর্ণ তথ্য");

    await db
      .update(properties)
      .set({
        status: "rejected",
        rejection_reason: reason,
        updated_at: now,
      })
      .where(eq(properties.id, propertyId));

    await db.insert(auditLogs).values({
      id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "PROPERTY_REJECTED",
      record_type: "property",
      record_id: propertyId,
      reason: reason,
      updated_value: JSON.stringify({ display_id: prop.display_id, reason }),
      created_at: now,
    });

    await queueSms(
      prop.submitted_by_user_id,
      "property_rejected",
      `আপনার লিস্টিং ${prop.display_id} বাতিল করা হয়েছে। কারণ: ${reason}`
    );

    await bumpCacheVersion(admin.id);
    redirect("/admin/properties");
  } else if (intent === "save_edits") {
    // Admin editing fields
    const updates: Record<string, any> = {
      updated_at: now,
    };

    if (formData.has("private_title")) updates.private_title = String(formData.get("private_title") || "");
    if (formData.has("bottom_price")) updates.bottom_price = Number(formData.get("bottom_price")) || null;
    if (formData.has("percentage_note")) updates.percentage_note = String(formData.get("percentage_note") || "");
    if (formData.has("asking_price")) updates.asking_price = Number(formData.get("asking_price")) || prop.asking_price;
    if (formData.has("description")) updates.description = String(formData.get("description") || "");
    if (formData.has("road_width")) updates.road_width = Number(formData.get("road_width")) || null;
    if (formData.has("facing")) updates.facing = String(formData.get("facing") || "");
    if (formData.has("full_address")) updates.full_address = String(formData.get("full_address") || "");
    if (formData.has("area")) updates.area = String(formData.get("area") || prop.area);
    if (formData.has("size_value") || formData.has("size_unit")) {
      const sVal = formData.has("size_value") ? Number(formData.get("size_value")) : prop.size_value;
      const sUnit = formData.has("size_unit") ? (String(formData.get("size_unit")) as any) : prop.size_unit;
      updates.size_value = sVal;
      updates.size_unit = sUnit;
      updates.size_sqft = calculateSizeSqft(sVal, sUnit);
    }
    if (formData.has("public_fields")) updates.public_fields = String(formData.get("public_fields"));

    await db.update(properties).set(updates).where(eq(properties.id, propertyId));

    await db.insert(auditLogs).values({
      id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "PROPERTY_EDITED_BY_ADMIN",
      record_type: "property",
      record_id: propertyId,
      updated_value: JSON.stringify({ display_id: prop.display_id, updates }),
      created_at: now,
    });

    await bumpCacheVersion(admin.id);
  }
}

/**
 * Admin Soft Delete Action (sets deleted_at)
 */
export async function adminSoftDeletePropertyAction(propertyId: string): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const prop = await db.select().from(properties).where(eq(properties.id, propertyId)).get();
  if (!prop) {
    return;
  }

  await db.update(properties).set({ deleted_at: now }).where(eq(properties.id, propertyId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "PROPERTY_SOFT_DELETED",
    record_type: "property",
    record_id: propertyId,
    updated_value: JSON.stringify({ display_id: prop.display_id }),
    created_at: now,
  });

  await bumpCacheVersion(admin.id);
  redirect("/admin/trash");
}

/**
 * Admin Restore Soft Deleted Property Action
 */
export async function adminRestorePropertyAction(propertyId: string): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const prop = await db.select().from(properties).where(eq(properties.id, propertyId)).get();
  if (!prop) {
    return;
  }

  await db.update(properties).set({ deleted_at: null, updated_at: now }).where(eq(properties.id, propertyId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "PROPERTY_RESTORED",
    record_type: "property",
    record_id: propertyId,
    updated_value: JSON.stringify({ display_id: prop.display_id }),
    created_at: now,
  });

  await bumpCacheVersion(admin.id);
  redirect("/admin/properties");
}

/**
 * Admin Create Property Action
 * Admin can create listing directly for an existing user, create a new Seller/Agent inline,
 * or mark as admin-owned, while linking Admin as submitted_by_user_id / listing_agent_id
 * and recording private _admin_crm follow-up tracking.
 */
export async function adminCreatePropertyAction(
  prevStateOrFormData: PropertyActionState | FormData,
  maybeFormData?: FormData
): Promise<PropertyActionState> {
  const formData = prevStateOrFormData instanceof FormData ? prevStateOrFormData : maybeFormData;
  if (!formData) {
    return { error: "ফর্ম ডেটা পাওয়া যায়নি।" };
  }

  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  let ownerResult;
  try {
    ownerResult = await resolveOrCreatePropertyOwner({ db, admin, formData });
  } catch (err: any) {
    return { error: err?.message || "মালিক অ্যাকাউন্ট তৈরি বা নির্বাচন করতে সমস্যা হয়েছে।" };
  }

  const categorySlug = String(formData.get("category") || "land").toLowerCase().trim();
  const areaName = String(formData.get("area") || "Agrabad Commercial Area").trim();
  const upazila = String(formData.get("upazila") || "Double Mooring").trim();
  const district = "Chattogram";
  const division = "Chattogram";

  const sizeValue = Number(formData.get("size_value")) || 5;
  const sizeUnit = (String(formData.get("size_unit") || "katha")) as any;
  const sizeSqft = calculateSizeSqft(sizeValue, sizeUnit);
  const askingPrice = Number(formData.get("asking_price")) || 10000000;
  const bottomPrice = formData.get("bottom_price") ? Number(formData.get("bottom_price")) : null;
  const percentageNote = formData.get("percentage_note") ? String(formData.get("percentage_note")).trim() : null;
  const privateTitle = formData.get("private_title") ? String(formData.get("private_title")).trim() : null;
  const fullAddress = formData.get("full_address") ? String(formData.get("full_address")).trim() : null;
  const description = formData.get("description") ? String(formData.get("description")).trim() : "";
  const roadWidth = formData.get("road_width") ? Number(formData.get("road_width")) : null;
  const facing = formData.get("facing") ? String(formData.get("facing")) : null;
  const status = String(formData.get("status") || "active") as any;

  // CRM follow-up fields (stored privately in category_details._admin_crm)
  const nextFollowupDate =
    String(formData.get("next_followup_date") || formData.get("followup_date") || "").trim() || null;
  const followupNote = String(formData.get("followup_note") || "").trim();
  const followupStatusRaw = String(formData.get("followup_status") || "pending").trim();
  const followupStatus = (["pending", "contacted", "completed"].includes(followupStatusRaw)
    ? followupStatusRaw
    : "pending") as "pending" | "contacted" | "completed";

  const categoryDetailsObj: Record<string, any> = {};
  if (nextFollowupDate || followupNote || ownerResult.sourceCompany) {
    const adminCrm: AdminCrmData = {
      next_followup_date: nextFollowupDate,
      followup_status: followupStatus,
      source_company: ownerResult.sourceCompany,
      history:
        followupNote || nextFollowupDate
          ? [
              {
                at: new Date(now).toISOString(),
                by: admin.name || "Admin",
                note: followupNote || "Initial follow-up scheduled",
                next_date: nextFollowupDate,
                status: followupStatus,
              },
            ]
          : [],
    };
    categoryDetailsObj._admin_crm = adminCrm;
  }

  // Find category_id and area_id
  const catRow = await db.select().from(categories).where(eq(categories.id, categorySlug)).get();
  const categoryId = catRow?.id || categorySlug;

  const areaRow = await db.select().from(areas).where(eq(areas.name_en, areaName)).get();
  const areaId = areaRow?.id || null;

  const propId = `prop_${now}_${Math.random().toString(36).substring(2, 8)}`;
  const displayId = await getNextDisplayId(db);

  const autoLabel = formatPublicTitle(
    catRow?.name_bn || categorySlug,
    sizeValue,
    sizeUnit,
    areaName
  );

  // Set listing_agent_id to the agent if owner is an agent, otherwise admin acting as representing agent
  const listingAgentId = ownerResult.ownerRole === "agent" ? ownerResult.ownerUserId : admin.id;

  await db.insert(properties).values({
    id: propId,
    display_id: displayId,
    owner_user_id: ownerResult.ownerUserId,
    submitted_by_user_id: admin.id,
    listing_agent_id: listingAgentId,
    source_company: ownerResult.sourceCompany,
    category_id: categoryId,
    category: categorySlug,
    purpose: categorySlug.includes("develop") ? "development" : "sale",
    private_title: privateTitle,
    auto_label: autoLabel,
    division,
    district,
    upazila,
    area: areaName,
    area_id: areaId,
    full_address: fullAddress,
    size_value: sizeValue,
    size_unit: sizeUnit,
    size_sqft: sizeSqft,
    asking_price: askingPrice,
    bottom_price: bottomPrice,
    percentage_note: percentageNote,
    description,
    road_width: roadWidth,
    facing,
    category_details: Object.keys(categoryDetailsObj).length > 0 ? JSON.stringify(categoryDetailsObj) : null,
    status,
    verification_status: "verified",
    created_at: now,
    updated_at: now,
  });

  // Audit log
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "PROPERTY_CREATED_BY_ADMIN",
    record_type: "property",
    record_id: propId,
    updated_value: JSON.stringify({
      display_id: displayId,
      category: categorySlug,
      status,
      owner_user_id: ownerResult.ownerUserId,
      listing_agent_id: listingAgentId,
    }),
    created_at: now,
  });

  if (status === "active") {
    try {
      await enqueueMatchJob("property", propId, db);
    } catch (e) {
      console.error("[adminCreatePropertyAction] Failed to enqueue match job:", e);
    }
  }

  await bumpCacheVersion(admin.id);
  revalidatePath("/admin/properties");
  redirect("/admin/properties");
}

/**
 * Admin Reassign Property Owner / Informant (select existing or create inline)
 */
export async function adminReassignOwnerAction(
  propertyId: string,
  prevStateOrFormData: PropertyActionState | FormData,
  maybeFormData?: FormData
): Promise<PropertyActionState> {
  const formData = prevStateOrFormData instanceof FormData ? prevStateOrFormData : maybeFormData;
  if (!formData) {
    return { error: "ফর্ম ডেটা পাওয়া যায়নি।" };
  }

  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const prop = await db.select().from(properties).where(eq(properties.id, propertyId)).get();
  if (!prop) {
    return { error: "প্রপার্টি পাওয়া যায়নি।" };
  }

  let ownerResult;
  try {
    ownerResult = await resolveOrCreatePropertyOwner({ db, admin, formData });
  } catch (err: any) {
    return { error: err?.message || "মালিক অ্যাসাইন করতে সমস্যা হয়েছে।" };
  }

  const listingAgentId = ownerResult.ownerRole === "agent" ? ownerResult.ownerUserId : admin.id;

  await db
    .update(properties)
    .set({
      owner_user_id: ownerResult.ownerUserId,
      listing_agent_id: listingAgentId,
      ...(ownerResult.sourceCompany ? { source_company: ownerResult.sourceCompany } : {}),
      updated_at: now,
    })
    .where(eq(properties.id, propertyId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "PROPERTY_OWNER_REASSIGNED",
    record_type: "property",
    record_id: propertyId,
    previous_value: JSON.stringify({ owner_user_id: prop.owner_user_id }),
    updated_value: JSON.stringify({
      owner_user_id: ownerResult.ownerUserId,
      owner_name: ownerResult.ownerName,
      listing_agent_id: listingAgentId,
    }),
    created_at: now,
  });

  await bumpCacheVersion(admin.id);
  revalidatePath(`/admin/properties/${propertyId}/review`);
  revalidatePath("/admin/properties");

  return {
    success: true,
    message: `মালিক / সোর্স সফলভাবে আপডেট হয়েছে (${ownerResult.ownerName})।`,
  };
}

/**
 * Admin Add Follow-Up Reminder & Call History Entry (stored in category_details._admin_crm)
 */
export async function adminAddFollowupAction(
  propertyId: string,
  prevStateOrFormData: PropertyActionState | FormData,
  maybeFormData?: FormData
): Promise<PropertyActionState> {
  const formData = prevStateOrFormData instanceof FormData ? prevStateOrFormData : maybeFormData;
  if (!formData) {
    return { error: "ফর্ম ডেটা পাওয়া যায়নি।" };
  }

  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const prop = await db.select().from(properties).where(eq(properties.id, propertyId)).get();
  if (!prop) {
    return { error: "প্রপার্টি পাওয়া যায়নি।" };
  }

  const note = String(formData.get("followup_note") || "").trim();
  const nextDate = String(formData.get("next_followup_date") || "").trim() || null;
  const statusRaw = String(formData.get("followup_status") || "contacted").trim();
  const status = (["pending", "contacted", "completed"].includes(statusRaw)
    ? statusRaw
    : "contacted") as "pending" | "contacted" | "completed";

  if (!note && !nextDate) {
    return { error: "অনুগ্রহ করে ফলো-আপ নোট অথবা পরবর্তী তারিখ দিন।" };
  }

  let detailsObj: Record<string, any> = {};
  if (prop.category_details) {
    try {
      const parsed =
        typeof prop.category_details === "string"
          ? JSON.parse(prop.category_details)
          : prop.category_details;
      if (parsed && typeof parsed === "object") detailsObj = parsed;
    } catch {
      detailsObj = {};
    }
  }

  const existingCrm: AdminCrmData = detailsObj._admin_crm || {
    next_followup_date: null,
    followup_status: "pending",
    history: [],
  };

  const newEntry = {
    at: new Date(now).toISOString(),
    by: admin.name || "Admin",
    note: note || `Status updated to ${status}`,
    next_date: nextDate,
    status,
  };

  const updatedCrm: AdminCrmData = {
    ...existingCrm,
    next_followup_date: nextDate !== null ? nextDate : existingCrm.next_followup_date,
    followup_status: status,
    history: [newEntry, ...(Array.isArray(existingCrm.history) ? existingCrm.history : [])],
  };

  detailsObj._admin_crm = updatedCrm;

  await db
    .update(properties)
    .set({
      category_details: JSON.stringify(detailsObj),
      updated_at: now,
    })
    .where(eq(properties.id, propertyId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "PROPERTY_FOLLOWUP_LOGGED",
    record_type: "property",
    record_id: propertyId,
    updated_value: JSON.stringify({ next_followup_date: updatedCrm.next_followup_date, status }),
    created_at: now,
  });

  await bumpCacheVersion(admin.id);
  revalidatePath(`/admin/properties/${propertyId}/review`);
  revalidatePath("/admin/properties");

  return {
    success: true,
    message: "ফলো-আপ নোট ও তারিখ সংরক্ষিত হয়েছে।",
  };
}

/**
 * Admin Toggle Publish (active <-> pending_review)
 */
export async function adminTogglePublishPropertyAction(propertyId: string): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const prop = await db.select().from(properties).where(eq(properties.id, propertyId)).get();
  if (!prop) throw new Error("Property not found");

  const newStatus = prop.status === "active" ? "pending_review" : "active";

  await db.update(properties).set({ status: newStatus, updated_at: now }).where(eq(properties.id, propertyId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: newStatus === "active" ? "PROPERTY_PUBLISHED" : "PROPERTY_UNPUBLISHED",
    record_type: "property",
    record_id: propertyId,
    updated_value: JSON.stringify({ display_id: prop.display_id, old_status: prop.status, new_status: newStatus }),
    created_at: now,
  });

  if (newStatus === "active") {
    try {
      await enqueueMatchJob("property", propertyId, db);
    } catch (e) {
      console.error("[adminTogglePublishPropertyAction] Match job failed:", e);
    }
  }

  await bumpCacheVersion(admin.id);
  redirect("/admin/properties");
}

/**
 * Admin Mark Sold / Reactivate Action
 */
export async function adminMarkSoldPropertyAction(propertyId: string): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const prop = await db.select().from(properties).where(eq(properties.id, propertyId)).get();
  if (!prop) throw new Error("Property not found");

  const newStatus = prop.status === "sold" ? "active" : "sold";

  await db.update(properties).set({ status: newStatus, updated_at: now }).where(eq(properties.id, propertyId));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: newStatus === "sold" ? "PROPERTY_MARKED_SOLD" : "PROPERTY_REACTIVATED",
    record_type: "property",
    record_id: propertyId,
    updated_value: JSON.stringify({ display_id: prop.display_id, new_status: newStatus }),
    created_at: now,
  });

  await bumpCacheVersion(admin.id);
  redirect("/admin/properties");
}

/**
 * Admin Duplicate Property Action
 */
export async function adminDuplicatePropertyAction(propertyId: string): Promise<void> {
  const admin = await requireRole("admin");
  const db = await getDb();
  const now = Date.now();

  const prop = await db.select().from(properties).where(eq(properties.id, propertyId)).get();
  if (!prop) throw new Error("Property not found");

  const newPropId = `prop_${now}_${Math.random().toString(36).substring(2, 8)}`;
  const newDisplayId = await getNextDisplayId(db);

  await db.insert(properties).values({
    ...prop,
    id: newPropId,
    display_id: newDisplayId,
    private_title: prop.private_title ? `${prop.private_title} (Copy)` : `${prop.display_id} (Copy)`,
    status: "pending_review",
    created_at: now,
    updated_at: now,
    deleted_at: null,
  });

  // Duplicate field values if any
  const fieldVals = await db
    .select()
    .from(propertyFieldValues)
    .where(eq(propertyFieldValues.property_id, propertyId))
    .all();

  for (const fv of fieldVals) {
    await db.insert(propertyFieldValues).values({
      id: `fv_${now}_${Math.random().toString(36).substring(2, 7)}`,
      property_id: newPropId,
      field_name: fv.field_name,
      field_value: fv.field_value,
      field_type: fv.field_type,
      is_private: fv.is_private,
      created_at: now,
      updated_at: now,
    });
  }

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "PROPERTY_DUPLICATED",
    record_type: "property",
    record_id: newPropId,
    updated_value: JSON.stringify({ source_display_id: prop.display_id, new_display_id: newDisplayId }),
    created_at: now,
  });

  await bumpCacheVersion(admin.id);
  redirect("/admin/properties");
}

