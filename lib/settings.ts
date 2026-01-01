import { cache } from "react";
import { eq, and, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { settings, auditLogs, categories, areas } from "@/db/schema";

interface CacheEntry {
  value: string;
  expiresAt: number;
}

const settingsCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 60 * 1000; // 60 seconds

/**
 * Clears the in-memory settings cache.
 */
export function clearSettingsCache(): void {
  settingsCache.clear();
}

/**
 * Reads a single setting value from the cache or D1 settings table.
 * Caches reads for 60 seconds.
 */
export async function getSetting(key: string, defaultValue = ""): Promise<string> {
  const now = Date.now();
  const cached = settingsCache.get(key);
  if (cached && cached.expiresAt > now) {
    return cached.value;
  }

  try {
    const db = await getDb();
    const row = await db
      .select({ value: settings.value })
      .from(settings)
      .where(and(eq(settings.key, key), isNull(settings.deleted_at)))
      .get();

    const val = row ? row.value : defaultValue;
    settingsCache.set(key, { value: val, expiresAt: now + CACHE_TTL_MS });
    return val;
  } catch (err) {
    console.warn(`[getSetting] Failed to read key '${key}', using fallback:`, err);
    return defaultValue;
  }
}

/**
 * Reads all active settings as a key-value record. Memoized per-request with React cache().
 */
export const getAllSettings = cache(async (): Promise<Record<string, string>> => {
  try {
    const db = await getDb();
    const rows = await db
      .select({ key: settings.key, value: settings.value })
      .from(settings)
      .where(isNull(settings.deleted_at))
      .all();

    const result: Record<string, string> = {};
    const now = Date.now();
    for (const r of rows) {
      result[r.key] = r.value;
      settingsCache.set(r.key, { value: r.value, expiresAt: now + CACHE_TTL_MS });
    }
    return result;
  } catch (err) {
    console.warn("[getAllSettings] Failed to fetch settings, using cache/fallback:", err);
    const fallback: Record<string, string> = {};
    for (const [k, v] of settingsCache.entries()) {
      fallback[k] = v.value;
    }
    return fallback;
  }
});

/**
 * Updates a setting, writes audit log with old and new values, and clears cache.
 */
export async function updateSetting(
  key: string,
  newValue: string,
  adminUserId: string,
  category = "general",
  description?: string
): Promise<void> {
  const db = await getDb();
  const now = Date.now();

  const existing = await db
    .select()
    .from(settings)
    .where(eq(settings.key, key))
    .get();

  const prevValue = existing ? existing.value : null;

  if (existing) {
    await db
      .update(settings)
      .set({
        value: newValue,
        updated_at: now,
      })
      .where(eq(settings.key, key));
  } else {
    await db.insert(settings).values({
      id: `set_${now}_${Math.random().toString(36).substring(2, 7)}`,
      key,
      value: newValue,
      category,
      description: description || null,
      created_at: now,
      updated_at: now,
    });
  }

  // Clear cache on save
  clearSettingsCache();

  // Audit Log with previous and updated values
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: adminUserId,
    action: "SETTING_UPDATED",
    record_type: "setting",
    record_id: key,
    previous_value: JSON.stringify({ key, value: prevValue }),
    updated_value: JSON.stringify({ key, value: newValue }),
    created_at: now,
  });
}

