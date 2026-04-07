import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { count, eq, and, isNull, desc, or } from "drizzle-orm";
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
  const agent = await requireRole("agent");
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page || 1));
  const filterStatus = params?.status;
  const db = await getDb();
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  // KPI stats
  const totalCount = await db
    .select({ count: count() })
    .from(visits)
    .where(and(eq(visits.assigned_user_id, agent.id), isNull(visits.deleted_at)))
    .get();

  const upcomingCount = await db
    .select({ count: count() })
    .from(visits)
    .where(
      and(
        eq(visits.assigned_user_id, agent.id),
        or(eq(visits.status, "confirmed"), eq(visits.status, "requested")),
        isNull(visits.deleted_at)
      )
    )
    .get();

  const completedCount = await db
    .select({ count: count() })
    .from(visits)
    .where(
      and(
        eq(visits.assigned_user_id, agent.id),
        eq(visits.status, "completed"),
        isNull(visits.deleted_at)
      )
    )
    .get();

  const rescheduledCount = await db
    .select({ count: count() })
    .from(visits)
    .where(
      and(
        eq(visits.assigned_user_id, agent.id),
        eq(visits.status, "rescheduled"),
        isNull(visits.deleted_at)
      )
    )
    .get();

  // Query conditions
  const conditions = [
    eq(visits.assigned_user_id, agent.id),
    isNull(visits.deleted_at),
  ];
  if (filterStatus) {
    conditions.push(eq(visits.status, filterStatus as any));
  }

  const rows = await db
    .select({
      visit: visits,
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
    <DashboardShell role="agent" title="Assigned Site Visits">
      <div className="w-full bg-background px-gutter min-h-screen">
        <div className="flex flex-col w-full">
          <div className="max-w-[1600px] mx-auto w-full py-space-md flex flex-col gap-space-lg">
            {/* Top Breadcrumb & Metadata strip */}
            <div className="flex flex-wrap items-center justify-between gap-space-sm bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-primary text-[20px]">assignment_turned_in</span>
                <span className="font-label-sm text-on-surface-variant uppercase tracking-wider">{t("pages.agent_visits.txt_1")}</span>
                <span className="text-outline-variant font-label-sm">/</span>
                <span className="font-label-md text-primary font-semibold">{t("pages.agent_visits.txt_2")}</span>
              </div>
              <div className="flex items-center gap-space-md">
                <span className="inline-flex items-center gap-1.5 px-space-sm py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm">
                  <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                  {t("pages.agent_visits.txt_3")}</span>
                <span className="font-numerical-data text-on-surface-variant text-label-sm">
                  {t("pages.agent_visits.txt_4")}<strong className="text-on-surface">{agent.name}</strong>
                </span>
              </div>
            </div>

            {/* Screen Title */}
            <div className="flex flex-col gap-space-md">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
                <div className="flex flex-col">
                  <h1 className="font-headline-xl text-primary tracking-tight">
                    {t("pages.agent_visits.txt_assigned_field_inspections")}</h1>
                  <p className="font-body-md text-on-surface-variant mt-1 max-w-4xl">
                    {t("pages.agent_visits.txt_6")}</p>
                </div>
              </div>

              {/* Protocol directive */}
              <div className="relative overflow-hidden bg-primary-container text-on-primary p-space-md rounded-lg shadow-sm">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-space-md relative z-10">
                  <div className="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]">verified_user</span>
                  </div>
                  <div className="flex flex-col grow">
                    <div className="flex items-center gap-space-xs">
                      <span className="font-label-lg text-secondary-fixed">{t("pages.agent_visits.txt_-_mandatory_field_compliance")}</span>
                      <span className="px-1.5 py-0.2 rounded bg-surface-container-highest/20 font-label-sm text-surface-container-highest">{t("pages.agent_visits.txt_8")}</span>
                    </div>
                    <p className="font-body-md text-surface-container-highest mt-0.5 leading-relaxed">
                      {t("pages.agent_visits.txt_propertydesk")}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Statistics KPIs Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-on-surface-variant uppercase tracking-wider">{t("pages.agent_visits.txt_10")}</span>
                  <span className="font-headline-xl text-primary font-bold mt-1">
                    {totalCount?.count ?? 0} <span className="font-body-sm font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span>
                  </span>
                  <span className="font-body-sm text-on-surface-variant mt-0.5">{t("pages.agent_visits.txt_11")}</span>
                </div>
                <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[26px]">fact_check</span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-secondary font-semibold uppercase tracking-wider">{t("pages.agent_visits.txt_12")}</span>
                  <span className="font-headline-xl text-secondary font-bold mt-1">
                    {upcomingCount?.count ?? 0} <span className="font-body-sm font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span>
                  </span>
                  <span className="font-body-sm text-on-surface-variant mt-0.5">{t("pages.agent_visits.txt_13")}</span>
                </div>
                <div className="w-12 h-12 rounded-lg bg-secondary-fixed/30 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[26px]">alarm_on</span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-primary-fixed-variant uppercase tracking-wider">{t("pages.agent_visits.txt_14")}</span>
                  <span className="font-headline-xl text-primary font-bold mt-1">
                    {completedCount?.count ?? 0} <span className="font-body-sm font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span>
                  </span>
                  <span className="font-body-sm text-on-surface-variant mt-0.5">{t("pages.agent_visits.txt_15")}</span>
                </div>
                <div className="w-12 h-12 rounded-lg bg-surface-container-high text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[26px]">task_alt</span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-on-secondary-container uppercase tracking-wider">{t("pages.agent_visits.txt_16")}</span>
                  <span className="font-headline-xl text-secondary font-bold mt-1">
                    {rescheduledCount?.count ?? 0} <span className="font-body-sm font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span>
                  </span>
                  <span className="font-body-sm text-on-surface-variant mt-0.5">{t("pages.agent_visits.txt_17")}</span>
                </div>
                <div className="w-12 h-12 rounded-lg bg-secondary-container/20 text-on-secondary-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[26px]">update</span>
                </div>
              </div>
            </div>

            {/* Main List */}
            <div className="flex flex-col gap-space-md">
              <div className="flex flex-wrap items-center justify-between gap-space-sm pb-1">
                <div className="flex items-center gap-space-xs">
                  <span className="font-headline-md text-primary">{t("pages.agent_visits.txt_18")}</span>
                  <span className="font-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface font-semibold">
                    {rows.length} {t("pages.admin_matching.txt_17")}</span>
                </div>
                <div className="flex items-center gap-1 bg-surface-container-low p-1 rounded-DEFAULT">
                  <Link
                    href="/agent/visits"
                    className={`px-space-sm py-1 rounded-DEFAULT font-label-sm ${
                      !filterStatus ? "bg-primary text-on-primary" : "text-on-surface-variant"
                    }`}
                  >
                    {t("pages.admin_users.txt_19")}</Link>
                  <Link
                    href="/agent/visits?status=confirmed"
                    className={`px-space-sm py-1 rounded-DEFAULT font-label-sm ${
                      filterStatus === "confirmed" ? "bg-primary text-on-primary" : "text-on-surface-variant"
                    }`}
                  >
                    {t("pages.admin_visits.txt_6")}</Link>
                  <Link
                    href="/agent/visits?status=completed"
                    className={`px-space-sm py-1 rounded-DEFAULT font-label-sm ${
                      filterStatus === "completed" ? "bg-primary text-on-primary" : "text-on-surface-variant"
                    }`}
                  >
                    {t("status.completed")}</Link>
                </div>
              </div>

              {rows.length === 0 ? (
                <div className="p-12 text-center bg-surface-container-lowest rounded-xl shadow-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-4xl mb-2 text-outline">assignment_late</span>
                  <p className="font-body-lg font-semibold">{t("pages.agent_visits.txt_19")}</p>
                </div>
              ) : (
                rows.map((row) => (
                  <article
                    key={row.visit.id}
                    className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all"
                  >
                    <div className="h-1.5 w-full bg-secondary-container"></div>
                    <div className="p-space-md flex flex-col gap-space-md">
                      <div className="flex flex-wrap items-start justify-between gap-space-sm">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-space-xs">
                            <span className="px-space-xs py-0.5 rounded bg-primary-container text-on-primary font-numerical-data text-label-md">
                              {row.property_display_id}
                            </span>
                            <span className="px-space-xs py-0.5 rounded bg-surface-container-high text-primary font-label-sm uppercase">
                              {row.category_name || "প্রপার্টি"}
                            </span>
                          </div>
                          <h2 className="font-headline-md text-primary mt-1">
                            {row.property_auto_label || `${row.property_area}, চট্টগ্রাম`}
                          </h2>
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-space-md py-1 rounded-full bg-surface-container text-on-surface font-label-md font-semibold">
                          <span className="w-2 h-2 rounded-full bg-secondary"></span>
                          {row.visit.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm bg-surface-container-low/70 p-space-md rounded-DEFAULT">
                        <div className="flex items-start gap-space-sm">
                          <div className="w-8 h-8 rounded bg-surface-container-high text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[18px]">event</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-sm text-on-surface-variant uppercase">{t("pages.agent_visits.txt_20")}</span>
                            <span className="font-label-lg text-primary font-semibold">
                              {row.visit.preferred_date}
                            </span>
                            <span className="font-numerical-data text-secondary text-label-md">
                              {row.visit.preferred_time}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-start gap-space-sm">
                          <div className="w-8 h-8 rounded bg-surface-container-high text-primary flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-[18px]">person</span>
                          </div>
                          <div className="flex flex-col">
                            <span className="font-label-sm text-on-surface-variant uppercase">{t("pages.admin_visits.txt_13")}</span>
                            <span className="font-label-md text-on-surface font-semibold">
                              {row.buyer_name || "নিবন্ধিত ক্রেতা"}
                            </span>
                            {row.buyer_mobile && (
                              <span className="font-body-sm text-on-surface-variant font-mono">
                                {row.buyer_mobile}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {row.visit.notes && (
                        <div className="p-space-sm bg-surface-container rounded-DEFAULT flex items-start gap-space-sm">
                          <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
                            notes
                          </span>
                          <div className="flex flex-col">
                            <span className="font-label-sm text-secondary font-semibold uppercase">{t("pages.agent_visits.txt_21")}</span>
                            <p className="font-body-sm text-on-surface mt-0.5">{row.visit.notes}</p>
                          </div>
                        </div>
                      )}

                      {/* Complete inspection action */}
                      {row.visit.status !== "completed" && row.visit.status !== "cancelled" && (
                        <div className="flex items-center justify-end gap-space-sm pt-space-xs border-t border-surface-container">
                          <form
                            action={async (fd: FormData) => {
                              "use server";
                              fd.set("visit_id", row.visit.id);
                              fd.set("intent", "complete");
                              await adminUpdateVisitAction(fd);
                            }}
                            className="flex items-center gap-2"
                          >
                            <input
                              type="text"
                              name="feedback"
                              placeholder={t("pages.agent_visits.placeholder_22")}
                              className="px-3 py-1.5 text-xs bg-surface-container-low rounded border border-surface-container outline-none"
                            />
                            <button
                              type="submit"
                              className="px-space-md py-1.5 rounded bg-primary text-on-primary hover:bg-primary-container font-label-sm font-semibold transition-colors flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-[16px]">check_circle</span>
                              <span>{t("pages.agent_visits.txt_23")}</span>
                            </button>
                          </form>
                        </div>
                      )}
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
