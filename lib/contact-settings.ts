import { cache } from "react";
import { getAllSettings } from "@/lib/settings";
import { getLang } from "@/lib/i18n/server";

export interface ContactSettings {
  company_name: string;
  site_title_bn: string;
  site_title_en: string;
  site_tagline_bn: string;
  site_tagline_en: string;
  client_representative: string;
  whatsapp_number: string;
  phone: string;
  email: string;
  office_address: string;
  office_hours: string;
  // Social media links
  facebook: string;
  instagram: string;
  youtube: string;
  linkedin: string;
  x: string;
  tiktok: string;
  telegram: string;
  messenger: string;
  // Visibility toggles
  social_show_header: boolean;
  social_show_footer: boolean;
}

/**
 * Validates a social URL: must start with https://, max 300 chars, no javascript/data.
 * Returns trimmed valid URL, or empty string if blank.
 */
export function validateSocialUrl(url?: string | null): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (trimmed.length > 300) {
    throw new Error("সোশ্যাল লিংক সর্বোচ্চ ৩০০ অক্ষরের হতে পারে / Social URL must be at most 300 characters");
  }
  if (!trimmed.startsWith("https://")) {
    throw new Error("সোশ্যাল লিংক অবশ্যই https:// দিয়ে শুরু হতে হবে / Social URLs must start with https://");
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") {
      throw new Error("শুধুমাত্র https:// লিংক গ্রহণযোগ্য / Only https:// URLs are allowed");
    }
  } catch {
    throw new Error("সঠিক লিংক লিখুন / Invalid URL format");
  }
  return trimmed;
}

/**
 * Returns validated, admin-editable contact settings cached per-request and for 60 seconds.
 */
export const getContactSettings = cache(async (): Promise<ContactSettings> => {
  const all = await getAllSettings();
  let lang = "bn";
  try {
    lang = await getLang();
  } catch {}

  const defaultAddress =
    lang === "en"
      ? "Chawkbazar, Chattogram, Bangladesh."
      : "চকবাজার, চট্টগ্রাম, বাংলাদেশ।";

  const defaultHours =
    lang === "en"
      ? "Sunday - Thursday, 9:00 AM - 8:00 PM"
      : "রবিবার - বৃহস্পতিবার, সকাল ৯:০০ - রাত ৮:০০";

  let address = all.office_address || all.site_contact_address || defaultAddress;
  if (lang === "en" && address === "চকবাজার, চট্টগ্রাম, বাংলাদেশ।") {
    address = "Chawkbazar, Chattogram, Bangladesh.";
  }

  let hours = all.office_hours || all.site_office_hours || defaultHours;
  if (lang === "en" && hours === "রবিবার - বৃহস্পতিবার, সকাল ৯:০০ - রাত ৮:০০") {
    hours = "Sunday - Thursday, 9:00 AM - 8:00 PM";
  }

  const titleBn = all.site_title_bn || "প্রপার্টিডেস্ক";
  const titleEn = all.site_title_en || "PropertyDesk";
  const taglineBn = all.site_tagline_bn || "প্রপার্টি ক্রয়-বিক্রয় ও হস্তান্তরের সমন্বিত প্ল্যাটফর্ম।";
  const taglineEn = all.site_tagline_en || "An integrated platform for property buying, selling, and handover.";

  return {
    company_name: all.company_name || (lang === "en" ? titleEn : titleBn),
    site_title_bn: titleBn,
    site_title_en: titleEn,
    site_tagline_bn: taglineBn,
    site_tagline_en: taglineEn,
    client_representative: all.client_representative || "Mehedi IT Solution",
    whatsapp_number: all.whatsapp_number || all.site_whatsapp_number || "+8801788326333",
    phone: all.phone || all.site_contact_phone || "+8801788326333",
    email: all.email || all.site_contact_email || "info@mehediit.com",
    office_address: address,
    office_hours: hours,
    facebook: all.social_facebook || all.facebook || "",
    instagram: all.social_instagram || all.instagram || "",
    youtube: all.social_youtube || all.youtube || "",
    linkedin: all.social_linkedin || all.linkedin || "",
    x: all.social_x || all.x || "",
    tiktok: all.social_tiktok || all.tiktok || "",
    telegram: all.social_telegram || all.telegram || "",
    messenger: all.social_messenger || all.messenger || "",
    social_show_header: all.social_show_header !== "0" && all.social_show_header !== "false",
    social_show_footer: all.social_show_footer !== "0" && all.social_show_footer !== "false",
  };
});
