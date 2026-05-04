import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, isNull, inArray, desc, sql } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { developerRequirements, matches } from "@/db/schema";
import { cancelRequirementAction } from "@/lib/actions/requirement";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const rows = await db
    .select()
    .from(developerRequirements)
    .where(
      and(
        eq(developerRequirements.developer_id, session.user.id),
        isNull(developerRequirements.deleted_at)
      )
    )
    .orderBy(desc(developerRequirements.created_at))
    .all();

  const matchCounts: Record<string, number> = {};
  for (const r of rows) {
    const mRes = await db
      .select({ count: sql<number>`count(*)` })
      .from(matches)
      .where(
        and(
          eq(matches.requirement_id, r.id),
          eq(matches.status, "approved"),
          isNull(matches.deleted_at)
        )
      )
      .get();
    matchCounts[r.id] = mRes?.count || 0;
  }

  const totalReqs = rows.length;
  const activeReqs = rows.filter((r) => r.status === "active" || r.status === "approved").length;
  const totalMatches = Object.values(matchCounts).reduce((a, b) => a + b, 0);

  return (
    <DashboardShell role="developer" title="Developer Land Requirements">
      <div className="w-full bg-surface-bright min-h-screen">
        <div className="w-full px-space-lg py-space-md">
          <div className="flex flex-col w-full">
            {/* Top Utility Context & Breadcrumbs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs pb-space-sm">
              <div className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/developer/requirements">
                  <span className="material-symbols-outlined text-[16px]">dashboard</span>
                  <span>{t("pages.admin_agents.txt_1")}</span>
                </Link>
                <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
                <span className="text-on-surface font-semibold">{t("pages.developer_requirements.txt_land_requirements")}</span>
              </div>
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                <span className="inline-flex w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                <span className="font-numerical-data text-numerical-data">CDA DAP-2041</span>
                <span>{t("pages.developer_requirements.txt_2")}</span>
              </div>
            </div>

            {/* Header Banner Area */}
            <div className="mt-space-xs p-space-lg rounded-xl bg-surface-container-lowest shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-space-md">
              <div className="space-y-1">
                <div className="flex items-center gap-space-sm flex-wrap">
                  <h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                    {t("pages.developer_requirements.txt_3")}</h1>
                  <span className="px-2.5 py-1 rounded bg-surface-container-high text-primary font-label-sm text-label-sm tracking-wide">
                    Developer Land Requirements Ledger
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
                  {session.user.name || "কর্ণফুলী ডেভেলপার্স লিঃ"}{t("pages.developer_requirements.txt_-")}</p>
              </div>
              {/* Actions */}
              <div className="flex items-center gap-space-sm shrink-0 flex-wrap">
                <Link
                  href="/developer/requirements/new"
                  className="h-10 px-space-lg rounded-lg bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-lg text-label-lg flex items-center gap-space-xs shadow-md transition-all active:scale-[0.99] font-bold"
                >
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    add_circle
                  </span>
                  <span>{t("pages.developer_requirements.txt_5")}</span>
                </Link>
              </div>
            </div>

            {/* Summary Metric Strip */}
            <div className="mt-space-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md">
              <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm relative overflow-hidden flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-on-surface-variant font-medium">
                    {t("pages.developer_requirements.txt_total_reqs")}</span>
                  <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">inventory_2</span>
                  </div>
                </div>
                <div className="mt-space-sm flex items-baseline gap-space-xs">
                  <span className="font-headline-xl text-headline-xl text-primary font-bold font-numerical-data">
                    {totalReqs.toString().padStart(2, "0")}
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant">{t("pages.developer_requirements.txt_7")}</span>
                </div>
              </div>
              <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm relative overflow-hidden flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-on-surface-variant font-medium">
                    {t("pages.developer_requirements.txt_active")}</span>
                  <div className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[20px]">sync</span>
                  </div>
                </div>
                <div className="mt-space-sm flex items-baseline gap-space-xs">
                  <span className="font-headline-xl text-headline-xl text-secondary font-bold font-numerical-data">
                    {activeReqs.toString().padStart(2, "0")}
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant">{t("pages.developer_requirements.txt_9")}</span>
                </div>
              </div>
              <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm relative overflow-hidden flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-label-md text-label-md text-on-surface-variant font-medium">
                    {t("pages.developer_requirements.txt_matched_land")}</span>
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-700">
                    <span className="material-symbols-outlined text-[20px]">domain_verification</span>
                  </div>
                </div>
                <div className="mt-space-sm flex items-baseline gap-space-xs">
                  <span className="font-headline-xl text-headline-xl text-emerald-700 font-bold font-numerical-data">
                    {totalMatches.toString().padStart(2, "0")}
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant">{t("pages.developer_requirements.txt_11")}</span>
                </div>
              </div>
            </div>

            {/* High-Density Institutional Table Container */}
            <div className="mt-space-md rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden flex flex-col">
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse min-w-[1000px]">
                  <thead>
                    <tr className="bg-primary text-on-primary font-label-sm text-label-sm tracking-wider uppercase">
                      <th className="py-3.5 px-4 font-semibold">{t("pages.buyer_requirements.txt_14")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.developer_requirements.txt_12")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_buyer.txt_8")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.developer_requirements.txt_13")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_developer.txt_7")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.developer_requirements.txt_14")}</th>
                      <th className="py-3.5 px-4 font-semibold text-center">{t("nav.matches")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_agents.txt_14")}</th>
                      <th className="py-3.5 px-4 font-semibold text-right">{t("pages.admin_requirements_buyer.txt_10")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-0 text-on-surface font-body-sm text-body-sm">
                    {rows.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="py-8 text-center text-on-surface-variant">
                          {t("pages.developer_requirements.txt_15")}</td>
                      </tr>
                    ) : (
                      rows.map((r) => {
                        let parsedAreas: string[] = [];
                        try {
                          parsedAreas = JSON.parse(r.areas || "[]");
                        } catch {
                          parsedAreas = [];
                        }
                        const mCount = matchCounts[r.id] || 0;

                        return (
                          <tr key={r.id} className="hover:bg-surface-container-low/70 transition-colors">
                            <td className="py-4 px-4 align-top">
                              <span className="font-numerical-data font-bold text-primary block">
                                {r.display_id}
                              </span>
                            </td>
                            <td className="py-4 px-4 align-top">{r.company_name}</td>
                            <td className="py-4 px-4 align-top">{parsedAreas.join(", ") || "যেকোনো এলাকা"}</td>
                            <td className="py-4 px-4 align-top">
                              <span className="font-numerical-data font-semibold">
                                {r.size_min ? `${r.size_min} - ` : ""}
                                {r.size_max} {r.size_unit}
                              </span>
                            </td>
                            <td className="py-4 px-4 align-top">
                              {r.road_width_min ? `${r.road_width_min} ফুট` : "—"}
                            </td>
                            <td className="py-4 px-4 align-top">{r.ratio || "৫০:৫০"}</td>
                            <td className="py-4 px-4 align-top text-center">
                              <Link
                                href="/developer/matches"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-primary font-numerical-data font-bold hover:bg-surface-container-high transition-colors"
                              >
                                {mCount} {t("pages.admin_approvals.txt_9")}</Link>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[12px] font-semibold ${
                                  r.status === "active" || r.status === "approved"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : r.status === "pending_review"
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-surface-container-high text-on-surface-variant"
                                }`}
                              >
                                {r.status === "active" || r.status === "approved"
                                  ? "সক্রিয় (Active)"
                                  : r.status === "pending_review"
                                  ? "পর্যালোচনাধীন"
                                  : r.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 align-top text-right">
                              {r.status !== "cancelled" && (
                                <form action={cancelRequirementAction}>
                                  <input type="hidden" name="id" value={r.id} />
                                  <button
                                    type="submit"
                                    className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error-container/50 rounded-lg transition-colors"
                                    title={t("pages.buyer_requirements.title_22")}
                                  >
                                    <span className="material-symbols-outlined text-[18px]">cancel</span>
                                  </button>
                                </form>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
