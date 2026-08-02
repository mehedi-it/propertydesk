import { NextRequest, NextResponse } from "next/server";
import { getSetting } from "@/lib/settings";
import { fetchAuthenticatedImage } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

const DEFAULT_HEADER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 40" width="210" height="40" fill="none">
  <defs>
    <linearGradient id="pdGradH" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0F2A4A"/>
      <stop offset="100%" stop-color="#0D9488"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="36" height="36" rx="9" fill="url(#pdGradH)"/>
  <path d="M20 9L11 14V26C11 29.8 14.8 32.5 20 33.5C25.2 32.5 29 29.8 29 26V14L20 9Z" fill="#0F2A4A" stroke="#5EEAD4" stroke-width="1.6"/>
  <path d="M16 25V17H19.5V25M20.5 25V15H24V25" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="48" y="21" fill="#0F2A4A" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="17" letter-spacing="-0.4">PropertyDesk</text>
  <text x="48" y="32" fill="#0D9488" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="8.5" letter-spacing="1.1">REAL ESTATE EXCHANGE</text>
</svg>`;

const DEFAULT_FOOTER_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 40" width="210" height="40" fill="none">
  <defs>
    <linearGradient id="pdGradF" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0D9488"/>
      <stop offset="100%" stop-color="#6366F1"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="36" height="36" rx="9" fill="url(#pdGradF)"/>
  <path d="M20 9L11 14V26C11 29.8 14.8 32.5 20 33.5C25.2 32.5 29 29.8 29 26V14L20 9Z" fill="#00152F" stroke="#5EEAD4" stroke-width="1.6"/>
  <path d="M16 25V17H19.5V25M20.5 25V15H24V25" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="48" y="21" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="17" letter-spacing="-0.4">PropertyDesk</text>
  <text x="48" y="32" fill="#5EEAD4" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="8.5" letter-spacing="0.8">প্রপার্টিডেস্ক</text>
</svg>`;

const DEFAULT_DASHBOARD_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 185 36" width="185" height="36" fill="none">
  <rect x="2" y="4" width="28" height="28" rx="7" fill="#0D9488"/>
  <path d="M16 9L9 13V22C9 25 12 27.2 16 28C20 27.2 23 25 23 22V13L16 9Z" fill="#0F2A4A" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="38" y="23" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="16" letter-spacing="-0.4">PropertyDesk</text>
  <text x="148" y="23" fill="#5EEAD4" font-family="system-ui, -apple-system, sans-serif" font-weight="700" font-size="9" letter-spacing="0.8">OS</text>
</svg>`;

const DEFAULT_FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" width="36" height="36" fill="none">
  <defs>
    <linearGradient id="pdGradFav" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0F2A4A"/>
      <stop offset="100%" stop-color="#0D9488"/>
    </linearGradient>
  </defs>
  <rect width="36" height="36" rx="9" fill="url(#pdGradFav)"/>
  <path d="M18 6L8 11.5V23.5C8 27.8 12.2 30.8 18 32C23.8 30.8 28 27.8 28 23.5V11.5L18 6Z" fill="#0F2A4A" stroke="#5EEAD4" stroke-width="1.6"/>
  <path d="M14 23V15H17.5V23M18.5 23V13H22V23" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`;

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slot: string }> }
) {
  const { slot } = await params;

  if (slot !== "header" && slot !== "footer" && slot !== "dashboard" && slot !== "favicon") {
    return new NextResponse("Invalid logo slot", { status: 400 });
  }

  const defaultSvg =
    slot === "footer"
      ? DEFAULT_FOOTER_SVG
      : slot === "dashboard"
      ? DEFAULT_DASHBOARD_SVG
      : slot === "favicon"
      ? DEFAULT_FAVICON_SVG
      : DEFAULT_HEADER_SVG;

  try {
    const settingKey = slot === "favicon" ? "site_favicon" : `${slot}_logo`;
    const publicId = await getSetting(settingKey, "");

    if (publicId && publicId.trim()) {
      try {
        const { body, contentType } = await fetchAuthenticatedImage(publicId.trim());
        if (body) {
          return new Response(body, {
            status: 200,
            headers: {
              "Content-Type": contentType || (slot === "favicon" ? "image/x-icon" : "image/png"),
              "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
            },
          });
        }
      } catch (cloudErr) {
        console.warn(`[site-logo/${slot}] Failed to stream image for ${publicId}, using default SVG fallback:`, cloudErr);
      }
    }
  } catch (err) {
    console.warn(`[site-logo/${slot}] Error fetching setting, using default SVG fallback:`, err);
  }

  return new Response(defaultSvg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800",
    },
  });
}
