import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, isNull, inArray, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { viewHistory, properties, categories } from "@/db/schema";
import { toPublic } from "@/lib/serializers/property";
import { clearViewHistoryAction } from "@/lib/actions/matching";
import { formatSize, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const rawViews = await db
    .select({
      viewId: viewHistory.id,
      viewedAt: viewHistory.viewed_at,
      property: properties,
      category_name: categories.name_bn,
    })
    .from(viewHistory)
    .innerJoin(properties, eq(viewHistory.property_id, properties.id))
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .where(
      and(
        eq(viewHistory.user_id, session.user.id),
        inArray(properties.status, ["active", "approved"]),
        isNull(properties.deleted_at)
      )
    )
    .orderBy(desc(viewHistory.viewed_at))
    .limit(30)
    .all();

  const items = rawViews.map((item) => ({
    viewId: item.viewId,
    viewedAt: new Date(item.viewedAt).toLocaleString("bn-BD"),
    prop: toPublic(item.property, item.category_name || item.property.category),
    rawId: item.property.id,
  }));

  const totalCount = items.length;

  return (
    <DashboardShell role="buyer" title="Recently Viewed">
      <div className="bg-surface w-full px-space-lg py-space-lg">
        <div className="flex flex-col w-full">
          {/* Top Operational Banner & Meta Summary */}
          <div className="mb-space-lg flex flex-col gap-space-md lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-space-xs max-w-3xl">
              <div className="flex items-center gap-space-xs">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                  {t("pages.buyer_recent.txt_1")}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">
                  {t("pages.buyer_recent.txt_2")}{session.user.name || session.user.mobile}
                </span>
              </div>
              <h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight">
                {t("pages.buyer_recent.txt_3")}{" "}
                <span className="text-on-surface-variant font-normal text-headline-md">
                  (Recently Viewed Properties)
                </span>
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {t("pages.buyer_recent.txt_4")}</p>
            </div>
            {/* Actions & Secondary Meta */}
            <div className="flex flex-wrap items-center gap-space-sm">
              <form action={clearViewHistoryAction}>
                <button
                  className="inline-flex items-center gap-space-xs px-space-md py-2 rounded-lg bg-surface-container-low text-error hover:bg-error-container hover:text-on-error-container transition-colors font-label-md text-label-md font-semibold"
                  type="submit"
                >
                  <span className="material-symbols-outlined text-[18px]">delete_sweep</span>
                  <span>{t("pages.buyer_recent.txt_clear_history")}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Realtime Analytics Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mb-space-lg">
            <div className="bg-surface-container-lowest p-space-md rounded-lg flex items-center justify-between shadow-sm">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">
                  {t("pages.buyer_recent.txt_6")}</span>
                <div className="flex items-baseline gap-space-xs mt-0.5">
                  <span className="font-headline-xl text-headline-xl text-primary font-bold">
                    {totalCount.toString().padStart(2, "0")}
                  </span>
                  <span className="font-label-md text-label-md text-on-surface-variant">{t("pages.agent_matches.txt_11")}</span>
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {t("pages.buyer_recent.txt_7")}</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[24px]">visibility</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-lg flex items-center justify-between shadow-sm">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">
                  {t("pages.buyer_recent.txt_8")}</span>
                <div className="flex items-baseline gap-space-xs mt-0.5">
                  <span className="font-headline-xl text-headline-xl text-secondary font-bold">{t("pages.agent.txt_15")}</span>
                  <span className="font-label-md text-label-md text-on-surface-variant">{t("pages.buyer_recent.txt_9")}</span>
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {t("pages.buyer_recent.txt_-")}</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-secondary-fixed/40 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[24px]">security</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-lg flex items-center justify-between shadow-sm">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">
                  {t("pages.buyer_recent.txt_11")}</span>
                <div className="flex items-baseline gap-space-xs mt-0.5">
                  <span className="font-headline-xl text-headline-xl text-primary font-bold">{t("pages.buyer_recent.txt_12")}</span>
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {t("pages.buyer_recent.txt_13")}</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[24px]">domain</span>
              </div>
            </div>
          </div>

          {/* List of Recent Views */}
          <div className="flex flex-col gap-space-md">
            {items.length === 0 ? (
              <div className="bg-surface-container-lowest p-space-xl rounded-xl text-center flex flex-col items-center justify-center gap-space-sm shadow-xs">
                <span className="material-symbols-outlined text-outline text-[48px]">history</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {t("pages.buyer_recent.txt_14")}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  {t("pages.buyer_recent.txt_15")}</p>
                <Link
                  href="/properties"
                  className="mt-space-xs inline-flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold"
                >
                  <span className="material-symbols-outlined text-[18px]">travel_explore</span>
                  <span>{t("pages.buyer_recent.txt_16")}</span>
                </Link>
              </div>
            ) : (
              items.map(({ viewId, viewedAt, prop, rawId }) => (
                <div
                  key={viewId}
                  className="bg-surface-container-lowest p-space-md rounded-xl shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-space-md border-l-4 border-primary"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-space-sm">
                      <span className="font-numerical-data text-primary font-bold">{prop.display_id}</span>
                      <span className="text-on-surface-variant text-label-sm font-label-sm">
                        {t("pages.buyer_recent.txt_17")}{viewedAt}
                      </span>
                    </div>
                    <Link href={`/properties/${rawId}`} className="font-headline-sm text-headline-sm text-primary font-bold hover:underline">
                      {prop.title}
                    </Link>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {t("pages.agent_matches.txt_17")}{prop.area}, {prop.upazila} {t("pages.agent_matches.txt_18")}{formatSize(prop.size_value, prop.size_unit, lang)}
                    </p>
                  </div>
                  <div className="flex items-center gap-space-md">
                    <div className="text-right">
                      <div className="font-headline-md font-numerical-data font-bold text-primary">
                        {formatPrice(prop.asking_price, lang)}
                      </div>
                    </div>
                    <Link
                      href={`/properties/${rawId}`}
                      className="px-3.5 py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary font-label-md text-label-md transition-colors"
                    >
                      {t("common.viewDetails")}</Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
