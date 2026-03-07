import type { Metadata } from "next";
import { LocalizedLink as Link, Icon } from "@/components/ui";
import { and, or, like, eq, gte, lte, isNull, inArray, desc, asc, sql } from "drizzle-orm";
import { PublicShell } from "@/components/layout/public-shell";
import { getDb } from "@/lib/db";
import { properties, categories, areas } from "@/db/schema";
import { toPublic } from "@/lib/serializers/property";
import { calculateSizeSqft } from "@/lib/validators/property";
import { getLang } from "@/lib/i18n/server";
import { containsBangla } from "@/lib/i18n";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";
import { getContactSettings } from "@/lib/contact-settings";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { toBengaliDigits, formatPrice, formatSize } from "@/lib/format";
import { getCategoryTree, expandCategoryMatchIds } from "@/lib/categories";

export const dynamic = "force-dynamic";

function getCategoryIcon(cat: string): string {
  const c = (cat || "").toLowerCase();
  if (c.includes("apartment") || c.includes("flat")) return "apartment";
  if (c.includes("building")) return "domain";
  if (c.includes("plot") || c.includes("land")) return "landscape";
  if (c.includes("develop")) return "handshake";
  return "category";
}

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const alternates = buildAlternates("/properties", lang);
  const title =
    lang === "en"
      ? "Properties Directory | PropertyDesk"
      : "সকল প্রপার্টি তালিকা | প্রপার্টিডেস্ক";
  const description =
    lang === "en"
      ? "Verified land, apartments, commercial space and development properties in Chattogram."
      : "চট্টগ্রামের বিভিন্ন এলাকার যাচাইকৃত জমি, ফ্ল্যাট, বাণিজ্যিক স্পেস ও আবাসিক ভবন খুঁজুন।";

  return {
    title,
    description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/properties", lang, title, description),
  };
}

