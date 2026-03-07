import { toBengaliDigits } from "@/lib/format";

/**
 * PropertyDesk Property Visibility Serializers
 * Strictly enforces Section 5.3 of SRS.
 * 
 * Hard Rules:
 * 1. Property images only on admin screens; no image anywhere else.
 * 2. Public title is always auto-generated: "[Category], [Size] [Unit], [Area]".
 * 3. ALWAYS_PRIVATE fields never reach public, buyer, seller, agent or developer views.
 * 4. Percentage note is admin-only.
 */

export const ALWAYS_PRIVATE = [
  "property title",
  "owner name and mobile",
  "alternative contact",
  "full address/block/road/sector",
  "bottom/final price",
  "agent percentage note",
  "company internal info",
  "legal documents and personal documents",
  "admin notes",
  "negotiation notes",
  "listing agent",
  "source company",
  "all images",
  // Technical identifiers matching the above:
  "private_title",
  "owner_name",
  "owner_mobile",
  "owner_user_id",
  "alternative_contact",
  "full_address",
  "block",
  "road_no",
  "sector",
  "bottom_price",
  "percentage_note",
  "company_internal_info",
  "legal_documents",
  "personal_documents",
  "admin_notes",
  "admin_feedback",
  "rejection_reason",
  "negotiation_notes",
  "listing_agent_id",
  "source_company",
  "images",
] as const;

export const ADMIN_APPROVABLE = [
  "property ID (always public)",
  "category and general features",
  "general location (division/district/upazila/area)",
  "asking price (with price type and negotiable)",
  "size and unit",
  "description",
  "road width",
  "facing",
  "corner",
  "condition",
  "utilities",
  "verification badge",
  // Technical keys matching the above:
  "display_id",
  "category",
  "location",
  "price",
  "size",
  "description",
  "road_width",
  "facing",
  "corner",
  "condition",
  "utilities",
  "verification_badge",
] as const;

export type PublicFieldKey =
  | "display_id"
  | "category"
  | "location"
  | "price"
  | "size"
  | "description"
  | "road_width"
  | "facing"
  | "corner"
  | "condition"
  | "utilities"
  | "verification_badge";

export const CATEGORY_LOCALES: Record<string, { en: string; bn: string }> = {
  "land": { en: "Land", bn: "জমি" },
  "plot": { en: "Plot", bn: "প্লট" },
  "residential-plot": { en: "Residential Plot", bn: "আবাসিক প্লট" },
  "residential_plot": { en: "Residential Plot", bn: "আবাসিক প্লট" },
  "commercial-plot": { en: "Commercial Plot", bn: "বাণিজ্যিক প্লট" },
  "commercial_plot": { en: "Commercial Plot", bn: "বাণিজ্যিক প্লট" },
  "flat": { en: "Flat / Apartment", bn: "ফ্ল্যাট / অ্যাপার্টমেন্ট" },
  "apartment": { en: "Flat / Apartment", bn: "ফ্ল্যাট / অ্যাপার্টমেন্ট" },
  "flat_apartment": { en: "Flat / Apartment", bn: "ফ্ল্যাট / অ্যাপার্টমেন্ট" },
  "residential_apartment": { en: "Residential Apartment", bn: "আবাসিক অ্যাপার্টমেন্ট" },
  "residential-building": { en: "Residential Building", bn: "আবাসিক ভবন" },
  "residential_building": { en: "Residential Building", bn: "আবাসিক ভবন" },
  "commercial-building": { en: "Commercial Building", bn: "বাণিজ্যিক ভবন" },
  "commercial_building": { en: "Commercial Building", bn: "বাণিজ্যিক ভবন" },
  "building": { en: "Building", bn: "ভবন" },
  "development-land": { en: "Land for Development (JV)", bn: "উন্নয়ন উপযোগী জমি (JV)" },
  "development_land": { en: "Land for Development (JV)", bn: "উন্নয়ন উপযোগী জমি (JV)" },
  "developer-project": { en: "Developer Project", bn: "ডেভেলপার প্রকল্প" },
  "developer_project": { en: "Developer Project", bn: "ডেভেলপার প্রকল্প" },
  "development": { en: "Land for Development (JV)", bn: "উন্নয়ন উপযোগী জমি (JV)" },
  "other": { en: "Other", bn: "অন্যান্য" },
  "others": { en: "Others", bn: "অন্যান্য" },
  "জমি": { en: "Land", bn: "জমি" },
  "প্লট": { en: "Plot", bn: "প্লট" },
  "আবাসিক প্লট": { en: "Residential Plot", bn: "আবাসিক প্লট" },
  "বাণিজ্যিক প্লট": { en: "Commercial Plot", bn: "বাণিজ্যিক প্লট" },
  "ফ্ল্যাট / অ্যাপার্টমেন্ট": { en: "Flat / Apartment", bn: "ফ্ল্যাট / অ্যাপার্টমেন্ট" },
  "ফ্ল্যাট": { en: "Flat / Apartment", bn: "ফ্ল্যাট / অ্যাপার্টমেন্ট" },
  "অ্যাপার্টমেন্ট": { en: "Flat / Apartment", bn: "ফ্ল্যাট / অ্যাপার্টমেন্ট" },
  "আবাসিক ভবন": { en: "Residential Building", bn: "আবাসিক ভবন" },
  "বাণিজ্যিক ভবন": { en: "Commercial Building", bn: "বাণিজ্যিক ভবন" },
  "ভবন": { en: "Building", bn: "ভবন" },
  "উন্নয়ন উপযোগী জমি (JV)": { en: "Land for Development (JV)", bn: "উন্নয়ন উপযোগী জমি (JV)" },
  "ডেভেলপার প্রকল্প": { en: "Developer Project", bn: "ডেভেলপার প্রকল্প" },
  "অন্যান্য": { en: "Other", bn: "অন্যান্য" },
};

