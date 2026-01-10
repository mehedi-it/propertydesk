import { cache } from "react";
import { getAllSettings } from "@/lib/settings";
import type { Locale } from "@/lib/i18n/shared";

export interface SiteBranding {
  titleBn: string;
  titleEn: string;
  taglineBn: string;
  taglineEn: string;
}

export const DEFAULT_BRANDING: SiteBranding = {
  titleBn: "প্রপার্টিডেস্ক",
  titleEn: "PropertyDesk",
  taglineBn: "প্রপার্টি ক্রয়-বিক্রয় ও হস্তান্তরের সমন্বিত প্ল্যাটফর্ম।",
  taglineEn: "An integrated platform for property buying, selling, and handover.",
};

/**
 * Returns the active site branding (titles & taglines) from D1 settings
 * with sensible fallbacks. Memoized per-request with React cache().
 */
export const getSiteBranding = cache(async (): Promise<SiteBranding> => {
  try {
    const all = await getAllSettings();
    return {
      titleBn: all.site_title_bn?.trim() || DEFAULT_BRANDING.titleBn,
      titleEn: all.site_title_en?.trim() || DEFAULT_BRANDING.titleEn,
      taglineBn: all.site_tagline_bn?.trim() || DEFAULT_BRANDING.taglineBn,
      taglineEn: all.site_tagline_en?.trim() || DEFAULT_BRANDING.taglineEn,
    };
  } catch (err) {
    console.warn("[getSiteBranding] Failed to read settings, using default branding:", err);
    return DEFAULT_BRANDING;
  }
});

/**
 * Helper to get localized site title for a given locale
 */
export function getLocalizedSiteTitle(branding: SiteBranding, locale: Locale = "bn"): string {
  return locale === "en" ? branding.titleEn : branding.titleBn;
}

/**
 * Helper to get localized site tagline for a given locale
 */
export function getLocalizedSiteTagline(branding: SiteBranding, locale: Locale = "bn"): string {
  return locale === "en" ? branding.taglineEn : branding.taglineBn;
}

/**
 * Helper to get the full formatted title (e.g. "PropertyDesk — Chattogram Real Estate Exchange")
 */
export function getFullSiteTitle(branding: SiteBranding, locale: Locale = "bn"): string {
  const title = getLocalizedSiteTitle(branding, locale);
  const tagline = getLocalizedSiteTagline(branding, locale);
  return tagline ? `${title} — ${tagline}` : title;
}
