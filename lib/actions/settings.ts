"use server";

import { revalidatePath } from "next/cache";
import { eq, and, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { categories, areas, auditLogs } from "@/db/schema";
import { requireRole, assertNotDemo } from "@/lib/auth";
import { updateSetting } from "@/lib/settings";
import { normalizeBdMobile, BD_PHONE_ERROR_BN } from "@/lib/validators/phone";
import { bumpCacheVersion } from "@/lib/cache";
import { validateSocialUrl } from "@/lib/contact-settings";
import { z } from "zod";

const settingsSchema = z.object({
  pin_expiry_hours: z.coerce.number().min(1).max(168).optional(),
  pin_resend_cooldown_seconds: z.coerce.number().min(10).max(300).optional(),
  pin_max_wrong_attempts: z.coerce.number().min(3).max(10).optional(),
  account_lock_minutes: z.coerce.number().min(5).max(120).optional(),
  price_tolerance_pct: z.coerce.number().min(0).max(100).optional(),
  size_tolerance_pct: z.coerce.number().min(0).max(100).optional(),
  unit_katha_to_sqft: z.coerce.number().positive().optional(),
  unit_shatak_to_sqft: z.coerce.number().positive().optional(),
  unit_bigha_to_sqft: z.coerce.number().positive().optional(),
  unit_sqm_to_sqft: z.coerce.number().positive().optional(),
  company_name: z.string().optional(),
  client_representative: z.string().optional(),
  whatsapp_number: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  office_address: z.string().optional(),
  office_hours: z.string().optional(),
  site_contact_phone: z.string().optional(),
  site_contact_email: z.string().optional(),
  site_contact_address: z.string().optional(),
  site_office_hours: z.string().optional(),
  site_whatsapp_number: z.string().optional(),
  facebook: z.string().optional(),
  instagram: z.string().optional(),
  youtube: z.string().optional(),
  linkedin: z.string().optional(),
  x: z.string().optional(),
  tiktok: z.string().optional(),
  telegram: z.string().optional(),
  messenger: z.string().optional(),
  social_show_header: z.string().optional(),
  social_show_footer: z.string().optional(),
  site_title_bn: z.string().optional(),
  site_title_en: z.string().optional(),
  site_tagline_bn: z.string().optional(),
  site_tagline_en: z.string().optional(),
});

/**
 * Updates all system settings with validation and audit logging
 */
export async function adminUpdateSettingsAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);

  const rawData: Record<string, any> = {};
  formData.forEach((value, key) => {
    rawData[key] = value;
  });

  const parsed = settingsSchema.parse(rawData);

  // Validate and normalize WhatsApp number if provided
  const rawWhatsapp = parsed.whatsapp_number || parsed.site_whatsapp_number;
  if (rawWhatsapp && rawWhatsapp.trim()) {
    const normalized = normalizeBdMobile(rawWhatsapp);
    if (!normalized) {
      throw new Error(`হোয়াটসঅ্যাপ নম্বর ত্রুটি: ${BD_PHONE_ERROR_BN}`);
    }
    parsed.whatsapp_number = normalized;
    parsed.site_whatsapp_number = normalized;
  }

  // Validate and normalize phone number if provided
  const rawPhone = parsed.phone || parsed.site_contact_phone;
  if (rawPhone && rawPhone.trim()) {
    const normalized = normalizeBdMobile(rawPhone);
    if (!normalized) {
      throw new Error(`ফোন নম্বর ত্রুটি: ${BD_PHONE_ERROR_BN}`);
    }
    parsed.phone = normalized;
    parsed.site_contact_phone = normalized;
  }

  // Sync email
  if (parsed.email) {
    parsed.site_contact_email = parsed.email;
  } else if (parsed.site_contact_email) {
    parsed.email = parsed.site_contact_email;
  }

  // Sync address
  if (parsed.office_address) {
    parsed.site_contact_address = parsed.office_address;
  } else if (parsed.site_contact_address) {
    parsed.office_address = parsed.site_contact_address;
  }

  // Sync hours
  if (parsed.office_hours) {
    parsed.site_office_hours = parsed.office_hours;
  } else if (parsed.site_office_hours) {
    parsed.office_hours = parsed.site_office_hours;
  }

  // Update each setting through updateSetting helper
  for (const [key, val] of Object.entries(parsed)) {
    if (val === undefined || val === null || val === "") continue;
    // Skip social keys from general loop as they are handled explicitly with full validation below
    if (
      [
        "facebook",
        "instagram",
        "youtube",
        "linkedin",
        "x",
        "tiktok",
        "telegram",
        "messenger",
        "social_show_header",
        "social_show_footer",
      ].includes(key)
    ) {
      continue;
    }
    let category = "general";
    if (key.startsWith("pin_") || key.startsWith("account_")) category = "auth";
    else if (key.endsWith("_tolerance_pct")) category = "matching";
    else if (key.startsWith("unit_")) category = "units";
    else if (key.startsWith("site_title_") || key.startsWith("site_tagline_")) category = "branding";
    else if (key.includes("contact") || key.includes("phone") || key.includes("email") || key.includes("whatsapp") || key.includes("office")) category = "contact";

    await updateSetting(key, String(val), admin.id, category);
  }

  // Handle social media URLs and toggles with strict validation and audit logging
  const socialKeys = [
    "facebook",
    "instagram",
    "youtube",
    "linkedin",
    "x",
    "tiktok",
    "telegram",
    "messenger",
  ];

  for (const key of socialKeys) {
    if (formData.has(key)) {
      const rawVal = String(formData.get(key) || "").trim();
      const validated = validateSocialUrl(rawVal);
      await updateSetting(key, validated, admin.id, "social");
    }
  }

  if (formData.has("social_show_header_submitted")) {
    const showHeader = formData.get("social_show_header") ? "1" : "0";
    await updateSetting("social_show_header", showHeader, admin.id, "social");
  }

  if (formData.has("social_show_footer_submitted")) {
    const showFooter = formData.get("social_show_footer") ? "1" : "0";
    await updateSetting("social_show_footer", showFooter, admin.id, "social");
  }

  await bumpCacheVersion(admin.id);

  revalidatePath("/admin/settings");
  revalidatePath("/about");
  revalidatePath("/contact");
  revalidatePath("/");
  revalidatePath("/", "layout");
}

