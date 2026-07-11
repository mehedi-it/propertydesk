import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { and, eq, isNull, inArray, desc, sql } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { developerRequirements, users } from "@/db/schema";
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
      req: developerRequirements,
      devName: users.name,
      devMobile: users.mobile,
    })
    .from(developerRequirements)
    .leftJoin(users, eq(developerRequirements.developer_id, users.id))
    .where(isNull(developerRequirements.deleted_at))
    .orderBy(desc(developerRequirements.created_at))
    .all();

  const totalCount = rows.length;
  const activeCount = rows.filter((r) => r.req.status === "active" || r.req.status === "approved").length;
  const pendingCount = rows.filter((r) => r.req.status === "pending_review" || r.req.status === "pending").length;
  const rejectedCount = rows.filter((r) => r.req.status === "rejected").length;

  return (
    <DashboardShell role="admin" title="Developer Requirements Management">
      <div className="flex-1 w-full px-space-lg bg-surface">
        <div className="flex flex-col w-full">
          <div className="flex flex-col gap-space-md pb-space-xl pt-space-md">
            {/* Sub-Header */}
            <div className="py-space-md flex flex-col md:flex-row md:items-center md:justify-between gap-space-sm border-b border-surface-container-high/60">
              <div className="flex flex-col gap-1">
                <nav className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
                  <span>{t("pages.admin_agents.txt_1")}</span>
                  <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  <span className="text-primary font-bold">{t("pages.admin_matching_manual.label_developer_requirements")}</span>
                </nav>
                <div className="flex items-center gap-space-sm pt-0.5">
                  <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                    {t("pages.admin_requirements_developer.txt_1")}</h1>
                  <span className="bg-surface-container-highest text-primary font-numerical-data text-label-sm px-2 py-0.5 rounded-full font-bold">
                    CTG-DEV-PIPELINE
                  </span>
                </div>
              </div>
            </div>

            {/* Pipeline Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md my-space-sm">
              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-wider">
                  {t("pages.admin_requirements_developer.txt_2")}</span>
                <span className="font-headline-xl text-headline-xl text-primary font-numerical-data font-bold mt-1">
                  {totalCount.toString().padStart(2, "0")} <span className="font-label-lg font-normal">{t("pages.admin_approvals.txt_9")}</span>
                </span>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-wider">
                  {t("pages.admin_requirements_developer.txt_3")}</span>
                <span className="font-headline-xl text-headline-xl text-secondary font-numerical-data font-bold mt-1">
                  {activeCount.toString().padStart(2, "0")} <span className="font-label-lg font-normal">{t("pages.admin_approvals.txt_9")}</span>
                </span>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-wider">
                  {t("pages.admin.txt_13")}</span>
                <span className="font-headline-xl text-headline-xl text-amber-600 font-numerical-data font-bold mt-1">
                  {pendingCount.toString().padStart(2, "0")} <span className="font-label-lg font-normal">{t("pages.admin_approvals.txt_9")}</span>
                </span>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between">
                <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-wider">
                  {t("pages.admin_requirements_developer.txt_4")}</span>
                <span className="font-headline-xl text-headline-xl text-error font-numerical-data font-bold mt-1">
                  {rejectedCount.toString().padStart(2, "0")} <span className="font-label-lg font-normal">{t("pages.admin_approvals.txt_9")}</span>
                </span>
              </div>
            </div>

            {/* Table */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_buyer.txt_5")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_developer.txt_5")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_buyer.txt_8")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_developer.txt_6")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_developer.txt_7")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_requirements_developer.txt_8")}</th>
                      <th className="py-3.5 px-4 font-semibold">{t("pages.admin_agents.txt_14")}</th>
                      <th className="py-3.5 px-4 font-semibold text-right">{t("pages.admin_requirements_buyer.txt_10")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container text-body-sm font-body-sm text-on-surface">
                    {rows.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-on-surface-variant">
                          {t("pages.admin_requirements_developer.txt_9")}</td>
                      </tr>
                    ) : (
                      rows.map(({ req, devName, devMobile }) => {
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
                                <span className="font-semibold text-on-surface">{req.company_name}</span>
                                <span className="font-numerical-data text-label-sm text-on-surface-variant">
                                  {devName} ({devMobile})
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <span className="text-on-surface">{parsedAreas.join(", ") || "যেকোনো এলাকা"}</span>
                            </td>
                            <td className="py-4 px-4 align-top">
                              <span className="font-numerical-data font-semibold">
                                {req.size_min ? `${req.size_min} - ` : ""}
                                {req.size_max} {req.size_unit}
                              </span>
                            </td>
                            <td className="py-4 px-4 align-top">
                              {req.road_width_min ? `${req.road_width_min} ফুট` : "—"}
                            </td>
                            <td className="py-4 px-4 align-top">{req.ratio || "৫০:৫০"}</td>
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
                            <td className="py-4 px-4 align-top text-right">
                              <div className="flex items-center justify-end gap-1.5 flex-wrap">
                                {isPending ? (
                                  <>
                                    <form action={adminApproveRequirementAction}>
                                      <input type="hidden" name="id" value={req.id} />
                                      <input type="hidden" name="type" value="developer" />
                                      <button
                                        type="submit"
                                        className="px-2.5 py-1 rounded bg-primary text-on-primary hover:bg-primary-container font-label-sm text-label-sm font-semibold transition-colors"
                                      >
                                        {t("nav.approvals")}</button>
                                    </form>
                                    <form action={adminRejectRequirementAction}>
                                      <input type="hidden" name="id" value={req.id} />
                                      <input type="hidden" name="type" value="developer" />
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
