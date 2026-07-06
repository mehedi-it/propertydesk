import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { and, eq, isNull, inArray, desc, sql } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { buyerRequirements, users, matches } from "@/db/schema";
import {
  adminApproveRequirementAction,
  adminRejectRequirementAction,
} from "@/lib/actions/requirement";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole(["admin"]);
  const db = await getDb();

  const rows = await db
    .select({
      req: buyerRequirements,
      buyerName: users.name,
      buyerMobile: users.mobile,
    })
    .from(buyerRequirements)
    .leftJoin(users, eq(buyerRequirements.buyer_id, users.id))
    .where(isNull(buyerRequirements.deleted_at))
    .orderBy(desc(buyerRequirements.created_at))
    .all();

  const totalCount = rows.length;
  const activeCount = rows.filter((r) => r.req.status === "active" || r.req.status === "approved").length;
  const pendingCount = rows.filter((r) => r.req.status === "pending_review" || r.req.status === "pending").length;
  const rejectedCount = rows.filter((r) => r.req.status === "rejected").length;

  return (
    <DashboardShell role="admin" title="Buyer Requirements Management">
      <div className="flex-1 w-full px-space-lg bg-surface">
        <div className="flex flex-col w-full">
          <div className="flex flex-col gap-space-md pb-space-xl pt-space-md">
            {/* Top Breadcrumb & Metadata Strip */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-label-sm">
                  <span>{t("pages.admin_agents.txt_1")}</span>
                  <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  <span className="text-primary font-bold">{t("pages.admin_matching_manual.label_buyer_requirements")}</span>
                </div>
                <div className="flex items-center gap-space-sm">
                  <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                    {t("pages.admin_requirements_buyer.txt_1")}</h1>
                  <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm font-semibold">
                    CTG-ZONE
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-space-sm">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low text-secondary font-label-md text-label-md font-semibold">
                  <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
                  <span>{t("pages.admin_requirements_buyer.txt_strict_admin_eyes_only")}</span>
                </div>
              </div>
            </div>

            {/* Top KPI Ribbons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
                  {t("pages.admin_requirements_buyer.txt_total")}</span>
                <span className="font-headline-xl text-headline-xl text-on-surface font-bold mt-1">
                  {totalCount.toString().padStart(2, "0")} <span className="font-label-lg font-normal">{t("pages.admin_approvals.txt_9")}</span>
                </span>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
                  {t("pages.admin_properties_new.txt_active")}</span>
                <span className="font-headline-xl text-headline-xl text-secondary font-bold mt-1">
                  {activeCount.toString().padStart(2, "0")} <span className="font-label-lg font-normal">{t("pages.admin_approvals.txt_9")}</span>
                </span>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
                  {t("pages.admin_requirements_buyer.txt_pending")}</span>
                <span className="font-headline-xl text-headline-xl text-amber-600 font-bold mt-1">
                  {pendingCount.toString().padStart(2, "0")} <span className="font-label-lg font-normal">{t("pages.admin_approvals.txt_9")}</span>
                </span>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider font-semibold">
                  {t("pages.admin_matching_settings.txt_rejected")}</span>
                <span className="font-headline-xl text-headline-xl text-error font-bold mt-1">
                  {rejectedCount.toString().padStart(2, "0")} <span className="font-label-lg font-normal">{t("pages.admin_approvals.txt_9")}</span>
                </span>
              </div>
            </div>

            {/* Main Table Container */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_buyer.txt_5")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_buyer.txt_admin_eyes_only")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_buyer.txt_7")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_buyer.txt_8")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_buyer.txt_9")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_agents.txt_14")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_offers.txt_16")}</th>
                      <th className="py-3.5 px-4 font-semibold text-right">{t("pages.admin_requirements_buyer.txt_10")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container text-body-sm font-body-sm text-on-surface">
                    {rows.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-on-surface-variant">
                          {t("pages.admin_requirements_buyer.txt_11")}</td>
                      </tr>
                    ) : (
                      rows.map(({ req, buyerName, buyerMobile }) => {
                        let parsedAreas: string[] = [];
                        try {
                          parsedAreas = JSON.parse(req.areas || "[]");
                        } catch {}

                        const isPending = req.status === "pending_review" || req.status === "pending";

                        return (
                          <tr key={req.id} className="hover:bg-surface-container-low transition-colors">
                            <td className="py-4 px-4 align-top">
                              <span className="font-numerical-data font-bold text-primary block">
                                {req.display_id}
                              </span>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <div className="flex flex-col">
                                <span className="font-semibold text-on-surface">{buyerName || "ক্রেতা"}</span>
                                <span className="font-numerical-data text-label-sm text-on-surface-variant">
                                  {buyerMobile}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <div className="flex flex-col">
                                <span className="font-semibold text-primary">{req.category}</span>
                                <span className="text-on-surface-variant text-label-sm">
                                  {req.size_max} {req.size_unit} ({req.size_max_sqft.toLocaleString()} {t("pages.admin_requirements_buyer.txt_12")}</span>
                              </div>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <span className="text-on-surface">{parsedAreas.join(", ") || "যেকোনো"}</span>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <span className="font-numerical-data font-bold text-primary">
                                {t("pages.admin_deals.txt_6")}{req.budget_max.toLocaleString()}
                              </span>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[12px] font-semibold ${
                                  req.status === "active" || req.status === "approved"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : isPending
                                    ? "bg-amber-100 text-amber-800"
                                    : "bg-surface-container-high text-on-surface-variant"
                                }`}
                              >
                                {req.status === "active" || req.status === "approved"
                                  ? "সক্রিয় (Active)"
                                  : isPending
                                  ? "অনুমোদন অপেক্ষমান"
                                  : req.status === "rejected"
                                  ? "বাতিল"
                                  : req.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <span className="font-numerical-data text-label-sm">
                                {new Date(req.created_at).toLocaleDateString("bn-BD")}
                              </span>
                            </td>
                            <td className="py-4 px-4 align-top text-right">
                              <div className="flex items-center justify-end gap-1.5 flex-wrap">
                                {isPending ? (
                                  <>
                                    <form action={adminApproveRequirementAction}>
                                      <input type="hidden" name="id" value={req.id} />
                                      <input type="hidden" name="type" value="buyer" />
                                      <button
                                        type="submit"
                                        className="px-2.5 py-1 rounded bg-primary text-on-primary hover:bg-primary-container font-label-sm text-label-sm font-semibold transition-colors"
                                      >
                                        {t("nav.approvals")}</button>
                                    </form>
                                    <form action={adminRejectRequirementAction}>
                                      <input type="hidden" name="id" value={req.id} />
                                      <input type="hidden" name="type" value="buyer" />
                                      <input type="hidden" name="reason" value={t("pages.admin_requirements_buyer.value_13")} />
                                      <button
                                        type="submit"
                                        className="px-2.5 py-1 rounded bg-error-container text-on-error-container hover:opacity-90 font-label-sm text-label-sm font-semibold transition-opacity"
                                      >
                                        {t("status.cancelled")}</button>
                                    </form>
                                  </>
                                ) : (
                                  <span className="text-on-surface-variant font-label-sm text-label-sm">
                                    {t("pages.admin_requirements_buyer.txt_14")}</span>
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
