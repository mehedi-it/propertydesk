import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, isNull, inArray, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { wishlist, properties, categories } from "@/db/schema";
import { toPublic } from "@/lib/serializers/property";
import { toggleWishlistAction } from "@/lib/actions/matching";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const rawItems = await db
    .select({
      wishlistId: wishlist.id,
      savedAt: wishlist.created_at,
      property: properties,
      category_name: categories.name_bn,
    })
    .from(wishlist)
    .innerJoin(properties, eq(wishlist.property_id, properties.id))
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .where(
      and(
        eq(wishlist.user_id, session.user.id),
        isNull(wishlist.deleted_at),
        inArray(properties.status, ["active", "approved"]),
        isNull(properties.deleted_at)
      )
    )
    .orderBy(desc(wishlist.created_at))
    .all();

  const items = rawItems.map((item) => ({
    wishlistId: item.wishlistId,
    savedAt: new Date(item.savedAt).toLocaleDateString("bn-BD"),
    prop: toPublic(item.property, item.category_name || item.property.category),
    rawId: item.property.id,
  }));

  const totalCount = items.length;

  return (
    <DashboardShell role="buyer" title="Buyer Wishlist">
      <div className="bg-surface w-full px-space-lg py-space-lg">
        <div className="flex flex-col w-full">
          {/* Top Meta / KPI Ribbon */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs mb-1">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary-container text-secondary-container">
                  <span className="material-symbols-outlined text-[18px]">bookmark_heart</span>
                </span>
                <h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight">
                  {t("pages.buyer_wishlist.txt_wishlist")}</h1>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
                {t("pages.buyer_wishlist.txt_2")}</p>
            </div>
            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-space-sm">
              <Link
                href="/properties"
                className="inline-flex items-center gap-space-xs px-3.5 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md transition-colors shadow-xs"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                <span>{t("pages.buyer_wishlist.txt_3")}</span>
              </Link>
            </div>
          </div>

          {/* Metric Badges Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md mb-space-lg">
            <div className="bg-surface-container-lowest p-space-md rounded-xl flex items-center justify-between shadow-xs">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {t("pages.buyer_wishlist.txt_4")}</span>
                <span className="font-headline-lg text-headline-lg text-primary font-bold mt-0.5">
                  {totalCount.toString().padStart(2, "0")}{" "}
                  <span className="font-label-md text-label-md text-on-surface-variant font-normal">
                    {t("pages.buyer_requirements.txt_9")}</span>
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[22px]">folder_special</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-xl flex items-center justify-between shadow-xs">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {t("pages.buyer_wishlist.txt_5")}</span>
                <span className="font-headline-lg text-headline-lg text-on-secondary-container font-bold mt-0.5">
                  {totalCount.toString().padStart(2, "0")}{" "}
                  <span className="font-label-md text-label-md text-on-surface-variant font-normal">
                    {t("pages.buyer_wishlist.txt_6")}</span>
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-secondary-fixed/50 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[22px]">verified</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-xl flex items-center justify-between shadow-xs">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {t("pages.buyer_wishlist.txt_7")}</span>
                <span className="font-headline-lg text-headline-lg text-on-surface-variant font-bold mt-0.5">
                  {t("pages.agent.txt_15")}{" "}
                  <span className="font-label-md text-label-md text-on-surface-variant font-normal">
                    {t("pages.buyer_wishlist.txt_8")}</span>
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                <span className="material-symbols-outlined text-[22px]">lock</span>
              </div>
            </div>
          </div>

          {/* Property Cards Column / List */}
          <div className="flex flex-col gap-space-md">
            {items.length === 0 ? (
              <div className="bg-surface-container-lowest p-space-xl rounded-xl text-center flex flex-col items-center justify-center gap-space-sm shadow-xs">
                <span className="material-symbols-outlined text-outline text-[48px]">bookmark_border</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {t("pages.buyer_wishlist.txt_9")}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  {t("pages.buyer_wishlist.txt_10")}</p>
                <Link
                  href="/properties"
                  className="mt-space-xs inline-flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold"
                >
                  <span className="material-symbols-outlined text-[18px]">travel_explore</span>
                  <span>{t("pages.buyer_wishlist.txt_11")}</span>
                </Link>
              </div>
            ) : (
              items.map(({ wishlistId, savedAt, prop, rawId }) => (
                <article
                  key={wishlistId}
                  className="relative bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden transition-all duration-200 hover:shadow-md"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-container"></div>
                  <div className="pl-5 pr-space-lg py-space-md">
                    {/* Top Metadata Row */}
                    <div className="flex flex-wrap items-center justify-between gap-space-sm pb-space-sm mb-space-sm">
                      <div className="flex flex-wrap items-center gap-space-sm">
                        <span className="font-numerical-data text-numerical-data text-primary font-bold tracking-tight">
                          {prop.display_id}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                          {prop.category_name || prop.category}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-low text-primary font-label-sm text-label-sm font-bold">
                          <span className="material-symbols-outlined text-[13px] text-secondary">verified</span>
                          {t("pages.buyer_wishlist.txt_verified")}</span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm">
                          {t("pages.buyer_wishlist.txt_active")}</span>
                      </div>
                      <div className="flex items-center gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[16px]">schedule</span>
                        <span>{t("pages.buyer_wishlist.txt_14")}{savedAt}</span>
                      </div>
                    </div>

                    {/* Main Content & Financial Matrix */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-center">
                      {/* Core Property Details */}
                      <div className="lg:col-span-7 flex flex-col">
                        <h2 className="font-headline-md text-headline-md text-primary font-bold mb-1">
                          <Link href={`/properties/${rawId}`} className="hover:underline">
                            {prop.title}
                          </Link>
                        </h2>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-sm">
                          {t("pages.buyer_matches.txt_12")}{prop.area}, {prop.upazila}, {prop.district}।
                        </p>
                        {/* Specification Badges */}
                        <div className="flex flex-wrap items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                          <span className="px-2.5 py-1 rounded bg-surface-container-low font-medium">
                            {prop.size_value} {prop.size_unit} ({prop.size_sqft.toLocaleString()} {t("pages.admin_requirements_buyer.txt_12")}</span>
                          {prop.road_width && (
                            <span className="px-2.5 py-1 rounded bg-surface-container-low font-medium">
                              {prop.road_width} {t("pages.buyer_wishlist.txt_15")}</span>
                          )}
                          {prop.facing && (
                            <span className="px-2.5 py-1 rounded bg-surface-container-low font-medium">
                              {prop.facing} {t("pages.buyer_wishlist.txt_16")}</span>
                          )}
                        </div>
                      </div>

                      {/* Financials & Actions */}
                      <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col sm:items-center lg:items-end justify-between gap-space-sm bg-surface-container-low/60 p-space-md rounded-xl">
                        <div className="flex flex-col lg:text-right">
                          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                            {t("pages.buyer_matches.txt_13")}</span>
                          <span className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight font-numerical-data">
                            {formatPrice(prop.asking_price, lang)}
                          </span>
                        </div>
                        {/* Actions */}
                        <div className="flex items-center gap-space-xs pt-1">
                          <Link
                            href="/buyer/visits"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary hover:bg-primary font-label-md text-label-md transition-colors shadow-xs"
                          >
                            <span className="material-symbols-outlined text-[16px] text-secondary-container">
                              calendar_month
                            </span>
                            <span>{t("pages.admin_sms_settings.txt_28")}</span>
                          </Link>
                          <Link
                            href={`/properties/${rawId}`}
                            className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-surface-container text-primary hover:bg-surface-container-high font-label-md text-label-md transition-colors"
                            title={t("pages.admin.txt_94")}
                          >
                            <span className="material-symbols-outlined text-[16px]">visibility</span>
                          </Link>
                          <form
                            action={async () => {
                              "use server";
                              await toggleWishlistAction(rawId);
                            }}
                          >
                            <button
                              type="submit"
                              className="inline-flex items-center px-2 py-1.5 rounded-lg text-error hover:bg-error-container hover:text-on-error-container transition-colors"
                              title={t("pages.buyer_wishlist.title_17")}
                            >
                              <span className="material-symbols-outlined text-[18px]">delete_outline</span>
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
