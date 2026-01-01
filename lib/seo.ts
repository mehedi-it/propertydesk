/**
 * PropertyDesk SEO Metadata & URL Alternates Generator
 */

import { stripLangPrefix } from "@/lib/i18n/href";

export const APP_BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://propertydesk.propertydesk.workers.dev";

export interface AlternatesResult {
  canonical: string;
  languages: {
    bn: string;
    en: string;
    "x-default": string;
  };
}

/**
 * Builds canonical URL and hreflang alternates for a given public path and language.
 * Bangla is at root URL, English is at /en/<path>.
 */
export function buildAlternates(rawPath: string, lang: "bn" | "en"): AlternatesResult {
  const cleanPath = stripLangPrefix(rawPath || "/");
  const normalizedPath = cleanPath === "/" ? "" : cleanPath.startsWith("/") ? cleanPath : `/${cleanPath}`;

  const bnUrl = `${APP_BASE_URL}${normalizedPath || "/"}`;
  const enUrl = `${APP_BASE_URL}/en${normalizedPath}`;

  const canonical = lang === "en" ? enUrl : bnUrl;

  return {
    canonical,
    languages: {
      bn: bnUrl,
      en: enUrl,
      "x-default": bnUrl,
    },
  };
}

export function buildOpenGraph(
  rawPath: string,
  lang: "bn" | "en",
  title: string,
  description: string
) {
  const alternates = buildAlternates(rawPath, lang);
  return {
    title,
    description,
    url: alternates.canonical,
    siteName: "PropertyDesk",
    locale: lang === "en" ? "en_US" : "bn_BD",
    alternateLocale: lang === "en" ? ["bn_BD"] : ["en_US"],
    type: "website",
  };
}

