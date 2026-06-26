import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, isNull, inArray, desc, sql } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { matches, properties, buyerRequirements, developerRequirements } from "@/db/schema";
import { runMatchingNowAction, adminApproveMatchAction, adminRejectMatchAction } from "@/lib/actions/matching";
import { formatSize, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole(["admin"]);
  const db = await getDb();

  // Fetch recent matches
  const rawMatches = await db
    .select({
      match: matches,
      property: properties,
    })
    .from(matches)
    .innerJoin(properties, eq(matches.property_id, properties.id))
    .where(isNull(matches.deleted_at))
    .orderBy(desc(matches.created_at))
    .limit(25)
    .all();

  // Metrics
  const buyerMatchesCountRes = await db
    .select({ count: sql<number>`count(*)` })
    .from(matches)
    .where(and(eq(matches.kind, "buyer_property"), isNull(matches.deleted_at)))
    .get();

  const devMatchesCountRes = await db
    .select({ count: sql<number>`count(*)` })
    .from(matches)
    .where(and(eq(matches.kind, "developer_land"), isNull(matches.deleted_at)))
    .get();

  const pendingCountRes = await db
    .select({ count: sql<number>`count(*)` })
    .from(matches)
    .where(and(eq(matches.status, "new"), isNull(matches.deleted_at)))
    .get();

  const approvedCountRes = await db
    .select({ count: sql<number>`count(*)` })
    .from(matches)
    .where(and(eq(matches.status, "approved"), isNull(matches.deleted_at)))
    .get();

  const buyerCount = buyerMatchesCountRes?.count || 0;
  const devCount = devMatchesCountRes?.count || 0;
  const pendingCount = pendingCountRes?.count || 0;
  const approvedCount = approvedCountRes?.count || 0;
  const totalMatches = buyerCount + devCount;

  return (
    <DashboardShell role="admin" title="Matching Center">
      <div className="flex-1 w-full px-space-lg bg-surface">
        <div className="flex flex-col w-full gap-space-md py-space-md">
          {/* Breadcrumbs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                <span>{t("pages.admin_agents.txt_1")}</span>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span>{t("nav.matching")}</span>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-primary font-bold">{t("pages.admin_matching.txt_1")}</span>
              </div>
              <div className="flex items-center gap-2 pt-0.5">
                <h1 className="font-headline-md text-headline-md text-primary font-bold tracking-tight">
                  {t("pages.admin_matching.txt_2")}</h1>
                <span className="px-2 py-0.5 bg-tertiary-container text-tertiary-fixed font-label-sm text-label-sm rounded-full font-bold uppercase tracking-wider">
                  Algorithmic Hub
                </span>
              </div>
            </div>
            {/* Top Action CTA Set */}
            <div className="flex items-center gap-space-xs flex-wrap">
              <Link
                href="/admin/matching/settings"
                className="flex items-center gap-1.5 px-3 py-2 bg-surface-container-high hover:bg-surface-variant text-on-surface font-label-md text-label-md rounded-lg transition-colors font-semibold"
              >
                <span className="material-symbols-outlined text-[18px]">tune</span>
                <span>{t("pages.admin_matching.txt_settings")}</span>
              </Link>
              <form
                action={async () => {
                  "use server";
                  await runMatchingNowAction();
                }}
              >
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-3 py-2 bg-surface-container-high hover:bg-surface-variant text-on-surface font-label-md text-label-md rounded-lg transition-colors font-semibold"
                >
                  <span className="material-symbols-outlined text-[18px]">sync</span>
                  <span>{t("pages.admin_matching.txt_run_matching_now")}</span>
                </button>
              </form>
              <Link
                href="/admin/matching/manual"
                className="flex items-center gap-1.5 px-3.5 py-2 bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md rounded-lg shadow-sm transition-colors font-semibold"
              >
                <span className="material-symbols-outlined text-[18px]">add_task</span>
                <span>{t("pages.admin_matching.txt_5")}</span>
              </Link>
              <Link
                href="/admin/matching/review"
                className="flex items-center gap-1.5 px-3.5 py-2 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-label-md text-label-md rounded-lg shadow-sm transition-colors font-bold"
              >
                <span className="material-symbols-outlined text-[18px]">rate_review</span>
                <span>{t("pages.admin_matching.txt_6")}{pendingCount})</span>
              </Link>
            </div>
          </div>

          {/* Banner */}
          <div className="bg-primary text-on-primary rounded-lg p-space-md shadow-sm relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md relative z-10">
              <div className="flex items-start gap-space-sm">
                <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-secondary-container text-[22px]">smart_toy</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-label-lg text-label-lg font-bold text-secondary-fixed">
                      {t("pages.admin_matching.txt_v42")}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary-container animate-pulse"></span>
                    <span className="font-label-sm text-label-sm text-primary-fixed-dim font-numerical-data">
                      Chattogram Grid Indexer
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-surface-container-high/90 max-w-4xl">
                    {t("pages.admin_matching.txt_8")}<span className="font-bold text-on-primary">{totalMatches} {t("pages.admin_approvals.txt_9")}</span> {t("pages.admin_matching.txt_9")}{" "}
                    <span className="font-bold text-secondary-fixed">{approvedCount} {t("pages.admin_approvals.txt_9")}</span> {t("pages.admin_matching.txt_suggested_match_-_not_a_guaran")}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Operational Statistics Ribbon */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-sm">
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {t("pages.admin_matching.txt_11")}</span>
                <span className="font-numerical-data text-headline-xl text-primary font-bold">
                  {buyerCount.toString().padStart(2, "0")}
                </span>
                <span className="font-label-sm text-label-sm text-secondary font-medium">Buyer Matches</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[22px]">person_pin_circle</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {t("pages.admin_matching.txt_12")}</span>
                <span className="font-numerical-data text-headline-xl text-primary font-bold">
                  {devCount.toString().padStart(2, "0")}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Dev-Land Matches</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[22px]">domain_add</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {t("pages.admin_matching.txt_13")}</span>
                <span className="font-numerical-data text-headline-xl text-secondary font-bold">
                  {pendingCount.toString().padStart(2, "0")}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Pending Scrutiny</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-secondary-fixed/30 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[22px]">pending_actions</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                  {t("pages.admin_matching.txt_14")}</span>
                <span className="font-numerical-data text-headline-xl text-emerald-700 font-bold">
                  {approvedCount.toString().padStart(2, "0")}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">Live on Platform</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700">
                <span className="material-symbols-outlined text-[22px]">verified</span>
              </div>
            </div>
          </div>

          {/* Recent Matches Table */}
          <div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden">
            <div className="p-space-md border-b border-surface-container flex items-center justify-between">
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                {t("pages.admin_matching.txt_matching_records")}</h2>
              <span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">
                {t("pages.admin_matching.txt_16")}{rawMatches.length} {t("pages.admin_matching.txt_17")}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-primary-container text-on-primary">
                  <tr className="font-label-sm text-label-sm uppercase tracking-wider">
                    <th className="py-3 px-space-md">{t("pages.admin_matching.txt_18")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_matching.txt_19")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_matching.txt_20")}</th>
                    <th className="py-3 px-space-md">{t("property.price")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_matching.txt_21")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_agents.txt_14")}</th>
                    <th className="py-3 px-space-md text-right">{t("common.actions")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container text-body-sm font-body-sm">
                  {rawMatches.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-on-surface-variant">
                        {t("pages.admin_matching.txt_quot_quot")}</td>
                    </tr>
                  ) : (
                    rawMatches.map(({ match, property }) => (
                      <tr key={match.id} className="hover:bg-surface-container-low transition-colors">
                        <td className="py-space-md px-space-md">
                          <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-numerical-data text-label-sm font-bold">
                              {match.score}%
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-surface-container text-primary font-label-sm text-[10px] font-bold uppercase">
                              {match.type}
                            </span>
                          </div>
                        </td>
                        <td className="py-space-md px-space-md">
                          <div className="flex flex-col">
                            <span className="font-numerical-data font-bold text-primary">{property.display_id}</span>
                            <span className="text-on-surface">{property.area}, {property.upazila}</span>
                          </div>
                        </td>
                        <td className="py-space-md px-space-md">
                          <span className="font-label-sm text-label-sm text-on-surface-variant">
                            {match.kind === "buyer_property" ? "ক্রেতা চাহিদা" : "ডেভেলপার জমি"}
                          </span>
                        </td>
                        <td className="py-space-md px-space-md">
                          <span className="font-numerical-data font-bold text-primary">
                            {formatPrice(property.asking_price, lang)}
                          </span>
                        </td>
                        <td className="py-space-md px-space-md">
                          <span className="font-numerical-data">
                            {formatSize(property.size_value, property.size_unit, lang)}
                          </span>
                        </td>
                        <td className="py-space-md px-space-md">
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-label-sm text-label-sm font-semibold ${
                              match.status === "approved"
                                ? "bg-emerald-100 text-emerald-800"
                                : match.status === "new"
                                ? "bg-amber-100 text-amber-800"
                                : "bg-surface-container-high text-on-surface-variant"
                            }`}
                          >
                            {match.status === "approved"
                              ? "অনুমোদিত (Approved)"
                              : match.status === "new"
                              ? "নতুন রিভিউ (New)"
                              : match.status}
                          </span>
                        </td>
                        <td className="py-space-md px-space-md text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {match.status !== "approved" && (
                              <form action={adminApproveMatchAction}>
                                <input type="hidden" name="match_id" value={match.id} />
                                <button
                                  type="submit"
                                  className="px-2.5 py-1 bg-primary text-on-primary rounded font-label-sm text-label-sm font-semibold hover:bg-primary-container transition-colors"
                                >
                                  {t("nav.approvals")}</button>
                              </form>
                            )}
                            <Link
                              href="/admin/matching/review"
                              className="p-1 rounded bg-surface-container text-primary hover:bg-surface-container-high transition-colors text-label-sm font-label-sm px-2 py-1"
                            >
                              {t("pages.admin_matching.txt_23")}</Link>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
