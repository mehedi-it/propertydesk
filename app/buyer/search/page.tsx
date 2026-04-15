import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { and, eq, gte, lte, isNull, inArray, desc, asc, sql, or, like } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getDb } from "@/lib/db";
import { properties, categories, areas } from "@/db/schema";
import { toPublic } from "@/lib/serializers/property";
import { formatSize, formatPrice, toBengaliDigits } from "@/lib/format";

export const dynamic = "force-dynamic";

interface SearchParams {
  q?: string;
  category?: string;
  area?: string;
  min_price?: string;
  max_price?: string;
  min_size?: string;
  max_size?: string;
  sort?: string;
}

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<SearchParams>;
}) {
  const t = await getT();
  const lang = await getLang();
  const params = (await searchParams) || {};
  const db = await getDb();

  // Base conditions: active/approved listings only, not deleted
  const conditions = [
    inArray(properties.status, ["active", "approved"]),
    isNull(properties.deleted_at),
  ];

  if (params.q) {
    const qStr = `%${params.q.trim()}%`;
    conditions.push(
      or(
        like(properties.display_id, qStr),
        like(properties.area, qStr),
        like(properties.upazila, qStr),
        like(properties.description, qStr)
      )!
    );
  }

  if (params.category) {
    conditions.push(eq(properties.category, params.category));
  }
  if (params.area) {
    conditions.push(eq(properties.area, params.area));
  }
  if (params.min_price) {
    conditions.push(gte(properties.asking_price, Number(params.min_price)));
  }
  if (params.max_price) {
    conditions.push(lte(properties.asking_price, Number(params.max_price)));
  }
  if (params.min_size) {
    conditions.push(gte(properties.size_sqft, Number(params.min_size)));
  }
  if (params.max_size) {
    conditions.push(lte(properties.size_sqft, Number(params.max_size)));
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

  // Query database in SQL with indexes
  const rawRows = await db
    .select({
      property: properties,
      category_name: categories.name_bn,
    })
    .from(properties)
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .where(and(...conditions))
    .orderBy(orderByClause)
    .limit(40)
    .all();

  const results = rawRows.map((r) => ({
    prop: toPublic(r.property, r.category_name || r.property.category),
    rawId: r.property.id,
  }));

  const catList = await db
    .select()
    .from(categories)
    .where(eq(categories.is_active, 1))
    .all();

  const areaList = await db
    .select()
    .from(areas)
    .where(eq(areas.is_active, 1))
    .all();

  return (
    <DashboardShell role="buyer" title="Buyer Search Properties">
      <div className="bg-surface min-h-screen">
        <div className="w-full max-w-[1440px] mx-auto p-space-xl">
          <div className="flex flex-col w-full">
            {/* Top Utility Context & Page Header */}
            <div className="flex flex-col gap-space-md mb-space-lg">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div>
                  <div className="flex items-center gap-space-xs mb-space-xs">
                    <span className="bg-secondary-container text-on-secondary-container font-label-sm text-label-sm px-space-xs py-0.5 rounded">
                      {t("pages.buyer_search.txt_1")}</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                      <span className="inline-block w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                      {t("pages.buyer_search.txt_2")}</span>
                  </div>
                  <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight font-bold">
                    {t("pages.buyer_search.txt_3")}</h1>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                    Verified Property Search & Institutional Land Directory · Chattogram Metro
                  </p>
                </div>
                {/* Quick Metrics Strip */}
                <div className="flex items-center gap-space-sm bg-surface-container-lowest p-space-sm rounded-xl shadow-sm">
                  <div className="flex flex-col px-space-sm">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_search.txt_4")}</span>
                    <span className="font-numerical-data text-numerical-data text-primary font-bold">
                      {results.length} {t("pages.buyer_requirements.txt_9")}</span>
                  </div>
                </div>
              </div>

              {/* Master Search Bar */}
              <form method="GET" className="bg-surface-container-lowest p-space-sm rounded-xl shadow-sm flex flex-col md:flex-row items-center gap-space-sm">
                <div className="relative flex-1 w-full">
                  <span className="material-symbols-outlined absolute left-space-md top-1/2 -translate-y-1/2 text-on-surface-variant">
                    search
                  </span>
                  <input
                    name="q"
                    defaultValue={params.q || ""}
                    className="w-full pl-12 pr-space-md py-2.5 bg-surface rounded-lg text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest transition-all"
                    placeholder={t("pages.buyer_search.placeholder_5")}
                    type="text"
                  />
                </div>
                <div className="flex items-center gap-space-sm w-full md:w-auto">
                  <button
                    className="bg-primary text-on-primary font-label-md text-label-md px-space-lg py-2.5 rounded-lg hover:bg-primary-container transition-colors flex items-center justify-center gap-space-xs whitespace-nowrap shadow-sm"
                    type="submit"
                  >
                    <span className="material-symbols-outlined text-body-md">filter_alt</span>
                    <span>{t("pages.buyer_search.txt_6")}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Main Split Layout: Filter Rail + Search Results */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
              {/* Filter Sidebar */}
              <aside className="lg:col-span-4 bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-lg">
                <div className="flex items-center justify-between pb-space-sm">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-primary">tune</span>
                    <span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.buyer_search.txt_7")}</span>
                  </div>
                  <Link
                    href="/buyer/search"
                    className="font-label-sm text-label-sm text-on-surface-variant hover:text-error transition-colors flex items-center gap-0.5"
                  >
                    <span className="material-symbols-outlined text-[15px]">restart_alt</span>
                    <span>{t("pages.buyer_search.txt_reset")}</span>
                  </Link>
                </div>

                <form method="GET" className="flex flex-col gap-space-md">
                  {params.q && <input type="hidden" name="q" value={params.q} />}
                  {/* Category Filter */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-md text-label-md text-primary font-bold">{t("property.category")}</label>
                    <select
                      name="category"
                      defaultValue={params.category || ""}
                      className="bg-surface-container-low p-2 rounded-lg text-body-sm font-body-sm outline-none"
                    >
                      <option value="">{t("home.search.allCategories")}</option>
                      {catList.map((cat) => (
                        <option key={cat.id} value={cat.name_en.toLowerCase()}>
                          {cat.name_bn} ({cat.name_en})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Area Filter */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-md text-label-md text-primary font-bold">{t("pages.admin_settings_settings_client_tsx.txt_15")}</label>
                    <select
                      name="area"
                      defaultValue={params.area || ""}
                      className="bg-surface-container-low p-2 rounded-lg text-body-sm font-body-sm outline-none"
                    >
                      <option value="">{t("pages.admin_properties.txt_10")}</option>
                      {areaList.map((ar) => (
                        <option key={ar.id} value={ar.name_en}>
                          {ar.name_bn} ({ar.name_en})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Price Range */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-md text-label-md text-primary font-bold">{t("pages.buyer_search.txt_9")}</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        name="min_price"
                        defaultValue={params.min_price || ""}
                        placeholder={t("pages.buyer_search.placeholder_10")}
                        className="bg-surface-container-low p-2 rounded-lg text-body-sm font-body-sm outline-none"
                      />
                      <input
                        type="number"
                        name="max_price"
                        defaultValue={params.max_price || ""}
                        placeholder={t("pages.buyer_search.placeholder_11")}
                        className="bg-surface-container-low p-2 rounded-lg text-body-sm font-body-sm outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 bg-primary text-on-primary font-label-md text-label-md py-2.5 rounded-lg hover:bg-primary-container transition-colors shadow-sm font-semibold"
                  >
                    {t("pages.buyer_search.txt_12")}</button>
                </form>
              </aside>

              {/* Results Panel */}
              <section className="lg:col-span-8 flex flex-col gap-space-md">
                {/* Notice Bar */}
                <div className="bg-surface-container-low p-space-sm px-space-md rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-body-md">visibility_off</span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {t("pages.buyer_search.txt_-")}</span>
                  </div>
                  <span className="font-numerical-data text-label-sm text-primary font-semibold">
                    {results.length} {t("pages.buyer_search.txt_14")}</span>
                </div>

                {/* Property Cards Grid */}
                {results.length === 0 ? (
                  <div className="bg-surface-container-lowest p-space-xl rounded-xl text-center flex flex-col items-center justify-center gap-space-sm shadow-xs">
                    <span className="material-symbols-outlined text-outline text-[48px]">search_off</span>
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      {t("pages.buyer_search.txt_15")}</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                      {t("pages.buyer_search.txt_16")}</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                    {results.map(({ prop, rawId }) => (
                      <article
                        key={prop.id}
                        className="bg-surface-container-lowest rounded-lg shadow-sm hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between"
                      >
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
                        <div className="p-space-lg pl-7 flex flex-col">
                          <div className="flex items-start justify-between gap-space-xs mb-space-xs">
                            <div className="flex flex-col">
                              <span className="font-numerical-data text-label-sm text-on-surface-variant tracking-wider">
                                {prop.display_id}
                              </span>
                              <span className="font-label-sm text-label-sm text-primary bg-surface-container px-2 py-0.5 rounded w-max mt-0.5">
                                {prop.category_name || prop.category}
                              </span>
                            </div>
                            <span className="bg-surface-container text-secondary font-label-sm text-label-sm px-2 py-0.5 rounded-full flex items-center gap-1 font-semibold">
                              <span className="material-symbols-outlined text-[14px]">verified</span> {t("property.verified")}</span>
                          </div>

                          <h2 className="font-headline-sm text-headline-sm text-primary mt-space-xs font-bold">
                            <Link href={`/properties/${rawId}`} className="hover:underline">
                              {prop.title}
                            </Link>
                          </h2>
                          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                            {prop.area}, {prop.upazila}, {prop.district}
                          </p>

                          <div className="my-space-md p-space-sm bg-surface rounded-lg flex items-baseline justify-between">
                            <div>
                              <span className="font-label-sm text-label-sm text-on-surface-variant block">
                                {t("pages.buyer_matches.txt_13")}</span>
                              <span className="font-headline-md font-numerical-data font-bold text-primary">
                                {formatPrice(prop.asking_price, lang)}
                              </span>
                            </div>
                            <span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">
                              {formatSize(prop.size_value, prop.size_unit, lang)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-space-xs border-t border-surface-container">
                            <span className="font-body-sm text-body-sm text-on-surface-variant">
                              {prop.road_width ? `${lang === "bn" ? toBengaliDigits(prop.road_width) : prop.road_width} ${lang === "en" ? "ft road" : "ফুট রাস্তা"}` : (lang === "en" ? "Access Road" : "সংযুক্ত সড়ক")}
                            </span>
                            <Link
                              href={`/properties/${rawId}`}
                              className="px-3.5 py-1.5 rounded bg-primary text-on-primary hover:bg-primary-container font-label-sm text-label-sm font-semibold transition-colors"
                            >
                              {t("pages.admin.txt_94")}</Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
