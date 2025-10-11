import { Suspense } from "react";
import type { Metadata } from "next";
import { Inter, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import { getLang } from "@/lib/i18n/server";
import { LanguageProvider } from "@/lib/i18n/client";
import { RouteProgress } from "@/components/ui/route-progress";
import { getSiteBranding } from "@/lib/site-branding";

export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSerifBengali = Noto_Serif_Bengali({
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali", "latin"],
  variable: "--font-noto-serif-bengali",
  display: "swap",
});

const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://propertydesk.mehediit.com";
const isRealDomain = appUrl.includes("propertydesk.mehediit.com");

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const branding = await getSiteBranding();
  const isEn = lang === "en";
  const siteTitle = isEn ? branding.titleEn : branding.titleBn;
  const siteTagline = isEn ? branding.taglineEn : branding.taglineBn;
  const fullTitle = `${siteTitle} — ${siteTagline}`;
  const description = isEn
    ? `Institutional real estate exchange for prime land, apartments, commercial buildings and JV developments in Chattogram. ${siteTagline}.`
    : `চট্টগ্রামের প্রাতিষ্ঠানিক রিয়েল এস্টেট ও জমি বিনিময় এক্সচেঞ্জ। ${siteTagline}।`;

  return {
    metadataBase: new URL(appUrl),
    title: {
      default: fullTitle,
      template: `%s | ${siteTitle}`,
    },
    description,
    icons: {
      icon: [
        { url: "/api/site-logo/favicon", type: "image/svg+xml" },
        { url: "/api/site-logo/favicon" },
      ],
      shortcut: "/api/site-logo/favicon",
      apple: "/api/site-logo/favicon",
    },
    robots: isRealDomain ? undefined : { index: false, follow: false },
    openGraph: {
      title: fullTitle,
      description,
      siteName: siteTitle,
      locale: isEn ? "en_US" : "bn_BD",
      type: "website",
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await getLang();

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${notoSerifBengali.variable} h-full antialiased`}
    >
      <head>
        <link rel="icon" href="/api/site-logo/favicon" sizes="any" />
        <link rel="shortcut icon" href="/api/site-logo/favicon" />
        <link rel="apple-touch-icon" href="/api/site-logo/favicon" />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <Suspense fallback={null}>
          <RouteProgress />
        </Suspense>
        <LanguageProvider initialLang={lang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
