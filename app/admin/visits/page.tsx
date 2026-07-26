import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { count, eq, and, isNull, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { visits, properties, users, categories } from "@/db/schema";
import { adminUpdateVisitAction } from "@/lib/actions/visit";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string; status?: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page || 1));
  const filterStatus = params?.status;
  const db = await getDb();
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  // KPI Metrics
  const totalCount = await db
    .select({ count: count() })
    .from(visits)
    .where(isNull(visits.deleted_at))
    .get();

  const confirmedCount = await db
    .select({ count: count() })
    .from(visits)
    .where(and(eq(visits.status, "confirmed"), isNull(visits.deleted_at)))
    .get();

  const requestedCount = await db
    .select({ count: count() })
    .from(visits)
    .where(and(eq(visits.status, "requested"), isNull(visits.deleted_at)))
    .get();

  const completedCount = await db
    .select({ count: count() })
    .from(visits)
    .where(and(eq(visits.status, "completed"), isNull(visits.deleted_at)))
    .get();

  // All eligible agents for representative assignment
  const fieldAgents = await db
    .select({ id: users.id, name: users.name })
    .from(users)
    .where(and(eq(users.role, "agent"), isNull(users.deleted_at)))
    .all();

  // Query visits
  const conditions = [isNull(visits.deleted_at)];
  if (filterStatus && filterStatus !== "all") {
    conditions.push(eq(visits.status, filterStatus as any));
  }

  const rows = await db
    .select({
      visit: visits,
      property_id: properties.id,
      property_display_id: properties.display_id,
      property_auto_label: properties.auto_label,
      property_area: properties.area,
      category_name: categories.name_bn,
      buyer_name: users.name,
      buyer_mobile: users.mobile,
    })
    .from(visits)
    .innerJoin(properties, eq(visits.property_id, properties.id))
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .leftJoin(users, eq(visits.buyer_id, users.id))
    .where(and(...conditions))
    .orderBy(desc(visits.created_at))
    .limit(pageSize)
    .offset(offset)
    .all();

  return (
    <DashboardShell role="admin" title="Site Visits Management">
      <div className="w-full px-space-lg py-space-lg bg-surface">
        <div className="flex flex-col w-full space-y-space-md">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
            <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/admin">
              <span className="material-symbols-outlined text-[16px]">grid_view</span>
              <span>{t("pages.admin_agents.txt_1")}</span>
            </Link>
            <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
            <span className="text-on-surface-variant">{t("pages.admin_visits.txt_1")}</span>
            <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
            <span className="text-primary font-bold">{t("pages.admin_visits.txt_2")}</span>
          </nav>

          {/* Page Header */}
          <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-space-md bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm">
            <div className="flex flex-col space-y-0.5">
              <div className="flex items-center gap-space-xs">
                <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                  {t("pages.admin_visits.txt_3")}</h1>
                <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-DEFAULT bg-primary-container text-on-primary font-numerical-data">
                  FIELD ROSTER
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-4xl">
                {t("pages.admin_visits.txt_4")}</p>
            </div>

            {/* Filter Status Pills */}
            <div className="flex flex-wrap items-center gap-1 bg-surface-container-low p-1 rounded-DEFAULT">
              <Link
                href="/admin/visits"
                className={`px-3 py-1.5 rounded-DEFAULT font-label-md text-label-md ${
                  !filterStatus || filterStatus === "all" ? "bg-primary text-on-primary font-bold shadow-sm" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {t("pages.admin_users.txt_19")}</Link>
              <Link
                href="/admin/visits?status=requested"
                className={`px-3 py-1.5 rounded-DEFAULT font-label-md text-label-md ${
                  filterStatus === "requested" ? "bg-primary text-on-primary font-bold shadow-sm" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {t("pages.admin_visits.txt_5")}</Link>
              <Link
                href="/admin/visits?status=confirmed"
                className={`px-3 py-1.5 rounded-DEFAULT font-label-md text-label-md ${
                  filterStatus === "confirmed" ? "bg-primary text-on-primary font-bold shadow-sm" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {t("pages.admin_visits.txt_6")}</Link>
              <Link
                href="/admin/visits?status=completed"
                className={`px-3 py-1.5 rounded-DEFAULT font-label-md text-label-md ${
                  filterStatus === "completed" ? "bg-primary text-on-primary font-bold shadow-sm" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {t("status.completed")}</Link>
            </div>
          </header>

          {/* Metric KPI Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-space-md">
            <div className="relative bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
              <div className="flex items-start justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{t("pages.admin_visits.txt_7")}</span>
                <span className="p-2 rounded-DEFAULT bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                </span>
              </div>
              <div className="mt-2">
                <div className="font-headline-xl text-headline-xl text-primary font-numerical-data">
                  {totalCount?.count ?? 0} {t("pages.admin_approvals.txt_9")}</div>
              </div>
            </div>

            <div className="relative bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>
              <div className="flex items-start justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{t("pages.admin_visits.txt_8")}</span>
                <span className="p-2 rounded-DEFAULT bg-secondary-fixed text-on-secondary-fixed">
                  <span className="material-symbols-outlined text-[20px]">how_to_reg</span>
                </span>
              </div>
              <div className="mt-2">
                <div className="font-headline-xl text-headline-xl text-secondary font-numerical-data">
                  {confirmedCount?.count ?? 0} {t("pages.admin_approvals.txt_9")}</div>
              </div>
            </div>

            <div className="relative bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-container"></div>
              <div className="flex items-start justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{t("pages.admin_visits.txt_requested")}</span>
                <span className="p-2 rounded-DEFAULT bg-surface-container-high text-on-surface">
                  <span className="material-symbols-outlined text-[20px]">pending_actions</span>
                </span>
              </div>
              <div className="mt-2">
                <div className="font-headline-xl text-headline-xl text-on-surface font-numerical-data">
                  {requestedCount?.count ?? 0} {t("pages.admin_approvals.txt_9")}</div>
              </div>
            </div>

            <div className="relative bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-tertiary"></div>
              <div className="flex items-start justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">{t("pages.admin_visits.txt_completed")}</span>
                <span className="p-2 rounded-DEFAULT bg-surface-container text-primary">
                  <span className="material-symbols-outlined text-[20px]">task_alt</span>
                </span>
              </div>
              <div className="mt-2">
                <div className="font-headline-xl text-headline-xl text-primary font-numerical-data">
                  {completedCount?.count ?? 0} {t("pages.admin_approvals.txt_9")}</div>
              </div>
            </div>
          </section>

          {/* Master Table View */}
          <div className="bg-surface-container-lowest rounded-DEFAULT shadow-sm overflow-hidden flex flex-col">
            <div className="px-space-md py-space-sm bg-surface-container-low flex items-center justify-between">
              <div className="flex items-center gap-space-xs font-label-md text-label-md">
                <span className="material-symbols-outlined text-[18px] text-primary">gavel</span>
                <span className="text-primary font-bold">{t("pages.admin_visits.txt_site_inspections_roster")}</span>
                <span className="font-numerical-data text-label-sm px-2 py-0.5 rounded-DEFAULT bg-primary text-on-primary">
                  {rows.length} {t("pages.admin_visits.txt_12")}</span>
              </div>
              <div className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">
                Strict Rule: Property Reference Only (No Visit ID)
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-body-sm text-body-sm">
                <thead className="bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-wider select-none">
                  <tr>
                    <th className="py-3 px-3">{t("pages.admin_deals.txt_18")}</th>
                    <th className="py-3 px-3">{t("pages.admin_visits.txt_13")}</th>
                    <th className="py-3 px-3">{t("pages.admin_visits.txt_14")}</th>
                    <th className="py-3 px-3">{t("pages.admin_visits.txt_15")}</th>
                    <th className="py-3 px-3">{t("pages.admin_agents.txt_14")}</th>
                    <th className="py-3 px-3 text-right">{t("pages.admin_visits.txt_16")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container text-on-surface">
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-on-surface-variant">
                        {t("pages.admin_visits.txt_17")}</td>
                    </tr>
                  ) : (
                    rows.map((row) => (
                      <tr key={row.visit.id} className="hover:bg-surface-container-low transition-colors">
                        <td className="py-3 px-3">
                          <div className="flex flex-col">
                            <span className="font-numerical-data text-headline-sm text-primary font-bold">
                              {row.property_display_id}
                            </span>
                            <span className="font-label-sm text-label-sm text-on-surface-variant">
                              {row.property_auto_label || `${row.property_area}, চট্টগ্রাম`}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <div className="flex flex-col">
                            <span className="font-label-md font-bold text-on-surface">
                              {row.buyer_name || "নিবন্ধিত ক্রেতা"}
                            </span>
                            {row.buyer_mobile && (
                              <span className="font-numerical-data text-xs text-secondary font-semibold">
                                {row.buyer_mobile}
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <div className="flex flex-col">
                            <span className="font-bold text-on-surface">{row.visit.preferred_date}</span>
                            <span className="font-numerical-data text-label-md text-primary font-semibold">
                              {row.visit.preferred_time}
                            </span>
                            {row.visit.notes && (
                              <span className="text-[10px] text-on-surface-variant truncate max-w-xs">
                                {row.visit.notes}
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <form
                            action={async (fd: FormData) => {
                              "use server";
                              fd.set("visit_id", row.visit.id);
                              fd.set("intent", "assign");
                              await adminUpdateVisitAction(fd);
                            }}
                            className="flex items-center gap-1"
                          >
                            <select
                              name="assigned_user_id"
                              defaultValue={row.visit.assigned_user_id || ""}
                              className="px-2 py-1 text-xs bg-surface-container-low rounded border border-surface-container outline-none"
                            >
                              <option value="">{t("pages.admin_visits.txt_18")}</option>
                              {fieldAgents.map((ag) => (
                                <option key={ag.id} value={ag.id}>
                                  {ag.name}
                                </option>
                              ))}
                            </select>
                            <button
                              type="submit"
                              className="px-2 py-1 rounded bg-surface-container-high text-xs font-semibold text-primary hover:bg-surface-variant"
                            >
                              {t("pages.admin_visits.txt_19")}</button>
                          </form>
                        </td>

                        <td className="py-3 px-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-label-sm font-label-sm font-bold shadow-sm ${
                              row.visit.status === "confirmed"
                                ? "bg-secondary-fixed text-on-secondary-fixed"
                                : row.visit.status === "completed"
                                ? "bg-primary-container text-on-primary"
                                : row.visit.status === "cancelled"
                                ? "bg-error-container text-error"
                                : "bg-surface-container-high text-on-surface"
                            }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                            {row.visit.status.toUpperCase()}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {row.visit.status === "requested" && (
                              <form
                                action={async () => {
                                  "use server";
                                  const fd = new FormData();
                                  fd.set("visit_id", row.visit.id);
                                  fd.set("intent", "confirm");
                                  await adminUpdateVisitAction(fd);
                                }}
                              >
                                <button
                                  type="submit"
                                  className="px-2.5 py-1 rounded-DEFAULT bg-primary text-on-primary hover:bg-primary-container font-label-sm text-label-sm font-bold transition-colors shadow-sm cursor-pointer"
                                >
                                  {t("pages.admin_visits.txt_confirm")}</button>
                              </form>
                            )}

                            {row.visit.status === "confirmed" && (
                              <form
                                action={async () => {
                                  "use server";
                                  const fd = new FormData();
                                  fd.set("visit_id", row.visit.id);
                                  fd.set("intent", "complete");
                                  await adminUpdateVisitAction(fd);
                                }}
                              >
                                <button
                                  type="submit"
                                  className="px-2.5 py-1 rounded-DEFAULT bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-label-sm text-label-sm font-bold transition-colors shadow-sm cursor-pointer"
                                >
                                  {t("pages.admin_visits.txt_complete")}</button>
                              </form>
                            )}

                            {row.visit.status !== "completed" && row.visit.status !== "cancelled" && (
                              <form
                                action={async () => {
                                  "use server";
                                  const fd = new FormData();
                                  fd.set("visit_id", row.visit.id);
                                  fd.set("intent", "cancel");
                                  fd.set("cancel_reason", "প্রশাসনিক সিদ্ধান্তে বাতিল");
                                  await adminUpdateVisitAction(fd);
                                }}
                              >
                                <button
                                  type="submit"
                                  className="p-1 rounded-DEFAULT bg-surface-container-low text-error hover:bg-error-container transition-colors shadow-sm cursor-pointer"
                                  title={t("pages.admin_visits.title_22")}
                                >
                                  <span className="material-symbols-outlined text-[16px]">close</span>
                                </button>
                              </form>
                            )}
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
