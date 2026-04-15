import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, isNull, inArray, desc, sql } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { buyerRequirements, matches } from "@/db/schema";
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
    .from(buyerRequirements)
    .where(
      and(
        eq(buyerRequirements.buyer_id, session.user.id),
        isNull(buyerRequirements.deleted_at)
      )
    )
    .orderBy(desc(buyerRequirements.created_at))
    .all();

  // Get match count per requirement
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
    <DashboardShell role="buyer" title="Buyer My Requirements">
      <div className="bg-surface min-h-screen">
        <div className="w-full max-w-[1440px] mx-auto p-space-xl">
          <div className="flex flex-col w-full">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg mb-space-xl">
              <div>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider mb-1">
                  <span>{t("pages.buyer_requirements.txt_1")}</span>
                  <span>•</span>
                  <span className="text-secondary font-semibold">Requirement Ledger</span>
                </div>
                <h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight font-bold">
                  {t("pages.buyer_requirements_new.txt_1")}{" "}
                  <span className="font-body-lg text-body-lg text-on-surface-variant font-normal">
                    (My Purchase Requirements)
                  </span>
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  {t("pages.buyer_requirements.txt_2")}</p>
              </div>
              <div className="flex flex-wrap items-center gap-space-sm">
                <Link
                  href="/buyer/requirements/new"
                  className="bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-label-md text-label-md px-space-lg py-3 rounded-lg shadow-sm transition-all flex items-center gap-space-xs font-semibold"
                >
                  <span className="material-symbols-outlined text-[20px]">add_circle</span>
                  <span>{t("pages.buyer_requirements.txt_3")}</span>
                </Link>
              </div>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-space-md mb-space-xl">
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_requirements.txt_4")}</span>
                  <span className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                    {totalReqs.toString().padStart(2, "0")}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {t("pages.buyer_requirements.txt_5")}</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-headline-md">fact_check</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_requirements.txt_6")}</span>
                  <span className="font-headline-lg text-headline-lg text-secondary tracking-tight font-bold">
                    {activeReqs.toString().padStart(2, "0")}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {t("pages.buyer_requirements.txt_7")}</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-secondary-fixed/50 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-headline-md">radar</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_requirements.txt_8")}</span>
                  <span className="font-headline-lg text-headline-lg text-primary-container tracking-tight font-bold">
                    {totalMatches.toString().padStart(2, "0")}{" "}
                    <span className="font-label-md text-label-md text-on-surface-variant font-normal">
                      {t("pages.buyer_requirements.txt_9")}</span>
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {t("pages.buyer_requirements.txt_10")}</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-headline-md">view_in_ar_new</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between md:col-span-3 lg:col-span-1">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_requirements.txt_11")}</span>
                  <span className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-bold">
                    {t("pages.buyer_requirements.txt_12")}</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {t("pages.buyer_requirements.txt_13")}</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[28px]">verified</span>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-space-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left" id="requirementsTable">
                  <thead>
                    <tr className="bg-primary text-on-primary">
                      <th className="py-3.5 px-space-md font-label-sm text-label-sm uppercase tracking-wider">
                        {t("pages.buyer_requirements.txt_14")}</th>
                      <th className="py-3.5 px-space-md font-label-sm text-label-sm uppercase tracking-wider">
                        {t("property.category")}</th>
                      <th className="py-3.5 px-space-md font-label-sm text-label-sm uppercase tracking-wider">
                        {t("pages.admin_requirements_buyer.txt_8")}</th>
                      <th className="py-3.5 px-space-md font-label-sm text-label-sm uppercase tracking-wider">
                        {t("pages.buyer_requirements.txt_bdt")}</th>
                      <th className="py-3.5 px-space-md font-label-sm text-label-sm uppercase tracking-wider">
                        {t("pages.buyer_requirements.txt_16")}</th>
                      <th className="py-3.5 px-space-md font-label-sm text-label-sm uppercase tracking-wider">
                        {t("pages.buyer_requirements.txt_17")}</th>
                      <th className="py-3.5 px-space-md font-label-sm text-label-sm uppercase tracking-wider">
                        {t("pages.admin_agents.txt_14")}</th>
                      <th className="py-3.5 px-space-md font-label-sm text-label-sm uppercase tracking-wider">
                        {t("pages.buyer_requirements.txt_18")}</th>
                      <th className="py-3.5 px-space-md font-label-sm text-label-sm uppercase tracking-wider text-right">
                        {t("pages.admin_requirements_buyer.txt_10")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y-0 text-on-surface">
                    {rows.length === 0 ? (
                      <tr>
                        <td colSpan={9} className="py-8 text-center text-on-surface-variant font-body-md">
                          {t("pages.buyer_requirements.txt_19")}</td>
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
                          <tr
                            key={r.id}
                            className="requirement-row bg-surface-container-lowest hover:bg-surface-container-low transition-colors"
                          >
                            <td className="py-4 px-space-md">
                              <div className="flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-primary-container rounded-full"></span>
                                <div>
                                  <Link
                                    href={`/buyer/requirements/${r.id}`}
                                    className="font-numerical-data text-numerical-data font-bold text-primary block leading-none hover:underline"
                                  >
                                    {r.display_id}
                                  </Link>
                                  <span className="font-label-sm text-[10px] text-on-surface-variant uppercase">
                                    CTG-METRO
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 px-space-md">
                              <span className="font-label-md text-label-md font-semibold text-on-surface block">
                                {r.category}
                              </span>
                            </td>
                            <td className="py-4 px-space-md">
                              <div className="flex items-center gap-1.5 font-body-md text-body-md text-on-surface">
                                <span className="material-symbols-outlined text-[16px] text-secondary">
                                  location_on
                                </span>
                                <span>{parsedAreas.join(", ") || "যেকোনো এলাকা"}</span>
                              </div>
                            </td>
                            <td className="py-4 px-space-md">
                              <span className="font-numerical-data text-numerical-data font-bold text-on-surface block">
                                {t("pages.admin_deals.txt_6")}{r.budget_max.toLocaleString()}
                              </span>
                              {r.budget_min && (
                                <span className="font-label-sm text-label-sm text-on-surface-variant">
                                  {t("pages.buyer_requirements.txt_20")}{r.budget_min.toLocaleString()}
                                </span>
                              )}
                            </td>
                            <td className="py-4 px-space-md">
                              <span className="font-numerical-data text-numerical-data font-bold text-on-surface block">
                                {r.size_max} {r.size_unit}
                              </span>
                            </td>
                            <td className="py-4 px-space-md">
                              <Link
                                href="/buyer/matches"
                                className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-surface-container-low hover:bg-surface-container text-primary font-label-sm text-label-sm transition-colors group"
                              >
                                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                                <span className="font-bold">{mCount.toString().padStart(2, "0")} {t("pages.buyer_requirements.txt_21")}</span>
                                <span className="material-symbols-outlined text-[14px] group-hover:translate-x-0.5 transition-transform">
                                  arrow_forward
                                </span>
                              </Link>
                            </td>
                            <td className="py-4 px-space-md">
                              <span
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-label-sm text-label-sm font-semibold ${
                                  r.status === "active" || r.status === "approved"
                                    ? "bg-surface-container text-primary"
                                    : r.status === "pending_review"
                                    ? "bg-[#FEF7E8] text-[#7D5800]"
                                    : "bg-surface-container-high text-on-surface-variant"
                                }`}
                              >
                                <span>
                                  {r.status === "active" || r.status === "approved"
                                    ? "সক্রিয় (Active)"
                                    : r.status === "pending_review"
                                    ? "পর্যালোচনাধীন (Pending Review)"
                                    : r.status === "rejected"
                                    ? "বাতিল (Rejected)"
                                    : r.status}
                                </span>
                              </span>
                            </td>
                            <td className="py-4 px-space-md">
                              <span className="font-numerical-data text-numerical-data text-on-surface block">
                                {new Date(r.created_at).toLocaleDateString("bn-BD")}
                              </span>
                            </td>
                            <td className="py-4 px-space-md text-right">
                              <div className="flex items-center justify-end gap-1">
                                <Link
                                  href={`/buyer/requirements/${r.id}`}
                                  className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-lg transition-colors"
                                  title={t("common.viewDetails")}
                                >
                                  <span className="material-symbols-outlined text-[18px]">visibility</span>
                                </Link>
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
                              </div>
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