export const UNIT_LOCALES: Record<string, { en: string; bn: string }> = {
  katha: { en: "Katha", bn: "কাঠা" },
  bigha: { en: "Bigha", bn: "বিঘা" },
  decimal: { en: "Decimal", bn: "শতাংশ" },
  shatak: { en: "Shatak", bn: "শতক" },
  sqft: { en: "Sq. Ft.", bn: "বর্গফুট" },
  sqm: { en: "Sq. M.", bn: "বর্গমিটার" },
  square_feet: { en: "Sq. Ft.", bn: "বর্গফুট" },
  "কাঠা": { en: "Katha", bn: "কাঠা" },
  "বিঘা": { en: "Bigha", bn: "বিঘা" },
  "শতাংশ": { en: "Decimal", bn: "শতাংশ" },
  "শতক": { en: "Shatak", bn: "শতক" },
  "বর্গফুট": { en: "Sq. Ft.", bn: "বর্গফুট" },
  "বর্গমিটার": { en: "Sq. M.", bn: "বর্গমিটার" },
};

/**
 * Standard auto-generated public card label: "[Category], [Size] [Unit], [Area]"
 */
export function formatPublicTitle(
  categoryName: string,
  sizeValue: number | string,
  sizeUnit: string,
  areaName: string,
  lang: "bn" | "en" = "bn"
): string {
  const cat = (categoryName || (lang === "en" ? "Property" : "প্রপার্টি")).trim();
  const unit = (sizeUnit || (lang === "en" ? "Sq. Ft." : "বর্গফুট")).trim();
  const area = (areaName || (lang === "en" ? "Chattogram" : "চট্টগ্রাম")).trim();
  const formattedSize = lang === "bn" ? toBengaliDigits(sizeValue) : sizeValue;
  return `${cat}, ${formattedSize} ${unit}, ${area}`;
}

export type PublicProperty = {
  id: string;
  display_id: string;
  title: string; // strictly auto-label: "[Category], [Size] [Unit], [Area]"
  auto_label: string;
  category: string;
  category_name?: string;
  purpose: "sale" | "development";
  division: string;
  district: string;
  upazila: string;
  area: string;
  size_value: number;
  size_unit: string;
  size_sqft: number;
  asking_price: number;
  price_type: "total" | "per_unit";
  negotiable: boolean;
  road_width: number | null;
  facing: string | null;
  corner: boolean;
  condition: string | null;
  utilities: string | null;
  verification_status: "verified" | "unverified";
  description: string | null;
  created_at: number;
  updated_at: number;
  extra_features?: Record<string, string>;
};

