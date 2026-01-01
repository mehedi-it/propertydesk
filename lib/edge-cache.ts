import { getGlobalCacheVersion } from "./cache";

export const ALLOWLISTED_EDGE_PATHS = [
  "/",
  "/properties",
  "/about",
  "/contact",
  "/terms",
  "/privacy",
  "/buyer-guide",
  "/developer-guide",
  "/developers",
];

/**
 * Checks whether edge caching is enabled and appropriate for the given request.
 */
export function isEdgeCacheEnabled(): boolean {
  return process.env.ENABLE_EDGE_CACHE === "true";
}

/**
 * Build the cache key URL including the cache version and user language.
 */
export async function buildEdgeCacheKey(url: string, lang = "bn"): Promise<string> {
  const version = await getGlobalCacheVersion();
  const u = new URL(url);
  u.searchParams.set("_cv", String(version));
  u.searchParams.set("_lang", lang);
  return u.toString();
}

/**
 * Optional edge cache matching using Workers Cache API (caches.default).
 * Returns null if not in cache, not enabled, or running outside Workers environment.
 */
export async function matchEdgeCache(request: Request): Promise<Response | null> {
  if (!isEdgeCacheEnabled() || request.method !== "GET") {
    return null;
  }

  // Never edge cache requests with auth / session cookies
  const cookieHeader = request.headers.get("cookie") || "";
  if (cookieHeader.includes("session_token") || cookieHeader.includes("propertydesk_session")) {
    return null;
  }

  const url = new URL(request.url);
  const isAllowlisted = ALLOWLISTED_EDGE_PATHS.some(
    (p) => url.pathname === p || (p !== "/" && url.pathname.startsWith(`${p}/`))
  );

  if (!isAllowlisted) {
    return null;
  }

  try {
    // Check if Cloudflare Workers caches API is available
    if (typeof caches !== "undefined" && (caches as any).default) {
      const lang = cookieHeader.includes("lang=en") ? "en" : "bn";
      const cacheKey = await buildEdgeCacheKey(request.url, lang);
      const cached = await (caches as any).default.match(cacheKey);
      if (cached) {
        const response = new Response(cached.body, cached);
        response.headers.set("X-PropertyDesk-Edge-Cache", "HIT");
        return response;
      }
    }
  } catch (err) {
    // Workers Cache API not supported on workers.dev or local dev
  }

  return null;
}

/**
 * Put a response in the edge cache if conditions are met.
 */
export async function putEdgeCache(request: Request, response: Response): Promise<void> {
  if (!isEdgeCacheEnabled() || request.method !== "GET" || response.status !== 200) {
    return;
  }

  const cookieHeader = request.headers.get("cookie") || "";
  if (cookieHeader.includes("session_token") || cookieHeader.includes("propertydesk_session")) {
    return;
  }

  try {
    if (typeof caches !== "undefined" && (caches as any).default) {
      const lang = cookieHeader.includes("lang=en") ? "en" : "bn";
      const cacheKey = await buildEdgeCacheKey(request.url, lang);
      const cloned = response.clone();
      await (caches as any).default.put(cacheKey, cloned);
    }
  } catch {
    // Ignore cache put failures
  }
}

