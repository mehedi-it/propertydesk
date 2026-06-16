import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { auditLogs, users } from "@/db/schema";
import { eq, and, desc, sql, like, isNull, gte } from "drizzle-orm";
import Link from "next/link";
import { toBengaliDigits } from "@/lib/format";

interface PageProps {
  searchParams: Promise<{
    user?: string;
    action?: string;
    days?: string;
    page?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const db = await getDb();
  const params = await searchParams;

  const userQuery = params.user?.trim() || "";
  const currentAction = params.action || "all";
  const daysParam = params.days || "30";
  const page = Math.max(1, parseInt(params.page || "1", 10));
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  const now = Date.now();
  const conditions = [isNull(auditLogs.deleted_at)];

  if (daysParam !== "all") {
    const days = parseInt(daysParam, 10) || 30;
    const since = now - days * 24 * 60 * 60 * 1000;
    conditions.push(gte(auditLogs.created_at, since));
  }

  if (currentAction !== "all") {
    conditions.push(eq(auditLogs.action, currentAction));
  }

  if (userQuery) {
    conditions.push(
      sql`(${auditLogs.user_id} LIKE ${`%${userQuery}%`} OR ${users.name} LIKE ${`%${userQuery}%`} OR ${users.mobile} LIKE ${`%${userQuery}%`})`
    );
  }

  // 1. KPI Aggregates via SQL
  const since24h = now - 24 * 60 * 60 * 1000;
  const [metrics] = await db
    .select({
      totalCount: sql<number>`COUNT(*)`,
      count24h: sql<number>`SUM(CASE WHEN ${auditLogs.created_at} >= ${since24h} THEN 1 ELSE 0 END)`,
      uniqueUsers: sql<number>`COUNT(DISTINCT ${auditLogs.user_id})`,
    })
    .from(auditLogs)
    .where(isNull(auditLogs.deleted_at));

  const totalCount = Number(metrics?.totalCount || 0);
  const count24h = Number(metrics?.count24h || 0);
  const uniqueUsers = Number(metrics?.uniqueUsers || 0);

  // 2. Filtered total count
  const [countRes] = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(auditLogs)
    .leftJoin(users, eq(auditLogs.user_id, users.id))
    .where(and(...conditions));
  const filteredCount = Number(countRes?.count || 0);
  const totalPages = Math.ceil(filteredCount / pageSize);

  // 3. Paginated logs
  const logs = await db
    .select({
      id: auditLogs.id,
      user_id: auditLogs.user_id,
      action: auditLogs.action,
      record_type: auditLogs.record_type,
      record_id: auditLogs.record_id,
      previous_value: auditLogs.previous_value,
      updated_value: auditLogs.updated_value,
      ip_address: auditLogs.ip_address,
      reason: auditLogs.reason,
      created_at: auditLogs.created_at,
      userName: users.name,
      userRole: users.role,
      userMobile: users.mobile,
    })
    .from(auditLogs)
    .leftJoin(users, eq(auditLogs.user_id, users.id))
    .where(and(...conditions))
    .orderBy(desc(auditLogs.created_at))
    .limit(pageSize)
    .offset(offset);

  return (
    <DashboardShell role="admin" title="Audit Logs">
      <div className="w-full bg-surface min-h-screen px-space-lg py-space-md">
        <div className="w-full max-w-[1600px] mx-auto flex flex-col gap-space-lg pb-16">
          {/* Screen Title & Top Actions Bar */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-md">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider mb-1">
                <span className="inline-block w-2 h-2 rounded-full bg-secondary"></span>
                <span>Security &amp; Operational Governance Ledger</span>
                <span className="text-outline">/</span>
                <span className="font-numerical-data text-on-surface font-bold">Node CTG-AUDIT-CORE-01</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {t("pages.admin_audit.txt_fiduciary_audit_trail_amp_syst")}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                {t("pages.admin_audit.txt_2")}</p>
            </div>
            <div className="flex items-center gap-space-sm shrink-0">
              <Link
                href="/admin/audit"
                className="flex items-center gap-space-xs px-space-md py-2 rounded-lg bg-surface-container-high hover:bg-surface-container text-on-surface font-label-md text-label-md transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">restart_alt</span>
                <span>{t("pages.admin_audit.txt_3")}</span>
              </Link>
              <Link
                href="/api/export/csv?type=audit"
                className="flex items-center gap-space-xs px-space-md py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md transition-all shadow-md"
              >
                <span className="material-symbols-outlined text-[18px]">file_download</span>
                <span>{t("pages.admin_audit.txt_export_csv")}</span>
              </Link>
            </div>
          </div>

          {/* Integrity & Compliance Banner */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md p-space-md rounded-xl bg-surface-container-lowest shadow-sm">
            <div className="lg:col-span-6 flex items-start gap-space-md p-space-md rounded-lg bg-surface-container-low">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-on-primary shrink-0">
                <span className="material-symbols-outlined text-[24px]">verified_user</span>
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center gap-space-xs flex-wrap">
                  <span className="font-label-lg text-label-lg text-primary font-bold">
                    {t("pages.admin_audit.txt_5")}</span>
                  <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container-high text-primary font-bold">
                    {t("pages.admin_audit.txt_read-only")}</span>
                </div>
                <div className="flex items-center gap-space-xs mt-1 text-on-surface-variant font-body-sm text-body-sm truncate">
                  <span className="font-numerical-data text-primary font-bold">{t("pages.admin_audit.txt_7")}{totalCount} {t("pages.admin_audit.txt_8")}</span>
                  <span>•</span>
                  <span>{t("pages.admin_audit.txt_9")}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex items-start gap-space-md p-space-md rounded-lg bg-error-container/40">
              <div className="w-10 h-10 rounded-lg bg-error text-on-error flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">lock_reset</span>
              </div>
              <div className="flex flex-col flex-1 min-w-0">
                <div className="flex items-center gap-space-xs">
                  <span className="font-label-lg text-label-lg text-on-error-container font-bold">
                    CRITICAL PRIVACY RULE
                  </span>
                  <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-error-container text-on-error-container font-bold">
                    EXCLUDED
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-error-container mt-1">
                  {t("pages.admin_audit.txt_-_pin_pins_are_zeroized_and_ne")}</p>
              </div>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant font-label-sm uppercase">
                <span>{t("pages.admin_audit.txt_11")}</span>
                <span className="material-symbols-outlined text-outline">history</span>
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="font-headline-xl text-headline-xl text-primary font-bold">{totalCount}</span>
                <span className="font-label-sm text-secondary font-bold">{t("pages.admin_audit.txt_12")}</span>
              </div>
            </div>

            <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant font-label-sm uppercase">
                <span>{t("pages.admin_audit.txt_13")}</span>
                <span className="material-symbols-outlined text-outline">timelapse</span>
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="font-headline-xl text-headline-xl text-primary font-bold">{count24h}</span>
                <span className="font-label-sm text-secondary font-bold">{t("pages.admin_audit.txt_14")}</span>
              </div>
            </div>

            <div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant font-label-sm uppercase">
                <span>{t("pages.admin_audit.txt_15")}</span>
                <span className="material-symbols-outlined text-outline">group</span>
              </div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="font-headline-xl text-headline-xl text-primary font-bold">{uniqueUsers}</span>
                <span className="font-label-sm text-secondary font-bold">{t("pages.admin_audit.txt_16")}</span>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
            <form method="GET" className="grid grid-cols-1 sm:grid-cols-4 gap-space-sm">
              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  {t("pages.admin_audit.txt_17")}</label>
                <input
                  name="user"
                  defaultValue={userQuery}
                  placeholder={t("pages.admin_audit.placeholder_18")}
                  className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm text-on-surface focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  {t("pages.admin_audit.txt_19")}</label>
                <select
                  name="action"
                  defaultValue={currentAction}
                  className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm text-on-surface focus:outline-none"
                >
                  <option value="all">{t("pages.admin_audit.txt_all_actions")}</option>
                  <option value="USER_SUSPENDED">USER_SUSPENDED</option>
                  <option value="USER_REACTIVATED">USER_REACTIVATED</option>
                  <option value="PIN_RESET">PIN_RESET</option>
                  <option value="SETTING_UPDATED">SETTING_UPDATED</option>
                  <option value="CATEGORY_CREATED">CATEGORY_CREATED</option>
                  <option value="CATEGORY_UPDATED">CATEGORY_UPDATED</option>
                  <option value="AREA_CREATED">AREA_CREATED</option>
                  <option value="AREA_UPDATED">AREA_UPDATED</option>
                  <option value="SMS_MANUAL_RETRY">SMS_MANUAL_RETRY</option>
                  <option value="PROPERTY_APPROVED">PROPERTY_APPROVED</option>
                  <option value="DEAL_STATUS_CHANGE">DEAL_STATUS_CHANGE</option>
                  <option value="VISIT_SCHEDULED">VISIT_SCHEDULED</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  {t("pages.admin_audit.txt_21")}</label>
                <select
                  name="days"
                  defaultValue={daysParam}
                  className="w-full h-10 px-3 bg-surface-container-low rounded-lg text-sm text-on-surface focus:outline-none"
                >
                  <option value="1">{t("pages.admin_audit.txt_last_24_hours")}</option>
                  <option value="7">{t("pages.admin_audit.txt_last_7_days")}</option>
                  <option value="30">{t("pages.admin_audit.txt_last_30_days")}</option>
                  <option value="all">{t("pages.admin_audit.txt_all_time")}</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full h-10 px-4 bg-primary text-on-primary font-label-md text-sm font-bold rounded-lg flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">search</span>
                  <span>{t("pages.admin_audit.txt_26")}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Audit Logs Table */}
          <div className="rounded-xl bg-surface-container-lowest shadow-sm overflow-hidden flex flex-col">
            <div className="px-space-md py-3 bg-primary text-on-primary flex items-center justify-between">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-secondary-container text-[20px]">dataset</span>
                <span className="font-label-lg text-label-lg font-bold">{t("pages.admin_audit.txt_fiduciary_event_log")}</span>
              </div>
              <div className="flex items-center gap-space-md text-on-primary-container font-label-sm text-label-sm">
                <span>{t("pages.admin_audit.txt_28")}<strong className="text-on-primary font-numerical-data">{filteredCount}</strong></span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                    <th className="py-3 px-space-md">{t("pages.admin_audit.txt_29")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_audit.txt_bst")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_audit.txt_31")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_audit.txt_19")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_audit.txt_32")}</th>
                    <th className="py-3 px-space-md min-w-[260px]">{t("pages.admin_audit.txt_33")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low font-body-sm text-body-sm">
                  {logs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-on-surface-variant">
                        {t("pages.admin_audit.txt_34")}</td>
                    </tr>
                  ) : (
                    logs.map((log) => (
                      <tr key={log.id} className="hover:bg-surface-container-low/60 transition-colors">
                        <td className="py-3 px-space-md font-numerical-data text-xs text-primary font-bold">
                          {log.id}
                        </td>
                        <td className="py-3 px-space-md font-numerical-data text-xs text-on-surface-variant whitespace-nowrap">
                          {new Date(log.created_at).toLocaleString("en-GB")}
                        </td>
                        <td className="py-3 px-space-md">
                          <div className="flex flex-col">
                            <span className="font-bold text-on-surface">
                              {log.userName || log.user_id || "সিস্টেম"}
                            </span>
                            {log.userMobile && (
                              <span className="text-xs text-on-surface-variant font-numerical-data">
                                {log.userMobile} {log.userRole ? `(${log.userRole})` : ""}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-space-md">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-surface-container text-primary">
                            {log.action}
                          </span>
                        </td>
                        <td className="py-3 px-space-md">
                          <div className="flex flex-col">
                            <span className="font-bold text-xs text-primary font-numerical-data">
                              {log.record_id}
                            </span>
                            <span className="text-[11px] text-on-surface-variant uppercase">
                              {log.record_type}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-space-md">
                          <div className="text-xs font-mono bg-surface-container-low p-2 rounded max-w-md break-all">
                            {log.reason && <div className="text-primary font-bold mb-1">{log.reason}</div>}
                            {log.updated_value && <div>{log.updated_value}</div>}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="p-space-md bg-surface-container-low flex items-center justify-between text-xs">
                <span className="text-on-surface-variant">
                  {t("pages.admin_audit.txt_35")}{lang === "bn" ? toBengaliDigits(page) : page} / {lang === "bn" ? toBengaliDigits(totalPages) : totalPages} {t("pages.admin_audit.txt_36")}{lang === "bn" ? toBengaliDigits(filteredCount) : filteredCount} {t("pages.admin_audit.txt_37")}</span>
                <div className="flex gap-2">
                  {page > 1 && (
                    <Link
                      href={`/admin/audit?user=${userQuery}&action=${currentAction}&days=${daysParam}&page=${page - 1}`}
                      className="px-3 py-1 bg-surface-container-lowest rounded font-bold text-primary"
                    >
                      {t("common.previous")}</Link>
                  )}
                  {page < totalPages && (
                    <Link
                      href={`/admin/audit?user=${userQuery}&action=${currentAction}&days=${daysParam}&page=${page + 1}`}
                      className="px-3 py-1 bg-surface-container-lowest rounded font-bold text-primary"
                    >
                      {t("common.next")}</Link>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
