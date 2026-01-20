import type { Metadata } from "next";
import { LocalizedLink as Link, ContactItem } from "@/components/ui";
import { PublicShell } from "@/components/layout/public-shell";
import { getDb } from "@/lib/db";
import { properties, areas, categories } from "@/db/schema";
import { eq, and, isNull, desc, sql } from "drizzle-orm";
import { getContactSettings } from "@/lib/contact-settings";
import { getContentSettings } from "@/lib/content-settings";
import { toPublic } from "@/lib/serializers/property";
import { getCachedData } from "@/lib/cache";
import { getLang } from "@/lib/i18n/server";
import { toBengaliDigits } from "@/lib/format";
import { HomeInteractiveWorkspace } from "@/components/home/home-interactive-workspace";
import { CategoryCounts } from "@/components/home/home-search-engine";
import { AdminPencilLink } from "@/components/content/admin-pencil-link";
import { buildAlternates, buildOpenGraph, APP_BASE_URL } from "@/lib/seo";
import { getSiteBranding } from "@/lib/site-branding";
import { getCategoryTree } from "@/lib/categories";
import { getThanasWithAreas } from "@/lib/locations";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const branding = await getSiteBranding();
  const alternates = buildAlternates("/", lang);
  const isEn = lang === "en";
  const siteTitle = isEn ? branding.titleEn : branding.titleBn;
  const siteTagline = isEn ? branding.taglineEn : branding.taglineBn;
  const title = `${siteTitle} — ${siteTagline}`;
  const description = isEn
    ? `Institutional real estate exchange for prime land, apartments, commercial buildings and JV developments in Chattogram. ${siteTagline}.`
    : `চট্টগ্রামের প্রাতিষ্ঠানিক রিয়েল এস্টেট ও জমি বিনিময় এক্সচেঞ্জ। ${siteTagline}।`;

  return {
    title,
    description,
    icons: {
      icon: [
        { url: "/api/site-logo/favicon", type: "image/svg+xml" },
        { url: "/api/site-logo/favicon" },
      ],
      shortcut: "/api/site-logo/favicon",
      apple: "/api/site-logo/favicon",
    },
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/", lang, title, description),
  };
}

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string }>;
}) {
  const params = (await searchParams) || {};
  const initialCategory = params.category || "all";

  const db = await getDb();
  const lang = await getLang();

  const [contact, siteContent, categoryTree, locationsData, homeCached] = await Promise.all([
    getContactSettings(),
    getContentSettings(lang),
    getCategoryTree(false),
    getThanasWithAreas(false),
    getCachedData("home_public_payload", async () => {
      const [propCountRes] = await db
        .select({ count: sql<number>`COUNT(*)` })
        .from(properties)
        .where(and(eq(properties.status, "active"), isNull(properties.deleted_at)));

      const [areaCountRes] = await db
        .select({ count: sql<number>`COUNT(*)` })
        .from(areas)
        .where(and(eq(areas.is_active, 1), isNull(areas.deleted_at)));

      const activeCategories = await db
        .select({
          id: categories.id,
          name_bn: categories.name_bn,
          name_en: categories.name_en,
        })
        .from(categories)
        .where(eq(categories.is_active, 1))
        .orderBy(categories.sort_order)
        .all();

      const activeAreas = await db
        .select({
          id: areas.id,
          name_bn: areas.name_bn,
          name_en: areas.name_en,
        })
        .from(areas)
        .where(eq(areas.is_active, 1))
        .orderBy(areas.name_bn)
        .all();

      const rawProperties = await db
        .select({
          property: properties,
          category_name: categories.name_bn,
        })
        .from(properties)
        .leftJoin(categories, eq(properties.category_id, categories.id))
        .where(and(eq(properties.status, "active"), isNull(properties.deleted_at)))
        .orderBy(desc(properties.created_at))
        .all();

      return {
        approvedPropertiesCount: Number(propCountRes?.count || 0),
        activeAreasCount: Number(areaCountRes?.count || 0),
        activeCategories,
        activeAreas,
        rawProperties,
      };
    }, 60000),
  ]);

  const {
    approvedPropertiesCount,
    activeAreasCount,
    activeCategories,
    activeAreas,
    rawProperties,
  } = homeCached;

  // Strict serialization via toPublic() ensuring ZERO privacy leaks and ZERO images
  const publicProperties = rawProperties.map((r) =>
    toPublic(r.property, r.category_name || r.property.category, undefined, lang)
  );

  // Dynamic Category Counts from live database
  const counts: CategoryCounts = {
    plots: publicProperties.filter(
      (p) => p.category === "residential-plot" || p.category === "commercial-plot"
    ).length,
    land: publicProperties.filter((p) => p.category === "land").length,
    apartments: publicProperties.filter((p) => p.category === "apartment").length,
    commercial: publicProperties.filter(
      (p) => p.category === "commercial-building" || p.category === "residential-building"
    ).length,
    jv: publicProperties.filter(
      (p) => p.purpose === "development" || p.category === "development-land"
    ).length,
  };

      const socialSameAs = [
        contact.facebook,
        contact.instagram,
        contact.youtube,
        contact.linkedin,
        contact.x,
        contact.tiktok,
        contact.telegram,
        contact.messenger,
      ].filter((u): u is string => typeof u === "string" && u.trim().length > 0 && /^https?:\/\//i.test(u.trim()));

      const organizationJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": `${APP_BASE_URL}#organization`,
            name: contact.company_name || "PropertyDesk",
            url: APP_BASE_URL,
            telephone: contact.phone || "+8801788326333",
            email: contact.email || "info@mehediit.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: contact.office_address || "Chawkbazar, Chattogram, Bangladesh.",
              addressLocality: "Chattogram",
              addressCountry: "BD",
            },
            ...(socialSameAs.length > 0 ? { sameAs: socialSameAs } : {}),
            contactPoint: {
              "@type": "ContactPoint",
              telephone: contact.whatsapp_number || contact.phone || "+8801788326333",
              contactType: "customer service",
              availableLanguage: ["Bengali", "English"],
            },
          },
          {
            "@type": "WebSite",
            "@id": `${APP_BASE_URL}#website`,
            url: APP_BASE_URL,
            name: "PropertyDesk",
            inLanguage: lang === "en" ? "en" : "bn",
            publisher: { "@id": `${APP_BASE_URL}#organization` },
          },
        ],
      };

      return (
        <PublicShell contactSettings={contact} categoryTree={categoryTree}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
          />
      <div className="w-full bg-[#F8FAFC]">
        <div className="flex flex-col w-full">
          {/* Top Analytical Ticker Bar - Clean & Legible */}
          <section className="w-full bg-[#00152F] text-slate-300 py-2.5 px-4 sm:px-6 border-b border-slate-800">
            <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
                <span>
                  {lang === "en" ? "Approved Listings: " : "অনুমোদিত প্রপার্টি: "}
                  <strong className="text-white font-bold">
                    {lang === "en" ? `${approvedPropertiesCount} Active` : `${toBengaliDigits(approvedPropertiesCount)} টি`}
                  </strong>
                </span>
                <span className="hidden sm:inline text-slate-600">|</span>
                <span>
                  {lang === "en" ? "Active Areas: " : "সক্রিয় এলাকা: "}
                  <strong className="text-white font-bold">
                    {lang === "en" ? `${activeAreasCount} Hubs` : `${toBengaliDigits(activeAreasCount)} টি`}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-300 hidden md:inline-flex items-center gap-1.5 font-medium">
                  <span className="material-symbols-outlined text-[15px] text-[#FEBB2B]">location_on</span>
                  <span>
                    {lang === "en"
                      ? (contact.office_address && !/[\u0980-\u09FF]/.test(contact.office_address)
                          ? contact.office_address
                          : "Chawkbazar, Chattogram, Bangladesh.")
                      : contact.office_address || "চকবাজার, চট্টগ্রাম, বাংলাদেশ।"}
                  </span>
                </span>
              </div>
            </div>
          </section>

          {/* Hero Section with Spacious Search Engine & Category Filter Tabs */}
          <section className="w-full py-10 sm:py-16 px-4 sm:px-6 relative bg-gradient-to-b from-[#F0F4F8] to-[#F8FAFC]">
            <div className="max-w-[1600px] mx-auto flex flex-col gap-10 relative z-10">
              {/* Title & Value Prop from CMS Settings */}
              <div className="max-w-4xl flex flex-col gap-3">
                <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-slate-200/80 text-[#0F2A4A] text-xs font-bold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-[15px] text-[#FEBB2B]">verified_user</span>
                  <span>{siteContent.home_hero_badge}</span>
                  <AdminPencilLink contentKey="home_hero_badge" page="home" />
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F2A4A] tracking-tight leading-tight flex items-center flex-wrap gap-2">
                  <span>{siteContent.home_hero_title}</span>
                  <AdminPencilLink contentKey="home_hero_title" page="home" />
                </h1>
                <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed mt-1">
                  {siteContent.home_hero_subtitle}
                  <AdminPencilLink contentKey="home_hero_subtitle" page="home" />
                </p>
              </div>

              {/* Dynamic Interactive Category Tabs, Search Matrix, & Property Showcase */}
              <HomeInteractiveWorkspace
                categories={activeCategories}
                categoryTree={categoryTree}
                thanas={locationsData.thanas}
                locationAreas={locationsData.areas}
                areas={activeAreas}
                counts={counts}
                properties={publicProperties}
                initialCategory={initialCategory}
              />
            </div>
          </section>

          {/* Dual Prime Action Bento Cards - Clean, Spacious & Uncongested */}
          <section className="w-full py-12 sm:py-16 px-4 sm:px-6 bg-white border-y border-slate-200/80">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Seller / Agent Card */}
              <div className="rounded-2xl p-7 sm:p-9 bg-slate-50 border border-slate-200/90 shadow-xs flex flex-col justify-between gap-6 hover:shadow-md transition-all">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F2A4A] text-white text-xs font-bold">
                      <span className="material-symbols-outlined text-[15px] text-[#FEBB2B]">real_estate_agent</span>
                      {lang === "en" ? "For Sellers & Landowners" : "বিক্রেতা ও ল্যান্ডওনারদের জন্য"}
                    </span>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                      {lang === "en" ? "✓ 100% Privacy" : "✓ শতভাগ গোপনীয়তা"}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A4A]">
                      {siteContent.home_seller_title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                      {siteContent.home_seller_desc}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex flex-col">
                      <span className="text-xs font-bold text-slate-400">{lang === "en" ? "Step 01" : "ধাপ ০১"}</span>
                      <span className="text-sm font-bold text-slate-800 mt-1">{lang === "en" ? "Deed Submission" : "দলিল তথ্য প্রদান"}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex flex-col">
                      <span className="text-xs font-bold text-slate-400">{lang === "en" ? "Step 02" : "ধাপ ০২"}</span>
                      <span className="text-sm font-bold text-slate-800 mt-1">{lang === "en" ? "Property Verification" : "তথ্য যাচাই ও অডিট"}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex flex-col">
                      <span className="text-xs font-bold text-slate-400">{lang === "en" ? "Step 03" : "ধাপ ০৩"}</span>
                      <span className="text-sm font-bold text-slate-800 mt-1">{lang === "en" ? "Direct Buyer Match" : "সরাসরি বায়ার ম্যাচ"}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between border-t border-slate-200 gap-3">
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-emerald-600">lock</span>
                    {lang === "en" ? "Owner identity is strictly encrypted" : "মালিকের পরিচয় সম্পূর্ণ এনক্রিপ্টেড থাকে"}
                  </span>
                  <Link
                    href="/post-property"
                    className="px-6 py-3 bg-[#0F2A4A] text-white hover:bg-[#1B3B60] text-sm rounded-xl flex items-center justify-center gap-2 transition-all font-bold shadow-sm"
                  >
                    <span>{lang === "en" ? "Post Property" : "প্রপার্টি পোস্ট করুন"}</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </Link>
                </div>
              </div>

              {/* Buyer / Corporate Requirement Card */}
              <div className="rounded-2xl p-7 sm:p-9 bg-slate-50 border border-slate-200/90 shadow-xs flex flex-col justify-between gap-6 hover:shadow-md transition-all">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-slate-900 text-xs font-bold">
                      <span className="material-symbols-outlined text-[15px]">person_search</span>
                      {lang === "en" ? "For Buyers & Developers" : "ক্রেতা ও ডেভেলপারদের জন্য"}
                    </span>
                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                      {lang === "en" ? "✓ Smart Matching" : "✓ স্মার্ট ম্যাচিং"}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#0F2A4A]">
                      {siteContent.home_buyer_title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                      {siteContent.home_buyer_desc}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex flex-col">
                      <span className="text-xs font-bold text-slate-400">{lang === "en" ? "Benefit 01" : "সুবিধা ০১"}</span>
                      <span className="text-sm font-bold text-slate-800 mt-1">{lang === "en" ? "Exact Match Alerts" : "সঠিক ম্যাচ অ্যালার্ট"}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex flex-col">
                      <span className="text-xs font-bold text-slate-400">{lang === "en" ? "Benefit 02" : "সুবিধা ০২"}</span>
                      <span className="text-sm font-bold text-slate-800 mt-1">{lang === "en" ? "Admin Site Visits" : "অ্যাডমিন সাইট ভিজিট"}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 flex flex-col">
                      <span className="text-xs font-bold text-slate-400">{lang === "en" ? "Benefit 03" : "সুবিধা ০৩"}</span>
                      <span className="text-sm font-bold text-slate-800 mt-1">{lang === "en" ? "Legal & Tax Support" : "আইনি সহায়তা"}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between border-t border-slate-200 gap-3">
                  <span className="text-xs text-slate-500 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-blue-600">tune</span>
                    {lang === "en" ? "Custom match report based on location & budget" : "কাঙ্ক্ষিত বাজেট ও লোকেশনে ম্যাচ রিপোর্ট"}
                  </span>
                  <Link
                    href="/post-requirement"
                    className="px-6 py-3 bg-[#FEBB2B] text-[#00152F] hover:bg-[#FFDEA9] text-sm rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-sm"
                  >
                    <span>{lang === "en" ? "Post Requirement" : "চাহিদা পোস্ট করুন"}</span>
                    <span className="material-symbols-outlined text-[18px]">post_add</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Institutional Workflow: কীভাবে কাজ করে (How PropertyDesk Works) */}
          <section className="w-full py-12 sm:py-20 px-4 sm:px-6 bg-[#F8FAFC]">
            <div className="max-w-[1600px] mx-auto flex flex-col gap-10 sm:gap-12">
              <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
                <span className="text-xs font-bold text-[#FEBB2B] uppercase tracking-wider">
                  {lang === "en" ? "Easy 5-Step Process" : "সহজ ৫টি ধাপ"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2A4A]">
                  {siteContent.home_workflow_title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {siteContent.home_workflow_desc}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
                {/* Step 1 */}
                <div className="rounded-2xl p-6 bg-white shadow-xs border border-slate-200/90 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0F2A4A] text-white flex items-center justify-center font-bold text-base shadow-xs">
                    {lang === "en" ? "1" : "১"}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {lang === "en" ? "Registration & Approval" : "রেজিস্ট্রেশন ও অনুমোদন"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === "en"
                      ? "Create an account with mobile and SMS password. Fast admin verification."
                      : "মোবাইল নম্বর ও এসএমএস পিন দিয়ে সহজে অ্যাকাউন্ট তৈরি। অ্যাডমিন ব্যাকঅফিস কর্তৃক প্রাথমিক স্ক্রিনিং।"}
                  </p>
                </div>

                {/* Step 2 */}
                <div className="rounded-2xl p-6 bg-white shadow-xs border border-slate-200/90 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0F2A4A] text-white flex items-center justify-center font-bold text-base shadow-xs">
                    {lang === "en" ? "2" : "২"}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {lang === "en" ? "Post Listing or Requirement" : "প্রপার্টি বা চাহিদা পোস্ট"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === "en"
                      ? "Landowners submit deed details; buyers specify desired location and budget."
                      : "মালিক পক্ষ দলিল ও তথ্যাদি সহ বিবরণ জমা দেন; ক্রেতা বা প্রতিষ্ঠান জমা দেন নির্দিষ্ট লোকেশন ও বাজেট।"}
                  </p>
                </div>

                {/* Step 3 */}
                <div className="rounded-2xl p-6 bg-white shadow-xs border border-slate-200/90 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-900 flex items-center justify-center font-bold text-base shadow-xs">
                    {lang === "en" ? "3" : "৩"}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {lang === "en" ? "Smart Matching Algorithm" : "স্মার্ট ম্যাচিং অ্যালগরিদম"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === "en"
                      ? "Automated matching engine scores exact and partial matches based on location, size, and price."
                      : "সিস্টেম স্বয়ংক্রিয়ভাবে অবস্থান, কাঠা ও প্রাইস রেঞ্জ মেপে হুবহু ও আংশিক ম্যাচের স্কোর প্রস্তুত করে।"}
                  </p>
                </div>

                {/* Step 4 */}
                <div className="rounded-2xl p-6 bg-white shadow-xs border border-slate-200/90 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0F2A4A] text-white flex items-center justify-center font-bold text-base shadow-xs">
                    {lang === "en" ? "4" : "৪"}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {lang === "en" ? "Coordinated Site Visits" : "সাইট ভিজিট সমন্বয়"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === "en"
                      ? "Once records are validated, PropertyDesk officers coordinate on-site verification with both parties."
                      : "দলিলের সত্যতা মিললে প্রপার্টিডেস্ক প্রতিনিধি উভয় পক্ষকে সাথে নিয়ে সরেজমিনে ফিল্ড ভিজিট সম্পন্ন করেন।"}
                  </p>
                </div>

                {/* Step 5 */}
                <div className="rounded-2xl p-6 bg-white shadow-xs border border-slate-200/90 flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-base shadow-xs">
                    {lang === "en" ? "5" : "৫"}
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {lang === "en" ? "Deals & Settlement" : "চুক্তি ও সফল লেনদেন"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {lang === "en"
                      ? "Institutional closing and legal agreement under Chattogram Sub-Registry regulations."
                      : "চট্টগ্রাম সাব-রেজিস্ট্রি অফিসের বিধিমালা অনুযায়ী নিরাপদ বায়না ও সাফ-কবলা চুক্তি দলিল বাস্তবায়ন।"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Developer Land Development JV Section - Clean Banner */}
          <section className="w-full py-12 sm:py-16 px-4 sm:px-6 bg-white border-t border-slate-200" id="jv-section">
            <div className="max-w-[1600px] mx-auto rounded-3xl bg-[#0F2A4A] text-white p-7 sm:p-12 shadow-md flex flex-col lg:flex-row items-center justify-between gap-10 relative overflow-hidden">
              <div className="flex flex-col gap-5 max-w-3xl">
                <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-white/10 text-[#FEBB2B] text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px]">handshake</span>
                  <span>{siteContent.home_jv_badge}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  {siteContent.home_jv_title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {siteContent.home_jv_desc}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-xs text-slate-400 font-medium">
                      {lang === "en" ? "Transparent Ratio" : "স্বচ্ছ অনুপাত"}
                    </span>
                    <p className="text-base font-bold text-white mt-1">
                      {lang === "en" ? "50:50 & Signing Money" : "৫০:৫০ ও সাইন-মানি"}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-xs text-slate-400 font-medium">
                      {lang === "en" ? "Legal Drafting" : "আইনি ড্রাফটিং"}
                    </span>
                    <p className="text-base font-bold text-white mt-1">
                      {lang === "en" ? "Certified Deed Verification" : "সার্টিফাইড দলিল যাচাই"}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <span className="text-xs text-slate-400 font-medium">
                      {lang === "en" ? "Handover Monitoring" : "হস্তান্তর মনিটরিং"}
                    </span>
                    <p className="text-base font-bold text-white mt-1">
                      {lang === "en" ? "Contractual Execution" : "চুক্তিভিত্তিক বাস্তবায়ন"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Quick Trigger Form */}
              <div className="w-full lg:w-96 rounded-2xl bg-white text-slate-900 p-6 sm:p-7 flex flex-col gap-4 shadow-lg shrink-0">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">Landowner Desk</span>
                  <h3 className="text-lg font-bold text-[#0F2A4A] mt-0.5">
                    {lang === "en" ? "Verify JV Feasibility" : "জেভি সম্ভাবনা যাচাই"}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {lang === "en"
                      ? "Send your land location and size; we prepare structured proposals with top developers."
                      : "আপনার জমির অবস্থান লিখে পাঠান, আমরা শীর্ষ ডেভেলপারদের সাথে সম্ভাব্য প্রস্তাবনা তৈরি করব।"}
                  </p>
                </div>
                <form action="/developers" method="GET" className="flex flex-col gap-3">
                  <input
                    name="location"
                    className="w-full h-11 px-3.5 rounded-xl bg-slate-50 text-slate-900 text-sm border border-slate-200 focus:outline-none focus:border-[#0F2A4A]"
                    placeholder={lang === "en" ? "Land location (e.g. Khulshi, Panchlaish)" : "জমির অবস্থান (উদা: খুলশী, পাঁচলাইশ)"}
                    type="text"
                  />
                  <input
                    name="size"
                    className="w-full h-11 px-3.5 rounded-xl bg-slate-50 text-slate-900 text-sm border border-slate-200 focus:outline-none focus:border-[#0F2A4A]"
                    placeholder={lang === "en" ? "Land size (Katha)" : "জমির পরিমাপ (কাঠা)"}
                    type="text"
                  />
                  <button
                    className="w-full h-11 bg-[#0F2A4A] text-white hover:bg-[#1B3B60] rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer mt-1"
                    type="submit"
                  >
                    <span>{lang === "en" ? "View JV Details" : "জেভি বিস্তারিত দেখুন"}</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* Institutional Trust, Privacy & Local Support Desk */}
          <section className="w-full py-12 sm:py-20 px-4 sm:px-6 bg-[#F8FAFC]">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Privacy Policy Pillar */}
              <div className="rounded-2xl p-7 sm:p-8 bg-white shadow-xs border border-slate-200 flex flex-col gap-3">
                <div className="w-12 h-12 rounded-xl bg-slate-100 text-[#0F2A4A] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">privacy_tip</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F2A4A]">
                  {siteContent.home_trust_privacy_title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {siteContent.home_trust_privacy_desc}
                </p>
              </div>

              {/* Legal & Dag Verification Desk */}
              <div className="rounded-2xl p-7 sm:p-8 bg-white shadow-xs border border-slate-200 flex flex-col gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">fact_check</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F2A4A]">
                  {siteContent.home_trust_audit_title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {siteContent.home_trust_audit_desc}
                </p>
              </div>

              {/* Dedicated Chattogram Direct Desk */}
              <div className="rounded-2xl p-7 sm:p-8 bg-white shadow-xs border border-slate-200 flex flex-col gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]">support_agent</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F2A4A]">
                  {siteContent.home_trust_support_title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {siteContent.home_trust_support_desc}
                </p>
                <div className="pt-2 flex items-center gap-2 text-[#0F2A4A] font-bold text-base">
                  <ContactItem
                    type="phone"
                    value={contact.phone}
                    iconClassName="text-[20px] text-emerald-600"
                    textClassName="text-[#0F2A4A] font-bold"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PublicShell>
  );
}
