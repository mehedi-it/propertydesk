import type { Locale } from "./i18n/shared";

export const ENUM_LABELS: Record<string, { en: string; bn: string }> = {
  // Roles
  buyer: { en: "Buyer", bn: "ক্রেতা" },
  seller: { en: "Seller", bn: "বিক্রেতা" },
  agent: { en: "Agent", bn: "এজেন্ট" },
  developer: { en: "Developer", bn: "ডেভেলপার" },
  admin: { en: "Admin", bn: "অ্যাডমিন" },

  // Account / Verification / Property Statuses
  pending: { en: "Pending", bn: "বিবেচনাধীন" },
  pending_verification: { en: "Pending Verification", bn: "অনুমোদনের অপেক্ষায়" },
  approved: { en: "Approved", bn: "অনুমোদিত" },
  rejected: { en: "Rejected", bn: "বাতিল" },
  suspended: { en: "Suspended", bn: "স্থগিত" },
  deactivated: { en: "Deactivated", bn: "নিষ্ক্রিয়" },
  active: { en: "Active", bn: "সক্রিয়" },
  inactive: { en: "Inactive", bn: "নিষ্ক্রিয়" },
  verified: { en: "Verified", bn: "যাচাইকৃত" },
  unverified: { en: "Unverified", bn: "অযাচাইকৃত" },
  closed: { en: "Closed", bn: "বন্ধ" },
  completed: { en: "Completed", bn: "সম্পন্ন" },
  cancelled: { en: "Cancelled", bn: "বাতিল" },
  confirmed: { en: "Confirmed", bn: "নিশ্চিত" },

  // Units
  katha: { en: "Katha", bn: "কাঠা" },
  bigha: { en: "Bigha", bn: "বিঘা" },
  decimal: { en: "Decimal", bn: "শতাংশ" },
  shatak: { en: "Shatak", bn: "শতক" },
  shotok: { en: "Shatak", bn: "শতক" },
  sqft: { en: "Sq. Ft.", bn: "বর্গফুট" },
  square_feet: { en: "Sq. Ft.", bn: "বর্গফুট" },
  sq_ft: { en: "Sq. Ft.", bn: "বর্গফুট" },
  sqm: { en: "Sq. M.", bn: "বর্গমিটার" },
  square_meter: { en: "Sq. M.", bn: "বর্গমিটার" },
  sq_m: { en: "Sq. M.", bn: "বর্গমিটার" },
  acre: { en: "Acre", bn: "একর" },
  ganda: { en: "Ganda", bn: "গন্ডা" },
  kora: { en: "Kora", bn: "কড়া" },
  kranti: { en: "Kranti", bn: "ক্রান্তি" },
  "কাঠা": { en: "Katha", bn: "কাঠা" },
  "বিঘা": { en: "Bigha", bn: "বিঘা" },
  "শতাংশ": { en: "Decimal", bn: "শতাংশ" },
  "শতক": { en: "Shatak", bn: "শতক" },
  "বর্গফুট": { en: "Sq. Ft.", bn: "বর্গফুট" },
  "বর্গফিট": { en: "Sq. Ft.", bn: "বর্গফিট" },
  "বর্গমিটার": { en: "Sq. M.", bn: "বর্গমিটার" },
  "একর": { en: "Acre", bn: "একর" },
  "গন্ডা": { en: "Ganda", bn: "গন্ডা" },
  "কড়া": { en: "Kora", bn: "কড়া" },
  "ক্রান্তি": { en: "Kranti", bn: "ক্রান্তি" },

  // Price types
  total: { en: "Total Price", bn: "সর্বমোট মূল্য" },
  per_unit: { en: "Per Unit", bn: "প্রতি একক" },
  fixed: { en: "Fixed Price", bn: "নির্দিষ্ট মূল্য" },
  negotiable: { en: "Negotiable", bn: "আলোচনা সাপেক্ষ" },

  // Categories
  land: { en: "Land", bn: "জমি" },
  residential_plot: { en: "Residential Plot", bn: "আবাসিক প্লট" },
  commercial_plot: { en: "Commercial Plot", bn: "বাণিজ্যিক প্লট" },
  flat: { en: "Flat / Apartment", bn: "ফ্ল্যাট / অ্যাপার্টমেন্ট" },
  apartment: { en: "Flat / Apartment", bn: "ফ্ল্যাট / অ্যাপার্টমেন্ট" },
  commercial_building: { en: "Commercial Building", bn: "বাণিজ্যিক ভবন" },
  development_land: { en: "Development Land (JV)", bn: "ডেভেলপমেন্ট জমি (JV)" },
  development: { en: "Development Land (JV)", bn: "ডেভেলপমেন্ট জমি (JV)" },
};

/**
 * Translates an enum or status code to human-readable label based on language.
 * Keeps underlying DB value untouched; translates strictly on display.
 */
export function getEnumLabel(val: string | null | undefined, lang: Locale = "bn"): string {
  if (!val) return "";
  const rawKey = String(val).trim();
  if (ENUM_LABELS[rawKey]) {
    return lang === "en" ? ENUM_LABELS[rawKey].en : ENUM_LABELS[rawKey].bn;
  }
  const key = rawKey.toLowerCase().replace(/[-\s.]+/g, "_");
  if (ENUM_LABELS[key]) {
    return lang === "en" ? ENUM_LABELS[key].en : ENUM_LABELS[key].bn;
  }
  return String(val);
}

/**
 * Translates a size/area unit code (e.g. "katha", "sqft", "decimal") to human-readable label.
 */
export function getUnitLabel(val: string | null | undefined, lang: Locale = "bn"): string {
  if (!val) return "";
  const rawKey = String(val).trim();
  if (ENUM_LABELS[rawKey]) {
    return lang === "en" ? ENUM_LABELS[rawKey].en : ENUM_LABELS[rawKey].bn;
  }
  const key = rawKey.toLowerCase().replace(/[-\s.]+/g, "_");
  if (ENUM_LABELS[key]) {
    return lang === "en" ? ENUM_LABELS[key].en : ENUM_LABELS[key].bn;
  }
  return String(val);
}