export type OwnerProperty = {
  id: string;
  display_id: string;
  title: string;
  auto_label: string;
  private_title?: string | null;
  status: string;
  purpose: "sale" | "development";
  category: string;
  category_id: string;
  division: string;
  district: string;
  upazila: string;
  area: string;
  area_id?: string | null;
  block?: string | null;
  road_no?: string | null;
  sector?: string | null;
  full_address?: string | null;
  size_value: number;
  size_unit: string;
  size_sqft: number;
  asking_price: number;
  price_type: "total" | "per_unit";
  negotiable: boolean;
  bottom_price?: number | null;
  road_width?: number | null;
  facing?: string | null;
  corner: boolean;
  condition?: string | null;
  utilities?: string | null;
  legal_status?: string | null;
  verification_status: string;
  description?: string | null;
  admin_feedback?: string | null;
  rejection_reason?: string | null;
  created_at: number;
  updated_at: number;
  category_details?: Record<string, any>;
  field_values?: Array<{ field_name: string; field_value: string; is_private: number }>;
};

export type AdminFollowupEntry = {
  at: string;
  by: string;
  note: string;
  next_date?: string | null;
  status?: "pending" | "contacted" | "completed";
};

export type AdminCrmData = {
  next_followup_date: string | null;
  followup_status: "pending" | "contacted" | "completed";
  source_company?: string | null;
  history: AdminFollowupEntry[];
};

export type AdminProperty = OwnerProperty & {
  owner_user_id: string;
  submitted_by_user_id: string;
  owner_name?: string | null;
  owner_mobile?: string | null;
  owner_email?: string | null;
  owner_role?: string | null;
  listing_agent_id?: string | null;
  source_company?: string | null;
  percentage_note?: string | null;
  admin_crm?: AdminCrmData | null;
  public_fields: string[];
  deleted_at?: number | null;
  images?: Array<{
    id: string;
    r2_key: string;
    file_name: string | null;
    mime_type: string | null;
    size_bytes: number | null;
    is_cover: number;
    sort_order: number;
  }>;
};

/**
 * Serializes raw DB property to public view.
 * Uses an EXPLICIT ALLOW-LIST only. Never deletes fields from a full object.
 * Guaranteed to NEVER output:
 * - title (only auto_label formatted as "[Category], [Size] [Unit], [Area]")
 * - owner info
 * - full address / block / road / sector
 * - bottom price
 * - percentage note
 * - notes / feedback
 * - documents
 * - images (zero property images outside admin)
 */
export function toPublic(
  prop: any,
  categoryNameOrLang?: string,
  extraApprovedFields?: Record<string, string>,
  langArg?: "bn" | "en"
): PublicProperty {
  let lang: "bn" | "en" = "bn";
  let explicitCategoryName: string | undefined;

  if (categoryNameOrLang === "bn" || categoryNameOrLang === "en") {
    lang = categoryNameOrLang;
  } else {
    explicitCategoryName = categoryNameOrLang;
    if (langArg === "bn" || langArg === "en") {
      lang = langArg;
    }
  }

  // Resolve localized Category Name
  const rawCatKey = String(prop.category_id || prop.category || "").toLowerCase().trim();
  let catName = "";

  if (explicitCategoryName && CATEGORY_LOCALES[explicitCategoryName]) {
    catName = CATEGORY_LOCALES[explicitCategoryName][lang];
  } else if (CATEGORY_LOCALES[rawCatKey]) {
    catName = CATEGORY_LOCALES[rawCatKey][lang];
  } else if (explicitCategoryName) {
    catName = explicitCategoryName;
  } else if (lang === "en" && prop.category_name_en) {
    catName = prop.category_name_en;
  } else if (lang === "bn" && prop.category_name_bn) {
    catName = prop.category_name_bn;
  } else {
    catName = prop.category_name || prop.category || (lang === "en" ? "Property" : "প্রপার্টি");
  }

  // Resolve localized Size Unit
  const rawUnitKey = String(prop.size_unit || "").toLowerCase().trim();
  const resolvedUnit = UNIT_LOCALES[rawUnitKey]
    ? UNIT_LOCALES[rawUnitKey][lang]
    : (prop.size_unit || (lang === "en" ? "Sq. Ft." : "বর্গফুট"));

  const autoTitle = formatPublicTitle(catName, prop.size_value, resolvedUnit, prop.area, lang);

  // Parse public_fields if present to check optional approvable flags
  let approvedSet = new Set<string>([
    "display_id",
    "category",
    "location",
    "price",
    "size",
    "description",
    "road_width",
    "facing",
    "corner",
    "condition",
    "utilities",
    "verification_badge",
  ]);

  if (prop.public_fields) {
    try {
      const parsed = typeof prop.public_fields === "string" ? JSON.parse(prop.public_fields) : prop.public_fields;
      if (Array.isArray(parsed) && parsed.length > 0) {
        approvedSet = new Set(parsed);
      }
    } catch {
      // Keep defaults
    }
  }

  // Sanitize extra_features so NO ALWAYS_PRIVATE keys can ever leak
  const sanitizedFeatures: Record<string, string> = {};
  if (extraApprovedFields) {
    for (const [k, v] of Object.entries(extraApprovedFields)) {
      const lower = k.toLowerCase();
      const isPrivate = ALWAYS_PRIVATE.some((priv) => lower.includes(priv.toLowerCase()));
      if (!isPrivate) {
        sanitizedFeatures[k] = String(v);
      }
    }
  }

  return {
    id: String(prop.id),
    display_id: String(prop.display_id || ""),
    title: autoTitle,
    auto_label: autoTitle,
    category: String(prop.category || ""),
    category_name: catName,
    purpose: prop.purpose === "development" ? "development" : "sale",
    division: String(prop.division || "Chattogram"),
    district: String(prop.district || "Chattogram"),
    upazila: String(prop.upazila || ""),
    area: String(prop.area || ""),
    size_value: Number(prop.size_value || 0),
    size_unit: resolvedUnit,
    size_sqft: Number(prop.size_sqft || 0),
    asking_price: Number(prop.asking_price || 0),
    price_type: prop.price_type === "per_unit" ? "per_unit" : "total",
    negotiable: Boolean(prop.negotiable),
    road_width: approvedSet.has("road_width") ? (prop.road_width ? Number(prop.road_width) : null) : null,
    facing: approvedSet.has("facing") ? (prop.facing || null) : null,
    corner: approvedSet.has("corner") ? Boolean(prop.corner) : false,
    condition: approvedSet.has("condition") ? (prop.condition || null) : null,
    utilities: approvedSet.has("utilities") ? (prop.utilities || null) : null,
    verification_status: prop.verification_status === "verified" ? "verified" : "unverified",
    description: approvedSet.has("description") ? (prop.description || null) : null,
    created_at: Number(prop.created_at || 0),
    updated_at: Number(prop.updated_at || 0),
    ...(Object.keys(sanitizedFeatures).length > 0 ? { extra_features: sanitizedFeatures } : {}),
  };
}

