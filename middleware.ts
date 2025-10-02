import { NextResponse, type NextRequest } from "next/server";

import { isPublicPath } from "@/lib/i18n/routes";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check for session cookies
  const hasSession =
    request.cookies.has("session_token") || request.cookies.has("propertydesk_session");

  const isProtectedPath =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/buyer") ||
    pathname.startsWith("/seller") ||
    pathname.startsWith("/agent") ||
    pathname.startsWith("/developer") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/resend-pin") ||
    pathname.startsWith("/change-pin") ||
    pathname.startsWith("/account-status");

  // 1. Check if request starts with /en
  const isEnPrefix = pathname === "/en" || pathname === "/en/" || pathname.startsWith("/en/");

  if (isEnPrefix) {
    // Determine unprefixed path
    const unprefixed =
      pathname === "/en" || pathname === "/en/" ? "/" : pathname.slice(3) || "/";

    // If unprefixed path is public: rewrite to the unprefixed path and set x-lang: en
    if (isPublicPath(unprefixed)) {
      const url = request.nextUrl.clone();
      url.pathname = unprefixed;

      const requestHeaders = new Headers(request.headers);
      requestHeaders.set("x-lang", "en");

      const response = NextResponse.rewrite(url, {
        request: {
          headers: requestHeaders,
        },
      });

      // Set cookie lang=en (path=/, 1 year, SameSite=Lax) so login/register/dashboards follow it
      response.cookies.set("lang", "en", {
        path: "/",
        maxAge: 31536000,
        sameSite: "lax",
      });

      response.headers.set("Vary", "Cookie, Accept-Language, x-lang");
      response.headers.set("Cache-Control", "private, no-cache, no-store, must-revalidate");
      response.headers.set("Pragma", "no-cache");
      return response;
    } else {
      // Non-public path under /en (e.g. /en/admin, /en/login, /en/buyer, /en/api) -> 308 redirect
      const url = request.nextUrl.clone();
      url.pathname = unprefixed;
      return NextResponse.redirect(url, 308);
    }
  }

  // 2. Unprefixed path
  if (isPublicPath(pathname)) {
    // Unprefixed public path: ALWAYS Bangla regardless of cookie or Accept-Language
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-lang", "bn");

    const response = NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });

    response.cookies.set("lang", "bn", {
      path: "/",
      maxAge: 31536000,
      sameSite: "lax",
    });

    response.headers.set("Vary", "Cookie, Accept-Language, x-lang");
    response.headers.set("Cache-Control", "private, no-cache, no-store, must-revalidate");
    response.headers.set("Pragma", "no-cache");
    return response;
  }

  // 3. Unauthenticated access to protected dashboard roles -> redirect to /login
  const isDashboardPath =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname === "/buyer" ||
    pathname.startsWith("/buyer/") ||
    pathname === "/seller" ||
    pathname.startsWith("/seller/") ||
    pathname === "/agent" ||
    pathname.startsWith("/agent/") ||
    pathname === "/developer" ||
    pathname.startsWith("/developer/");

  if (!hasSession && isDashboardPath) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    const redirectRes = NextResponse.redirect(url, 307);
    redirectRes.headers.set("Cache-Control", "private, no-store, no-cache, must-revalidate");
    redirectRes.headers.set("Pragma", "no-cache");
    return redirectRes;
  }

  // 4. Private / auth / dashboard / api paths (no x-lang, language comes from cookie as today)
  const response = NextResponse.next();
  response.headers.set("Vary", "Cookie, Accept-Language");

  if (hasSession || isProtectedPath) {
    response.headers.set("Cache-Control", "private, no-store, no-cache, must-revalidate");
    response.headers.set("Pragma", "no-cache");
  } else if (request.method === "GET") {
    response.headers.set("Cache-Control", "private, no-cache, no-store, must-revalidate");
    response.headers.set("Pragma", "no-cache");
  }

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - fonts (self-hosted fonts)
     * - favicon.ico, icon.svg, robots.txt, sitemap.xml
     */
    "/((?!_next/static|_next/image|fonts|favicon.ico|icon.svg|robots.txt|sitemap.xml).*)",
  ],
};