interface SearchParams {
  category?: string;
  area?: string;
  min_price?: string;
  max_price?: string;
  min_size?: string;
  max_size?: string;
  size?: string;
  unit?: string;
  size_unit?: string;
  budget?: string;
  verified_only?: string;
  sort?: string;
  page?: string;
  q?: string;
}

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<SearchParams>;
}) {
  const lang = await getLang();
  const params = (await searchParams) || {};
  const [db, contactSettings, categoryTree] = await Promise.all([getDb(), getContactSettings(), getCategoryTree(false)]);

  const currentPage = Math.max(1, parseInt(params.page || "1", 10));
  const pageSize = 20;
  const offset = (currentPage - 1) * pageSize;

  // Base conditions: active/approved listings only, not deleted
  const conditions: any[] = [
    inArray(properties.status, ["active", "approved"]),
    isNull(properties.deleted_at),
  ];

  // Category filter with dynamic hierarchy + legacy shorthand support
  if (params.category && params.category !== "all") {
    const catMatches = expandCategoryMatchIds(params.category, categoryTree);

    const catCond = or(
      inArray(properties.category, catMatches),
      inArray(properties.category_id, catMatches),
      eq(properties.category, params.category),
      eq(properties.category_id, params.category)
    );
    if (catCond) conditions.push(catCond);
  }

  // Size value / unit filter
  const minSizeVal = params.min_size ? Number(params.min_size) : undefined;
  const maxSizeVal = params.max_size ? Number(params.max_size) : undefined;
  if (minSizeVal !== undefined && !isNaN(minSizeVal)) {
    conditions.push(gte(properties.size_value, minSizeVal));
  }
  if (maxSizeVal !== undefined && !isNaN(maxSizeVal)) {
    conditions.push(lte(properties.size_value, maxSizeVal));
  }
  const validUnits = ["katha", "shatak", "bigha", "sqft", "sqm"] as const;
  type SizeUnit = (typeof validUnits)[number];
  if (params.size_unit && validUnits.includes(params.size_unit as SizeUnit)) {
    conditions.push(eq(properties.size_unit, params.size_unit as SizeUnit));
  }

  // Area filter
  if (params.area) {
    const areaCond = or(
      eq(properties.area, params.area),
      eq(properties.area_id, params.area),
      like(properties.area, `%${params.area}%`),
      like(properties.upazila, `%${params.area}%`)
    );
    if (areaCond) conditions.push(areaCond);
  }

  // Search keyword (q)
  if (params.q && params.q.trim()) {
    const query = `%${params.q.trim()}%`;
    const qCond = or(
      like(properties.display_id, query),
      like(properties.area, query),
      like(properties.upazila, query),
      like(properties.auto_label, query),
      like(properties.category, query)
    );
    if (qCond) conditions.push(qCond);
  }

  // Budget preset or min/max price
  let minPrice = params.min_price ? Number(params.min_price) : undefined;
  let maxPrice = params.max_price ? Number(params.max_price) : undefined;

  if (params.budget) {
    switch (params.budget) {
      case "under-50l":
        maxPrice = 5000000;
        break;
      case "50l-1c":
        minPrice = 5000000;
        maxPrice = 10000000;
        break;
      case "1c-2.5c":
        minPrice = 10000000;
        maxPrice = 25000000;
        break;
      case "2.5c-5c":
        minPrice = 25000000;
        maxPrice = 50000000;
        break;
      case "5c-10c":
        minPrice = 50000000;
        maxPrice = 100000000;
        break;
      case "above-10c":
        minPrice = 100000000;
        break;
    }
  }

  if (minPrice !== undefined && !isNaN(minPrice)) {
    conditions.push(gte(properties.asking_price, minPrice));
  }
  if (maxPrice !== undefined && !isNaN(maxPrice)) {
    conditions.push(lte(properties.asking_price, maxPrice));
  }

  // Size calculation
  let minSqft = params.min_size ? Number(params.min_size) : undefined;
  let maxSqft = params.max_size ? Number(params.max_size) : undefined;

  if (params.size && !isNaN(Number(params.size))) {
    const parsedSize = Number(params.size);
    const unit = params.unit || params.size_unit || "katha";
    const targetSqft = calculateSizeSqft(parsedSize, unit);
    minSqft = targetSqft * 0.8;
    maxSqft = targetSqft * 1.25;
  }

  if (minSqft !== undefined && !isNaN(minSqft)) {
    conditions.push(gte(properties.size_sqft, minSqft));
  }
  if (maxSqft !== undefined && !isNaN(maxSqft)) {
    conditions.push(lte(properties.size_sqft, maxSqft));
  }

  // Verified only
  if (params.verified_only === "1" || params.verified_only === "true" || params.verified_only === "on") {
    conditions.push(eq(properties.verification_status, "verified"));
  }

  // Sorting
  let orderByClause = desc(properties.created_at);
  if (params.sort === "price_low_high") {
    orderByClause = asc(properties.asking_price);
  } else if (params.sort === "price_high_low") {
    orderByClause = desc(properties.asking_price);
  } else if (params.sort === "plot_size") {
    orderByClause = desc(properties.size_sqft);
  }

  // Batch all queries in parallel with Promise.all
  const [countRes, activeCategories, activeAreas, rows] = await Promise.all([
    db
      .select({ count: sql<number>`count(*)` })
      .from(properties)
      .where(and(...conditions))
      .get(),
    db.select().from(categories).where(eq(categories.is_active, 1)).all(),
    db.select().from(areas).where(eq(areas.is_active, 1)).all(),
    db
      .select({
        property: properties,
        category_name: lang === "en" ? categories.name_en : categories.name_bn,
      })
      .from(properties)
      .leftJoin(categories, eq(properties.category_id, categories.id))
      .where(and(...conditions))
      .orderBy(orderByClause)
      .limit(pageSize)
      .offset(offset)
      .all(),
  ]);

  const totalCount = countRes?.count || 0;

  // Strict serialization via toPublic()
  const publicProperties = rows.map((r) =>
    toPublic(r.property, r.category_name || r.property.category, undefined, lang)
  );

  return (
    <PublicShell contactSettings={contactSettings}>
      <div className="w-full bg-surface">
        <div className="flex flex-col w-full">
          {/* Sub-Header Workspace Overview & Breadcrumb Strip */}
          <section className="w-full bg-surface-container-low py-space-sm px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-space-sm">
              <nav className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-[15px]">home</span>
                  <span>{lang === "en" ? "Home" : "হোম"}</span>
                </Link>
                <span className="text-outline-variant">/</span>
                <span className="text-primary font-semibold">{lang === "en" ? "Property Search & Filters" : "প্রপার্টি অনুসন্ধান ও ফিল্টার"}</span>
                <span className="text-outline-variant">/</span>
                <span className="px-space-xs py-0.5 rounded bg-surface-container-highest text-on-surface text-label-sm font-label-sm font-semibold">
                  {lang === "en" ? "Chattogram Metropolitan" : "চট্টগ্রাম মহানগর"}
                </span>
              </nav>
              <div className="flex items-center gap-space-md text-label-sm font-label-sm">
                <span className="inline-flex items-center gap-1 text-on-surface-variant">
                  <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                  {lang === "en" ? "Live Verified Database" : "লাইভ সিলেকশন ডাটাবেজ"}
                </span>
                <span className="inline-flex items-center gap-1 text-on-surface-variant bg-surface-container px-space-sm py-0.5 rounded">
                  <span className="material-symbols-outlined text-[13px] text-primary">verified_user</span>
                  {lang === "en" ? "CS / RS / BS Records Verified" : "CS / RS / BS দাগ রেকর্ড যাচাইকৃত"}
                </span>
              </div>
            </div>
          </section>

          {/* Query Header & Global Filter Bar */}
          <section className="w-full bg-surface-container-lowest py-space-md px-margin-mobile lg:px-margin shadow-sm">
            <div className="max-w-[1600px] mx-auto flex flex-col gap-space-md">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-sm items-center">
                {/* Search Input Field */}
                <form action="/properties" method="GET" className="lg:col-span-5 relative flex items-center">
                  {params.category && <input type="hidden" name="category" value={params.category} />}
                  <span className="material-symbols-outlined absolute left-3 text-on-surface-variant text-[20px] pointer-events-none">search</span>
                  <input
                    name="q"
                    className="w-full h-11 pl-10 pr-16 bg-surface-container-low text-on-surface rounded font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:ring-1 focus:ring-primary shadow-sm"
                    placeholder={lang === "en" ? "Search by plot number, area or property specs..." : "দাগ নং, এলাকা বা প্লটের বৈশিষ্ট্য দিয়ে খুঁজুন..."}
                    type="text"
                    defaultValue={params.q || params.area || ""}
                  />
                  <button type="submit" className="absolute right-2 px-2.5 py-1.5 rounded bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors">
                    {lang === "en" ? "Search" : "খুঁজুন"}
                  </button>
                </form>
                {/* Quick Area Filters */}
                <div className="lg:col-span-4 flex items-center gap-space-xs overflow-x-auto py-1">
                  <span className="text-label-sm font-label-sm text-on-surface-variant shrink-0">{lang === "en" ? "Quick Areas:" : "দ্রুত এলাকা:"}</span>
                  <Link
                    href="/properties"
                    className={`shrink-0 px-space-sm py-1.5 rounded-full font-label-sm text-label-sm transition-colors ${!params.area
                      ? "bg-primary text-on-primary font-bold"
                      : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                      }`}
                  >
                    {lang === "en" ? "All Areas" : "সকল এলাকা"}
                  </Link>
                  {activeAreas.slice(0, 4).map((a) => (
                    <Link
                      key={a.id}
                      href={`/properties?area=${encodeURIComponent(a.name_en)}`}
                      prefetch={false}
                      className={`shrink-0 px-space-sm py-1.5 rounded-full font-label-sm text-label-sm transition-colors ${params.area === a.name_en
                        ? "bg-primary text-on-primary font-bold"
                        : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                        }`}
                    >
                      {lang === "en" ? a.name_en || a.name_bn : a.name_bn || a.name_en}
                    </Link>
                  ))}
                </div>
                {/* Result Metrics */}
                <div className="lg:col-span-3 flex items-center justify-between lg:justify-end gap-space-md">
                  <div className="flex flex-col text-right">
                    <span className="font-headline-sm text-headline-sm text-primary font-bold font-numerical-data">
                      {lang === "en" ? `${totalCount} Properties` : `${toBengaliDigits(totalCount)} টি প্রপার্টি`}
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      {lang === "en" ? "Direct Owner & Verified Listings" : "সরাসরি মালিক ও প্রাতিষ্ঠানিক লিস্টিং"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Main Content Workspace */}
          <section className="w-full max-w-[1600px] mx-auto px-margin-mobile lg:px-margin py-space-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
              {/* Left Filter Panel */}
              <aside className="lg:col-span-4 xl:col-span-3 sticky top-28 bg-surface-container-lowest rounded p-space-md shadow-sm flex flex-col gap-space-lg">
                <div className="flex items-center justify-between pb-space-sm border-b border-surface-container">
                  <div className="flex items-center gap-space-xs text-primary font-headline-sm text-headline-sm font-bold">
                    <span className="material-symbols-outlined text-secondary-container">tune</span>
                    <span>{lang === "en" ? "Filters" : "ফিল্টার সমূহ"}</span>
                  </div>
                  <Link href="/properties" className="text-label-md font-label-md text-secondary hover:underline flex items-center gap-0.5">
                    <span className="material-symbols-outlined text-[14px]">refresh</span>
                    <span>{lang === "en" ? "Reset" : "মুছুন"}</span>
                  </Link>
                </div>

                {/* Categories */}
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-lg text-label-lg text-primary uppercase tracking-wider font-bold mb-1">
                    {lang === "en" ? "Category / Type" : "ক্যাটাগরি বা ধরন"}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <Link
                      href="/properties"
                      className={`flex items-center justify-between p-2 rounded transition-colors text-xs font-semibold ${!params.category ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                        }`}
                    >
                      <span>{lang === "en" ? "All Categories" : "সকল ক্যাটাগরি"}</span>
                    </Link>
                    {categoryTree.map((cat) => (
                      <div key={cat.id} className="flex flex-col gap-1">
                        <Link
                          href={`/properties?category=${cat.id}${params.area ? `&area=${encodeURIComponent(params.area)}` : ""}`}
                          prefetch={false}
                          className={`flex items-center justify-between p-2 rounded transition-colors text-xs font-bold ${params.category === cat.id
                            ? "bg-primary text-on-primary"
                            : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                            }`}
                        >
                          <span>{lang === "en" ? cat.name_en || cat.name_bn : cat.name_bn || cat.name_en}</span>
                        </Link>
                        {cat.children.length > 0 && (
                          <div className="pl-3 flex flex-col gap-1 border-l-2 border-outline-variant/40 ml-2">
                            {cat.children.map((sub) => (
                              <Link
                                key={sub.id}
                                href={`/properties?category=${sub.id}${params.area ? `&area=${encodeURIComponent(params.area)}` : ""}`}
                                prefetch={false}
                                className={`flex items-center justify-between px-2 py-1.5 rounded transition-colors text-[11px] ${params.category === sub.id
                                  ? "bg-primary text-on-primary font-bold"
                                  : "text-on-surface-variant hover:bg-surface-container"
                                  }`}
                              >
                                <span>{lang === "en" ? sub.name_en || sub.name_bn : sub.name_bn || sub.name_en}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div className="flex flex-col gap-space-xs pt-space-sm border-t border-surface-container">
                  <span className="font-label-lg text-label-lg text-primary uppercase tracking-wider font-bold mb-1">
                    {lang === "en" ? "Select Location" : "এলাকা নির্বাচন"}
                  </span>
                  <div className="flex flex-col gap-1 max-h-48 overflow-y-auto pr-1">
                    <Link
                      href={`/properties${params.category ? `?category=${params.category}` : ""}`}
                      className={`p-1.5 rounded text-xs transition-colors ${!params.area ? "bg-primary text-on-primary font-bold" : "text-on-surface-variant hover:bg-surface-container"
                        }`}
                    >
                      {lang === "en" ? "All Locations" : "সকল এলাকা"}
                    </Link>
                    {activeAreas.map((area) => (
                      <Link
                        key={area.id}
                        href={`/properties?area=${encodeURIComponent(area.name_en)}${params.category ? `&category=${params.category}` : ""}`}
                        prefetch={false}
                        className={`p-1.5 rounded text-xs transition-colors ${params.area === area.name_en
                          ? "bg-primary text-on-primary font-bold"
                          : "text-on-surface-variant hover:bg-surface-container"
                          }`}
                      >
                        {lang === "en" ? area.name_en || area.name_bn : area.name_bn || area.name_en}
                      </Link>
                    ))}
                  </div>
                </div>
              </aside>

              {/* RESULTS: TEXT-ONLY PROPERTY CARDS (ZERO IMAGES) */}
              <main className="lg:col-span-8 xl:col-span-9 flex flex-col gap-space-md">
                {/* Active Filter Indicator Ribbon */}
                <div className="bg-surface-container-low rounded p-space-sm flex flex-wrap items-center justify-between gap-space-sm">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-label-sm font-label-sm text-on-surface-variant">{lang === "en" ? "Status Filter:" : "ফিল্টার স্ট্যাটাস:"}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-surface-container-highest text-primary font-label-sm text-label-sm font-medium">
                      {lang === "en" ? "Active & Audited Only" : "শুধুমাত্র সক্রিয় ও যাচাইকৃত"}
                    </span>
                  </div>
                  <div className="flex items-center gap-space-sm text-label-sm font-label-sm text-on-surface-variant">
                    <span className="text-secondary font-semibold">{lang === "en" ? "Direct Deed Available" : "সরাসরি চুক্তি সম্ভব"}</span>
                  </div>
                </div>

                {/* LISTING GRID: DETAILED TEXT-ONLY DATA CARDS (STRICTLY ZERO IMAGES) */}
                {publicProperties.length === 0 ? (
                  <div className="bg-surface-container-lowest rounded p-space-xl text-center shadow-sm">
                    <Icon name="real_estate_agent" className="text-[48px] text-outline mb-2" />
                    <h3 className="font-headline-sm text-primary font-bold">{lang === "en" ? "No Properties Found" : "কোনো প্রপার্টি পাওয়া যায়নি"}</h3>
                    <p className="font-body-md text-on-surface-variant mt-1">{lang === "en" ? "Try selecting another category or area filter." : "অন্য কোনো ক্যাটাগরি বা এলাকা নির্বাচন করে পুনরায় অনুসন্ধান করুন।"}</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-space-md">
                    {publicProperties.map((prop) => {
                      const autoLabel = prop.auto_label || `${prop.category_name || prop.category}, ${prop.size_value} ${prop.size_unit}, ${prop.area}`;
                      const inquiryText = lang === "en"
                        ? `Inquiry for ${prop.display_id} (${autoLabel})`
                        : `আসসালামু আলাইকুম, আমি প্রপার্টি আইডি ${prop.display_id} (${autoLabel}) সম্পর্কে তথ্য জানতে আগ্রহী।`;
                      const waHref = buildWhatsAppLink(contactSettings.whatsapp_number || "+8801788326333", inquiryText);

                      return (
                        <article
                          key={prop.id}
                          className="relative bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden border border-surface-container"
                        >
                          {/* Visual Vector Category Banner (Strictly ZERO <img> tag) */}
                          <div className="bg-gradient-to-r from-[#00152F] to-[#0F2A4A] text-white p-3.5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                              <span className="w-8 h-8 rounded-lg bg-[#FEBB2B]/20 text-[#FEBB2B] flex items-center justify-center shrink-0">
                                <Icon name={getCategoryIcon(prop.category)} className="text-[18px]" />
                              </span>
                              <div>
                                <span className="font-bold text-xs uppercase tracking-wider text-[#FEBB2B] block">
                                  {prop.category_name || prop.category}
                                </span>
                                <span className="text-[11px] text-[#DAE3F4] font-numerical-data">
                                  ID: {prop.display_id}
                                </span>
                              </div>
                            </div>
                            {prop.verification_status === "verified" && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FEBB2B] text-[#00152F] text-[11px] font-bold shadow-xs shrink-0">
                                <Icon name="verified" className="text-[13px]" />
                                <span>{lang === "en" ? "Verified" : "ভেরিফাইড"}</span>
                              </span>
                            )}
                          </div>

                          {/* Body Content */}
                          <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                            <div>
                              <h2 className="font-bold text-base text-[#00152F] leading-snug">
                                {containsBangla(autoLabel) ? <span lang="bn">{autoLabel}</span> : autoLabel}
                              </h2>
                              <div className="flex items-center gap-1.5 text-xs text-[#566171] mt-1.5">
                                <Icon name="location_on" className="text-[15px] text-[#7A92B7] shrink-0" />
                                <span>
                                  {containsBangla(prop.area) ? <span lang="bn">{prop.area}</span> : prop.area}, {containsBangla(prop.upazila) ? <span lang="bn">{prop.upazila}</span> : prop.upazila}, {containsBangla(prop.district) ? <span lang="bn">{prop.district}</span> : prop.district}
                                </span>
                              </div>
                            </div>

                            {/* Spec Grid */}
                            <div className="grid grid-cols-3 gap-2 bg-[#F4F6F9] p-2.5 rounded-lg text-xs">
                              <div className="flex flex-col">
                                <span className="text-[10px] text-[#566171] uppercase block font-semibold">{lang === "en" ? "Dimensions" : "জমির আকার"}</span>
                                <span className="font-bold text-[#00152F] font-numerical-data text-xs sm:text-sm">
                                  {formatSize(prop.size_value, prop.size_unit, lang)}
                                </span>
                                <span className="text-[10px] text-[#566171] font-numerical-data">
                                  {formatSize(prop.size_sqft, "sqft", lang)}
                                </span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[10px] text-[#566171] uppercase block font-semibold">{lang === "en" ? "Road Width" : "রাস্তার মাপ"}</span>
                                <span className="font-bold text-[#00152F] font-numerical-data text-xs sm:text-sm">
                                  {prop.road_width ? `${lang === "bn" ? toBengaliDigits(prop.road_width) : prop.road_width} ${lang === "en" ? "ft" : "ফুট"}` : "—"}
                                </span>
                                <span className="text-[10px] text-[#566171]">{lang === "en" ? "Access Road" : "সংযোগ সড়ক"}</span>
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[10px] text-[#566171] uppercase block font-semibold">{lang === "en" ? "Facing" : "প্লট অভিমুখ"}</span>
                                <span className="font-bold text-[#00152F] text-xs sm:text-sm truncate">
                                  {prop.facing || "—"}
                                </span>
                                <span className="text-[10px] text-[#566171]">
                                  {prop.corner ? (lang === "en" ? "Corner Plot" : "কর্নার প্লট") : (lang === "en" ? "Regular" : "সাধারণ")}
                                </span>
                              </div>
                            </div>

                            {/* Price & Action CTA Buttons */}
                            <div className="pt-2.5 border-t border-[#E3E7ED] space-y-2.5">
                              <div className="flex items-baseline justify-between gap-2">
                                <div>
                                  <span className="text-[11px] text-[#566171] block">
                                    {prop.price_type === "per_unit" ? (lang === "en" ? `Price per ${prop.size_unit}` : `প্রতি ${prop.size_unit} মূল্য`) : (lang === "en" ? "Total Asking Price" : "সর্বমোট দাবীকৃত মূল্য")}
                                  </span>
                                  <span className="text-lg font-bold text-[#00152F] font-numerical-data">
                                    {formatPrice(prop.asking_price, lang)}
                                  </span>
                                </div>
                                {prop.negotiable && (
                                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#FEBB2B]/20 text-[#7D5800] shrink-0">
                                    {lang === "en" ? "Negotiable" : "আলোচনা সাপেক্ষ"}
                                  </span>
                                )}
                              </div>

                              {/* Action CTA Buttons (WhatsApp & Details) */}
                              <div className="grid grid-cols-2 gap-2 pt-1">
                                <a
                                  href={waHref}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition-colors shadow-xs"
                                >
                                  <Icon name="chat" className="text-[16px]" />
                                  <span>WhatsApp</span>
                                </a>
                                <Link
                                  href={`/properties/${prop.display_id || prop.id}`}
                                  prefetch={false}
                                  className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#00152F] hover:bg-[#0F2A4A] text-white text-xs font-bold transition-colors shadow-xs"
                                >
                                  <span>{lang === "en" ? "Details" : "বিস্তারিত"}</span>
                                  <Icon name="arrow_forward" className="text-[14px]" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}

                {/* Pagination (20 per page) */}
                {totalCount > pageSize && (
                  <div className="flex items-center justify-center gap-2 pt-6">
                    {currentPage > 1 && (
                      <Link
                        href={`/properties?page=${currentPage - 1}`}
                        prefetch={false}
                        className="px-3 py-1.5 rounded bg-surface-container text-primary font-label-md"
                      >
                        {lang === "en" ? "Previous" : "পূর্ববর্তী"}
                      </Link>
                    )}
                    <span className="px-3 py-1.5 font-label-md text-on-surface-variant font-numerical-data">
                      {lang === "en" ? `Page ${currentPage} of ${Math.ceil(totalCount / pageSize)}` : `পৃষ্ঠা ${toBengaliDigits(currentPage)} / ${toBengaliDigits(Math.ceil(totalCount / pageSize))}`}
                    </span>
                    {offset + pageSize < totalCount && (
                      <Link
                        href={`/properties?page=${currentPage + 1}`}
                        prefetch={false}
                        className="px-3 py-1.5 rounded bg-surface-container text-primary font-label-md"
                      >
                        {lang === "en" ? "Next" : "পরবর্তী"}
                      </Link>
                    )}
                  </div>
                )}
              </main>
            </div>
          </section>
        </div>
      </div>
    </PublicShell>
  );
}