/**
 * Serializes raw DB property to Owner view (Seller or Submitting Agent).
 * Allows viewing submission details, status, admin correction feedback, and own address/bottom_price.
 * Masks internal admin notes, percentage note, and strictly NO images.
 */
export function toOwner(
  prop: any,
  categoryNameOrLang?: string,
  langArg?: "bn" | "en"
): OwnerProperty {
  let lang: "bn" | "en" = "bn";
  let explicitCategoryName: string | undefined;

  if (categoryNameOrLang === "bn" || categoryNameOrLang === "en") {
    lang = categoryNameOrLang;
  } else {
    explicitCategoryName = categoryNameOrLang;
    if (langArg === "bn" || langArg === "en") {
      lang = langArg;
    }
  }

  const rawCatKey = String(prop.category_id || prop.category || "").toLowerCase().trim();
  let catName = "";

  if (explicitCategoryName && CATEGORY_LOCALES[explicitCategoryName]) {
    catName = CATEGORY_LOCALES[explicitCategoryName][lang];
  } else if (CATEGORY_LOCALES[rawCatKey]) {
    catName = CATEGORY_LOCALES[rawCatKey][lang];
  } else if (explicitCategoryName) {
    catName = explicitCategoryName;
  } else {
    catName = prop.category_name || prop.category || (lang === "en" ? "Property" : "প্রপার্টি");
  }

  const rawUnitKey = String(prop.size_unit || "").toLowerCase().trim();
  const resolvedUnit = UNIT_LOCALES[rawUnitKey]
    ? UNIT_LOCALES[rawUnitKey][lang]
    : (prop.size_unit || (lang === "en" ? "Sq. Ft." : "বর্গফুট"));

  const autoTitle = formatPublicTitle(catName, prop.size_value, resolvedUnit, prop.area, lang);

  let categoryDetails: Record<string, any> = {};
  if (prop.category_details) {
    try {
      const parsed = typeof prop.category_details === "string" ? JSON.parse(prop.category_details) : prop.category_details;
      if (parsed && typeof parsed === "object") {
        for (const [k, v] of Object.entries(parsed)) {
          if (!k.startsWith("_admin")) {
            categoryDetails[k] = v;
          }
        }
      }
    } catch {
      categoryDetails = {};
    }
  }

  // Filter out any internal private notes from feedback
  let feedback = prop.admin_feedback || null;
  if (feedback && typeof feedback === "string" && feedback.startsWith("PRIVATE-")) {
    feedback = null;
  }

  return {
    id: String(prop.id),
    display_id: String(prop.display_id || ""),
    title: autoTitle,
    auto_label: autoTitle,
    private_title: null,
    status: String(prop.status || "draft"),
    purpose: prop.purpose === "development" ? "development" : "sale",
    category: String(prop.category || ""),
    category_id: String(prop.category_id || ""),
    division: String(prop.division || "Chattogram"),
    district: String(prop.district || "Chattogram"),
    upazila: String(prop.upazila || ""),
    area: String(prop.area || ""),
    area_id: prop.area_id || null,
    block: null,
    road_no: null,
    sector: null,
    full_address: null,
    size_value: Number(prop.size_value || 0),
    size_unit: String(prop.size_unit || "sqft"),
    size_sqft: Number(prop.size_sqft || 0),
    asking_price: Number(prop.asking_price || 0),
    price_type: prop.price_type === "per_unit" ? "per_unit" : "total",
    negotiable: Boolean(prop.negotiable),
    bottom_price: null,
    road_width: prop.road_width ? Number(prop.road_width) : null,
    facing: prop.facing || null,
    corner: Boolean(prop.corner),
    condition: prop.condition || null,
    utilities: prop.utilities || null,
    legal_status: prop.legal_status || null,
    verification_status: String(prop.verification_status || "unverified"),
    description: prop.description || null,
    admin_feedback: feedback,
    rejection_reason: prop.rejection_reason || null,
    created_at: Number(prop.created_at || 0),
    updated_at: Number(prop.updated_at || 0),
    category_details: categoryDetails,
    field_values: Array.isArray(prop.field_values) ? prop.field_values.filter((f: any) => !f.is_private) : [],
  };
}

