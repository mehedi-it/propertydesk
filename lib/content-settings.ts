import { cache } from "react";
import { getContent } from "@/lib/content/service";
import type { Locale } from "@/lib/i18n/shared";
import { SiteContentSettings, DEFAULT_SITE_CONTENT } from "./content-settings-types";

export { type SiteContentSettings, DEFAULT_SITE_CONTENT };

/**
 * Returns all site copy & CMS settings with fallback to defaults for the given language.
 * Memoized per-request with React cache().
 */
export const getContentSettings = cache(async (lang: Locale = "bn"): Promise<SiteContentSettings> => {
  const result: Record<string, string> = {};

  await Promise.all(
    Object.keys(DEFAULT_SITE_CONTENT).map(async (key) => {
      result[key] = await getContent(key, lang);
    })
  );

  return result as unknown as SiteContentSettings;
});
