/**
 * PropertyDesk Public & SEO Canonical Route Definitions
 * Public routes support both root (Bangla default) and /en prefixed URLs.
 * Private/dashboard/auth routes NEVER use the /en prefix.
 */

export const PUBLIC_PATHS = [
  "/",
  "/about",
  "/contact",
  "/properties",
  "/buyer-guide",
  "/seller-guide",
  "/developer-guide",
  "/developers",
  "/terms",
  "/privacy",
] as const;

export type PublicPath = (typeof PUBLIC_PATHS)[number];

/**
 * Checks whether a normalized pathname is a public page.
 * Handles exact matches for static public routes and dynamic /properties/<id>.
 */
export function isPublicPath(pathname: string): boolean {
  if (!pathname || typeof pathname !== "string") return false;

  // Normalize: remove trailing slash except for root "/"
  const clean = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;

  if (clean === "/" || (PUBLIC_PATHS as readonly string[]).includes(clean)) {
    return true;
  }

  // Check /properties/<id> (where id is non-empty and has no further subpaths)
  if (clean.startsWith("/properties/")) {
    const sub = clean.slice("/properties/".length);
    return sub.length > 0 && !sub.includes("/");
  }

  return false;
}