/**
 * Add a new property category
 */
export async function adminAddCategoryAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const nameBn = String(formData.get("name_bn") || "").trim();
  const nameEn = String(formData.get("name_en") || "").trim();
  const description = String(formData.get("description") || "").trim();

  if (!nameBn || !nameEn) {
    throw new Error("বাংলা ও ইংরেজি নাম আবশ্যক");
  }

  const slug = nameEn.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");

  await db.insert(categories).values({
    id: slug,
    name_bn: nameBn,
    name_en: nameEn,
    description: description || null,
    is_active: 1,
    created_at: now,
    updated_at: now,
  });

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "CATEGORY_CREATED",
    record_type: "category",
    record_id: slug,
    updated_value: JSON.stringify({ name_bn: nameBn, name_en: nameEn }),
    created_at: now,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/properties");
}

/**
 * Rename an existing category
 */
export async function adminRenameCategoryAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const id = String(formData.get("id") || "");
  const nameBn = String(formData.get("name_bn") || "").trim();
  const nameEn = String(formData.get("name_en") || "").trim();

  if (!id || !nameBn || !nameEn) {
    throw new Error("ক্যাটাগরি আইডি ও নাম আবশ্যক");
  }

  await db
    .update(categories)
    .set({
      name_bn: nameBn,
      name_en: nameEn,
      updated_at: now,
    })
    .where(eq(categories.id, id));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "CATEGORY_RENAMED",
    record_type: "category",
    record_id: id,
    updated_value: JSON.stringify({ name_bn: nameBn, name_en: nameEn }),
    created_at: now,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/properties");
}

/**
 * Toggle category activation (Never hard-delete)
 */
export async function adminToggleCategoryAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const id = String(formData.get("id") || "");
  const cat = await db.select().from(categories).where(eq(categories.id, id)).get();
  if (!cat) throw new Error("ক্যাটাগরি পাওয়া যায়নি");

  const newActive = cat.is_active === 1 ? 0 : 1;

  await db
    .update(categories)
    .set({
      is_active: newActive,
      updated_at: now,
    })
    .where(eq(categories.id, id));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: newActive === 1 ? "CATEGORY_ACTIVATED" : "CATEGORY_DEACTIVATED",
    record_type: "category",
    record_id: id,
    updated_value: JSON.stringify({ is_active: newActive }),
    created_at: now,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/properties");
}

/**
 * Add a new area
 */
export async function adminAddAreaAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const nameBn = String(formData.get("name_bn") || "").trim();
  const nameEn = String(formData.get("name_en") || "").trim();
  const upazila = String(formData.get("upazila") || "Chattogram").trim();
  const district = String(formData.get("district") || "Chattogram").trim();
  const division = String(formData.get("division") || "Chattogram").trim();

  if (!nameBn || !nameEn) {
    throw new Error("এলাকার বাংলা ও ইংরেজি নাম আবশ্যক");
  }

  const slug = nameEn.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");

  await db.insert(areas).values({
    id: slug,
    name_bn: nameBn,
    name_en: nameEn,
    upazila,
    district,
    division,
    is_active: 1,
    created_at: now,
    updated_at: now,
  });

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "AREA_CREATED",
    record_type: "area",
    record_id: slug,
    updated_value: JSON.stringify({ name_bn: nameBn, name_en: nameEn, upazila }),
    created_at: now,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/properties");
}

/**
 * Rename an existing area
 */
export async function adminRenameAreaAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const id = String(formData.get("id") || "");
  const nameBn = String(formData.get("name_bn") || "").trim();
  const nameEn = String(formData.get("name_en") || "").trim();
  const upazila = String(formData.get("upazila") || "").trim();

  if (!id || !nameBn || !nameEn) {
    throw new Error("এলাকা আইডি ও নাম আবশ্যক");
  }

  const updates: Record<string, any> = {
    name_bn: nameBn,
    name_en: nameEn,
    updated_at: now,
  };
  if (upazila) updates.upazila = upazila;

  await db.update(areas).set(updates).where(eq(areas.id, id));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "AREA_RENAMED",
    record_type: "area",
    record_id: id,
    updated_value: JSON.stringify(updates),
    created_at: now,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/properties");
}

/**
 * Toggle area activation (Never hard-delete)
 */
export async function adminToggleAreaAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  const db = await getDb();
  const now = Date.now();

  const id = String(formData.get("id") || "");
  const areaRow = await db.select().from(areas).where(eq(areas.id, id)).get();
  if (!areaRow) throw new Error("এলাকা পাওয়া যায়নি");

  const newActive = areaRow.is_active === 1 ? 0 : 1;

  await db
    .update(areas)
    .set({
      is_active: newActive,
      updated_at: now,
    })
    .where(eq(areas.id, id));

  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: newActive === 1 ? "AREA_ACTIVATED" : "AREA_DEACTIVATED",
    record_type: "area",
    record_id: id,
    updated_value: JSON.stringify({ is_active: newActive }),
    created_at: now,
  });

  revalidatePath("/admin/settings");
  revalidatePath("/properties");
}
