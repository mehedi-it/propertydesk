import { cache } from "react";
import { eq, and, desc } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { siteContent, auditLogs, settings } from "@/db/schema";
import { CONTENT_REGISTRY, getRegistryItem, ContentRegistryItem } from "./registry";
import { getLang } from "@/lib/i18n/server";

interface ContentCacheEntry {
  value: string;
  expiresAt: number;
}

const contentCache = new Map<string, ContentCacheEntry>();
const CACHE_TTL_MS = 60 * 1000; // 60 seconds
let allContentLoadedAt = 0;

export function clearContentCache(): void {
  contentCache.clear();
  allContentLoadedAt = 0;
}

export async function prewarmContentCache(): Promise<void> {
  const now = Date.now();
  if (now - allContentLoadedAt < CACHE_TTL_MS) return;

  try {
    const db = await getDb();
    const rows = await db
      .select({ key: siteContent.key, lang: siteContent.lang, value: siteContent.value })
      .from(siteContent)
      .all();

    for (const r of rows) {
      if (r.value && typeof r.value === "string" && r.value.trim() !== "") {
        contentCache.set(`${r.key}:${r.lang}`, { value: r.value, expiresAt: now + CACHE_TTL_MS });
      }
    }
    allContentLoadedAt = now;
  } catch (_err) {
    // Fail silently
  }
}

/**
 * Validates placeholders for SMS templates or formatted strings.
 */
export function validatePlaceholders(
  text: string,
  allowedPlaceholders?: string[]
): { valid: boolean; invalidPlaceholder?: string } {
  if (!allowedPlaceholders || allowedPlaceholders.length === 0) {
    return { valid: true };
  }

  const matches = text.match(/\{[a-zA-Z0-9_]+\}/g) || [];
  for (const m of matches) {
    if (!allowedPlaceholders.includes(m)) {
      return { valid: false, invalidPlaceholder: m };
    }
  }

  return { valid: true };
}

/**
 * Returns content value for a given key and language.
 * Falls back to registry default, with 60-second in-memory cache and per-request cache().
 * Fails silently to defaults during build or transient DB failures.
 */
export const getContent = cache(async (key: string, lang?: "bn" | "en"): Promise<string> => {
  const activeLang = lang || (await getLang());
  const otherLang: "bn" | "en" = activeLang === "en" ? "bn" : "en";
  const item = getRegistryItem(key);
  const fallbackDefault = item
    ? activeLang === "en"
      ? (item.defaultEn || item.defaultBn || "")
      : (item.defaultBn || item.defaultEn || "")
    : "";

  const cacheKey = `${key}:${activeLang}`;
  const now = Date.now();
  
  // Try fast in-memory cache first
  const cached = contentCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  // Pre-warm table in single bulk query if cache is empty or expired
  await prewarmContentCache();
  const prewarmed = contentCache.get(cacheKey);
  if (prewarmed && prewarmed.expiresAt > now) {
    return prewarmed.value;
  }

  try {
    const db = await getDb();

    // 1. Check site_content table for requested language
    const row = await db
      .select({ value: siteContent.value })
      .from(siteContent)
      .where(and(eq(siteContent.key, key), eq(siteContent.lang, activeLang)))
      .get();

    if (row && typeof row.value === "string" && row.value.trim() !== "") {
      contentCache.set(cacheKey, { value: row.value, expiresAt: now + CACHE_TTL_MS });
      return row.value;
    }

    // 2. Registry default for the requested language (prioritize target language over cross-language DB fallback)
    const langDefault = item ? (activeLang === "en" ? item.defaultEn : item.defaultBn) : "";
    if (langDefault && langDefault.trim() !== "") {
      contentCache.set(cacheKey, { value: langDefault, expiresAt: now + CACHE_TTL_MS });
      return langDefault;
    }

    // 3. Fallback to other language in site_content table
    const otherRow = await db
      .select({ value: siteContent.value })
      .from(siteContent)
      .where(and(eq(siteContent.key, key), eq(siteContent.lang, otherLang)))
      .get();

    if (otherRow && typeof otherRow.value === "string" && otherRow.value.trim() !== "") {
      contentCache.set(cacheKey, { value: otherRow.value, expiresAt: now + CACHE_TTL_MS });
      return otherRow.value;
    }

    // 4. Migration fallback: check settings table for legacy content
    const legacyRow = await db
      .select({ value: settings.value })
      .from(settings)
      .where(eq(settings.key, key))
      .get();

    if (legacyRow && typeof legacyRow.value === "string" && legacyRow.value.trim() !== "") {
      contentCache.set(cacheKey, { value: legacyRow.value, expiresAt: now + CACHE_TTL_MS });
      return legacyRow.value;
    }

    // 5. Registry default (defaultEn / defaultBn)
    if (fallbackDefault) {
      contentCache.set(cacheKey, { value: fallbackDefault, expiresAt: now + CACHE_TTL_MS });
      return fallbackDefault;
    }

    // 6. Empty string & dev warning
    if (process.env.NODE_ENV === "development") {
      console.warn(`[content] Missing content for key: "${key}" (lang: ${activeLang})`);
    }
    contentCache.set(cacheKey, { value: "", expiresAt: now + CACHE_TTL_MS });
    return "";
  } catch (_err) {
    // Silent fallback to avoid build time or uninitialized D1 crashes
    return fallbackDefault || "";
  }
});

