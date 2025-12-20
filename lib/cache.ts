import { getDb } from "@/lib/db";
import { settings, auditLogs } from "@/db/schema";
import { eq } from "drizzle-orm";

interface CacheItem<T> {
  data: T;
  version: number;
  expiresAt: number;
}

const memoryStore = new Map<string, CacheItem<any>>();
let localCachedVersion = 1;
let localVersionExpiresAt = 0;

/**
 * Fetch or refresh the global cache version from the settings table.
 * Caches the version locally for 5 seconds to minimize DB hits.
 */
export async function getGlobalCacheVersion(): Promise<number> {
  const now = Date.now();
  if (now < localVersionExpiresAt) {
    return localCachedVersion;
  }

  try {
    const db = await getDb();
    const row = await db
      .select({ value: settings.value })
      .from(settings)
      .where(eq(settings.key, "cache_version"))
      .get();

    if (row && row.value) {
      localCachedVersion = parseInt(row.value, 10) || 1;
    } else {
      localCachedVersion = 1;
    }
  } catch {
    // If DB unavailable or during build
    localCachedVersion = 1;
  }

  localVersionExpiresAt = now + 5000; // 5s local TTL for version check
  return localCachedVersion;
}

/**
 * Invalidate all memory cache entries immediately.
 */
export function clearAllMemoryCache(): void {
  memoryStore.clear();
  localCachedVersion = Date.now();
  localVersionExpiresAt = 0;
}

/**
 * Bump the cache version on admin write, persisting to settings and logging to audit.
 */
export async function bumpCacheVersion(adminId: string = "system"): Promise<number> {
  const newVersion = Date.now();
  const db = await getDb();

  try {
    const existing = await db
      .select()
      .from(settings)
      .where(eq(settings.key, "cache_version"))
      .get();

    if (existing) {
      await db
        .update(settings)
        .set({
          value: String(newVersion),
          updated_at: newVersion,
        })
        .where(eq(settings.key, "cache_version"));
    } else {
      await db.insert(settings).values({
        id: `set_cv_${newVersion}`,
        key: "cache_version",
        value: String(newVersion),
        category: "system",
        created_at: newVersion,
        updated_at: newVersion,
      });
    }

    await db.insert(auditLogs).values({
      id: `aud_cache_${newVersion}`,
      user_id: adminId,
      action: "CACHE_VERSION_BUMP",
      record_type: "cache",
      record_id: "global",
      updated_value: JSON.stringify({ version: newVersion }),
      created_at: newVersion,
    });
  } catch (err: any) {
    console.error("Failed to persist bumped cache version:", err.message);
  }

  localCachedVersion = newVersion;
  localVersionExpiresAt = newVersion + 5000;
  memoryStore.clear();
  return newVersion;
}

/**
 * Fetch hot public data with a 60-second in-memory TTL and version invalidation.
 */
export async function getCachedData<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs: number = 60000
): Promise<T> {
  const now = Date.now();
  const currentVersion = await getGlobalCacheVersion();

  const cached = memoryStore.get(key);
  if (cached && cached.version === currentVersion && cached.expiresAt > now) {
    return cached.data;
  }

  const freshData = await fetcher();
  memoryStore.set(key, {
    data: freshData,
    version: currentVersion,
    expiresAt: now + ttlMs,
  });

  return freshData;
}
