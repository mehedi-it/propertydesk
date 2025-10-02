import { isPublicPath } from "./routes";

/**
 * Strips the optional /en prefix from a pathname.
 * E.g. "/en" -> "/", "/en/about" -> "/about", "/about" -> "/about"
 */
export function stripLangPrefix(pathname: string): string {
  if (!pathname || typeof pathname !== "string") return "/";
  if (pathname === "/en" || pathname === "/en/") return "/";
  if (pathname.startsWith("/en/")) {
    return pathname.slice(3) || "/";
  }
  return pathname;
}

/**
 * Localizes an internal href according to the active language.
 * On PUBLIC paths and lang="en", prefixes "/en" ("/" -> "/en", "/about" -> "/en/about").
 * Leaves private paths (/admin, /buyer, /login), external URLs, mailto/tel, and #anchors untouched.
 */
export function localizeHref(href: string, lang: string): string {
  if (!href || typeof href !== "string") return href;
  if (lang !== "en") return href;

  // Leave external links, mailto/tel, protocol-relative, and anchor fragments untouched
  if (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#") ||
    href.startsWith("//")
  ) {
    return href;
  }

  // Preserve hash and query parameters
  const [pathAndQuery, hash] = href.split("#");
  const [rawPath, query] = pathAndQuery.split("?");

  const path = stripLangPrefix(rawPath || "/");

  if (isPublicPath(path)) {
    const localizedPath = path === "/" ? "/en" : `/en${path}`;
    const withQuery = query !== undefined ? `${localizedPath}?${query}` : localizedPath;
    return hash !== undefined ? `${withQuery}#${hash}` : withQuery;
  }

  return href;
}