/**
 * Serializes raw DB property to Admin view.
 * All fields including private fields, images, documents, and audit data are accessible.
 */
export function toAdmin(prop: any, categoryName?: string): AdminProperty {
  const baseOwner = toOwner(prop, categoryName);

  let publicFields: string[] = [];
  if (prop.public_fields) {
    try {
      publicFields = typeof prop.public_fields === "string" ? JSON.parse(prop.public_fields) : prop.public_fields;
    } catch {
      publicFields = [];
    }
  }

  let rawCategoryDetails: Record<string, any> = {};
  if (prop.category_details) {
    try {
      const parsed = typeof prop.category_details === "string" ? JSON.parse(prop.category_details) : prop.category_details;
      if (parsed && typeof parsed === "object") {
        rawCategoryDetails = parsed;
      }
    } catch {
      rawCategoryDetails = {};
    }
  }

  const adminCrm: AdminCrmData | null = rawCategoryDetails._admin_crm
    ? {
        next_followup_date: rawCategoryDetails._admin_crm.next_followup_date || null,
        followup_status: rawCategoryDetails._admin_crm.followup_status || "pending",
        source_company: rawCategoryDetails._admin_crm.source_company || prop.source_company || null,
        history: Array.isArray(rawCategoryDetails._admin_crm.history) ? rawCategoryDetails._admin_crm.history : [],
      }
    : null;

  return {
    ...baseOwner,
    category_details: rawCategoryDetails,
    private_title: prop.private_title || null,
    block: prop.block || null,
    road_no: prop.road_no || null,
    sector: prop.sector || null,
    full_address: prop.full_address || null,
    bottom_price: prop.bottom_price ? Number(prop.bottom_price) : null,
    admin_feedback: prop.admin_feedback || null,
    owner_user_id: String(prop.owner_user_id || ""),
    submitted_by_user_id: String(prop.submitted_by_user_id || ""),
    owner_name: prop.owner_name || prop.user?.name || null,
    owner_mobile: prop.owner_mobile || prop.user?.mobile || null,
    owner_email: prop.owner_email || prop.user?.email || null,
    owner_role: prop.owner_role || prop.user?.role || null,
    listing_agent_id: prop.listing_agent_id || null,
    source_company: prop.source_company || null,
    percentage_note: prop.percentage_note || null,
    admin_crm: adminCrm,
    public_fields: publicFields,
    deleted_at: prop.deleted_at || null,
    images: Array.isArray(prop.images) ? prop.images : [],
  };
}