/**
 * Reads all registry items for a page with database values populated.
 */
export async function getPageContent(
  page: string,
  lang: "bn" | "en" = "bn"
): Promise<Record<string, string>> {
  const items = Object.values(CONTENT_REGISTRY).filter((it) => it.page === page);
  const result: Record<string, string> = {};

  await Promise.all(
    items.map(async (item) => {
      result[item.key] = await getContent(item.key, lang);
    })
  );

  return result;
}

/**
 * Updates a content key, validates constraints, logs audit, and clears cache.
 */
export async function updateContent(
  key: string,
  lang: "bn" | "en",
  newValue: string,
  adminUserId: string
): Promise<void> {
  const item = getRegistryItem(key);
  if (!item) {
    throw new Error(`অজানা কনটেন্ট কি (Unknown content key): ${key}`);
  }

  const trimmed = newValue.trim();

  // Validate length
  if (item.maxLength && trimmed.length > item.maxLength) {
    throw new Error(
      `'${item.label}' এর দৈর্ঘ্য অনুমোদিত সীমার বেশি (সর্বোচ্চ ${item.maxLength} অক্ষর, বর্তমান ${trimmed.length} অক্ষর)`
    );
  }

  // Validate placeholders
  const placeholderCheck = validatePlaceholders(trimmed, item.allowedPlaceholders);
  if (!placeholderCheck.valid) {
    throw new Error(
      `অননুমোদিত প্লেসহোল্ডার ব্যবহৃত হয়েছে: '${placeholderCheck.invalidPlaceholder}'। অনুমোদিত প্লেসহোল্ডার: ${item.allowedPlaceholders?.join(", ")}`
    );
  }

  const db = await getDb();
  const now = Date.now();

  // Get previous value for audit logging
  const prevRow = await db
    .select({ value: siteContent.value })
    .from(siteContent)
    .where(and(eq(siteContent.key, key), eq(siteContent.lang, lang)))
    .get();

  const prevValue = prevRow ? prevRow.value : null;

  // Insert or replace
  await db
    .insert(siteContent)
    .values({
      key,
      lang,
      value: trimmed,
      updated_by: adminUserId,
      updated_at: now,
    })
    .onConflictDoUpdate({
      target: [siteContent.key, siteContent.lang],
      set: {
        value: trimmed,
        updated_by: adminUserId,
        updated_at: now,
      },
    });

  // Write audit log
  await db.insert(auditLogs).values({
    id: `audit_cnt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    user_id: adminUserId,
    action: "update_content",
    record_type: "site_content",
    record_id: `${key}:${lang}`,
    previous_value: JSON.stringify({ value: prevValue }),
    updated_value: JSON.stringify({ value: trimmed }),
    created_at: now,
  });

  clearContentCache();
}

/**
 * Gets the last 10 audit history entries for a content key.
 */
export async function getContentHistory(key: string, lang: "bn" | "en" = "bn", limit = 10) {
  try {
    const db = await getDb();
    const recordId = `${key}:${lang}`;

    const rows = await db
      .select({
        id: auditLogs.id,
        user_id: auditLogs.user_id,
        action: auditLogs.action,
        previous_value: auditLogs.previous_value,
        updated_value: auditLogs.updated_value,
        created_at: auditLogs.created_at,
      })
      .from(auditLogs)
      .where(and(eq(auditLogs.record_type, "site_content"), eq(auditLogs.record_id, recordId)))
      .orderBy(desc(auditLogs.created_at))
      .limit(limit);

    return rows.map((r) => {
      let prev = "";
      let updated = "";
      try {
        prev = JSON.parse(r.previous_value || "{}").value || "";
      } catch {
        prev = r.previous_value || "";
      }
      try {
        updated = JSON.parse(r.updated_value || "{}").value || "";
      } catch {
        updated = r.updated_value || "";
      }
      return {
        id: r.id,
        userId: r.user_id,
        previousValue: prev,
        updatedValue: updated,
        createdAt: r.created_at,
      };
    });
  } catch {
    return [];
  }
}

/**
 * Restores a historical value from an audit log entry.
 */
export async function restoreContentFromAudit(
  auditId: string,
  adminUserId: string
): Promise<void> {
  const db = await getDb();
  const log = await db
    .select()
    .from(auditLogs)
    .where(eq(auditLogs.id, auditId))
    .get();

  if (!log || log.record_type !== "site_content") {
    throw new Error("অডিট রেকর্ড পাওয়া যায়নি");
  }

  const [key, langRaw] = log.record_id.split(":");
  const lang = (langRaw === "en" ? "en" : "bn") as "bn" | "en";

  let valToRestore = "";
  try {
    valToRestore = JSON.parse(log.previous_value || "{}").value || "";
  } catch {
    valToRestore = log.previous_value || "";
  }

  if (!valToRestore) {
    const item = getRegistryItem(key);
    valToRestore = item ? (lang === "en" && item.defaultEn ? item.defaultEn : item.defaultBn) : "";
  }

  await updateContent(key, lang, valToRestore, adminUserId);
}

