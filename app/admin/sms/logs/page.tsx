import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { smsLogs } from "@/db/schema";
import { eq, and, desc, sql, like, isNull } from "drizzle-orm";
import { adminRetrySmsAction } from "@/lib/actions/sms";
import Link from "next/link";
import { toBengaliDigits } from "@/lib/format";

interface PageProps {
  searchParams: Promise<{
    status?: string;
    q?: string;
    page?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const db = await getDb();
  const params = await searchParams;

  const currentStatus = params.status || "all";
  const searchQuery = params.q?.trim() || "";
  const page = Math.max(1, parseInt(params.page || "1", 10));
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  // Build where conditions
  const conditions = [isNull(smsLogs.deleted_at)];
  if (currentStatus !== "all") {
    conditions.push(eq(smsLogs.status, currentStatus as any));
  }
  if (searchQuery) {
    conditions.push(like(smsLogs.recipient, `%${searchQuery}%`));
  }

  // 1. Fetch KPI metrics via SQL aggregates
  const [metrics] = await db
    .select({
      totalSent: sql<number>`SUM(CASE WHEN ${smsLogs.status} = 'sent' THEN 1 ELSE 0 END)`,
      totalFailed: sql<number>`SUM(CASE WHEN ${smsLogs.status} = 'failed' THEN 1 ELSE 0 END)`,
      totalQueued: sql<number>`SUM(CASE WHEN ${smsLogs.status} = 'queued' THEN 1 ELSE 0 END)`,
      totalAll: sql<number>`COUNT(*)`,
    })
    .from(smsLogs)
    .where(isNull(smsLogs.deleted_at));

  const totalSent = Number(metrics?.totalSent || 0);
  const totalFailed = Number(metrics?.totalFailed || 0);
  const totalQueued = Number(metrics?.totalQueued || 0);
  const totalAll = Number(metrics?.totalAll || 0);
  const successRate = totalAll > 0 ? ((totalSent / totalAll) * 100).toFixed(1) : "100.0";
  const failureRate = totalAll > 0 ? ((totalFailed / totalAll) * 100).toFixed(1) : "0.0";

  // 2. Query total count for current filter
  const [countRes] = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(smsLogs)
    .where(and(...conditions));
  const filteredCount = Number(countRes?.count || 0);
  const totalPages = Math.ceil(filteredCount / pageSize);

  // 3. Query paginated logs
  const logsList = await db
    .select()
    .from(smsLogs)
    .where(and(...conditions))
    .orderBy(desc(smsLogs.created_at))
    .limit(pageSize)
    .offset(offset);

  return (
    <DashboardShell role="admin" title="SMS Logs">
      <div className="w-full bg-surface min-h-screen px-space-lg py-space-md">
        <div className="flex flex-col w-full gap-space-lg">
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                <span className="inline-block w-2 h-2 rounded-full bg-secondary-container"></span>
                <span>{t("pages.admin_sms_logs.txt_chattogram_dock-node-01")}</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                {t("pages.admin_sms_logs.txt_sms_delivery_logs_amp_telephon")}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {t("pages.admin_sms_logs.txt_-")}</p>
            </div>
            <div className="flex flex-wrap items-center gap-space-sm shrink-0">
              <Link
                href="/api/export/csv?type=sms"
                className="flex items-center gap-space-xs px-space-md py-2.5 bg-primary text-on-primary rounded-lg font-label-md text-label-md font-bold shadow-sm hover:bg-primary/90 transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">file_download</span>
                <span>{t("pages.admin_sms_logs.txt_csv")}</span>
              </Link>
            </div>
          </div>

          {/* Telemetry Summary KPI Stat Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {/* Sent Card */}
            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm uppercase font-bold text-on-surface-variant tracking-wider">
                    {t("dashboard_extra.extra_231")}</span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-headline-xl text-headline-xl text-primary font-bold">
                      {totalSent} {t("pages.admin_approvals.txt_9")}</span>
                    <span className="font-label-sm text-label-sm text-on-tertiary-container bg-surface-container-low px-2 py-0.5 rounded-full font-bold">
                      {successRate}{t("pages.admin_sms_logs.txt_6")}</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[24px]">mark_email_read</span>
                </div>
              </div>
              <div className="mt-space-md pt-space-sm bg-surface-container-low/50 -mx-space-lg -mb-space-lg px-space-lg pb-space-sm flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
                  <span>{t("pages.admin_sms_logs.txt_7")}</span>
                </div>
                <span className="font-numerical-data text-numerical-data text-primary">GP / BL / ROBI / TT</span>
              </div>
            </div>

            {/* Failed Card */}
            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm uppercase font-bold text-on-surface-variant tracking-wider">
                    {t("dashboard_extra.extra_232")}</span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-headline-xl text-headline-xl text-error font-bold">
                      {totalFailed} {t("pages.admin_approvals.txt_9")}</span>
                    <span className="font-label-sm text-label-sm text-on-error-container bg-error-container px-2 py-0.5 rounded-full font-bold">
                      {failureRate}{t("pages.admin_sms_logs.txt_9")}</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-lg bg-error-container flex items-center justify-center text-error">
                  <span className="material-symbols-outlined text-[24px]">sms_failed</span>
                </div>
              </div>
              <div className="mt-space-md pt-space-sm bg-surface-container-low/50 -mx-space-lg -mb-space-lg px-space-lg pb-space-sm flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                <span>{t("pages.admin_sms_logs.txt_10")}</span>
                <span className="text-error font-bold uppercase font-label-sm text-label-sm">{t("pages.admin_sms_logs.txt_11")}</span>
              </div>
            </div>

            {/* Queued Card */}
            <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm uppercase font-bold text-on-surface-variant tracking-wider">
                    {t("dashboard_extra.extra_233")}</span>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-headline-xl text-headline-xl text-secondary font-bold">
                      {totalQueued} {t("pages.admin_approvals.txt_9")}</span>
                    <span className="font-label-sm text-label-sm text-on-secondary-container bg-secondary-fixed px-2 py-0.5 rounded-full font-bold">
                      {t("pages.admin_sms_logs.txt_13")}</span>
                  </div>
                </div>
                <div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[24px]">hourglass_top</span>
                </div>
              </div>
              <div className="mt-space-md pt-space-sm bg-surface-container-low/50 -mx-space-lg -mb-space-lg px-space-lg pb-space-sm flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                <span>{t("pages.admin_sms_logs.txt_14")}</span>
                <span className="font-numerical-data text-numerical-data text-secondary">{t("status.active")}</span>
              </div>
            </div>
          </div>

          {/* Filter Matrix Bar */}
          <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-primary">filter_alt</span>
                <span className="font-label-md text-label-md font-bold uppercase text-primary tracking-wider">
                  {t("pages.admin_sms_logs.txt_15")}</span>
              </div>
              <Link
                href="/admin/sms/logs"
                className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[16px]">refresh</span>
                <span>{t("pages.admin_audit.txt_3")}</span>
              </Link>
            </div>

            <form method="GET" className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm text-on-surface-variant uppercase font-bold">
                  {t("pages.admin_sms_logs.txt_16")}</label>
                <select
                  name="status"
                  defaultValue={currentStatus}
                  className="w-full h-10 px-3 bg-surface-container-low rounded-lg font-body-md text-body-md text-on-surface appearance-none focus:outline-none focus:bg-surface-container-lowest transition-colors cursor-pointer"
                >
                  <option value="all">{t("pages.admin_sms_logs.txt_all_statuses")}</option>
                  <option value="sent">{t("pages.admin_sms_logs.txt_sent")}</option>
                  <option value="failed">{t("pages.admin_sms_logs.txt_failed")}</option>
                  <option value="queued">{t("pages.admin_sms_logs.txt_queued")}</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label-sm text-label-sm text-on-surface-variant uppercase font-bold">
                  {t("pages.admin_sms_logs.txt_18")}</label>
                <input
                  name="q"
                  defaultValue={searchQuery}
                  placeholder="01XXXXXXXXX"
                  className="w-full h-10 px-3 bg-surface-container-low rounded-lg font-numerical-data text-numerical-data text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest transition-colors"
                />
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

          {/* Security & Privacy Mandate Callout */}
          <div className="bg-surface-container-high p-space-md rounded-xl flex items-start gap-space-sm text-on-surface">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[16px]">lock</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="font-label-md text-label-md font-bold text-primary">
                {t("pages.admin_sms_logs.txt_cryptographic_isolation_amp_ze")}</div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {t("pages.admin_sms_logs.txt_-_pin")}</p>
            </div>
          </div>

          {/* SMS Audit Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="px-space-md py-space-sm bg-primary flex items-center justify-between text-on-primary">
              <div className="flex items-center gap-space-xs font-label-md text-label-md uppercase font-bold tracking-wider">
                <span className="material-symbols-outlined text-[18px] text-secondary-container">list_alt</span>
                <span>{t("pages.admin_sms_logs.txt_transmission_ledger")}</span>
              </div>
              <span className="font-numerical-data text-numerical-data font-normal opacity-80">
                {filteredCount} {t("pages.admin_sms_logs.txt_22")}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                    <th className="py-3 px-4 font-bold">{t("pages.admin_audit.txt_29")}</th>
                    <th className="py-3 px-4 font-bold">{t("pages.admin_sms_logs.txt_23")}</th>
                    <th className="py-3 px-4 font-bold">{t("pages.admin_sms_logs.txt_24")}</th>
                    <th className="py-3 px-4 font-bold">{t("pages.admin_sms_logs.txt_25")}</th>
                    <th className="py-3 px-4 font-bold">{t("pages.admin_sms_logs.txt_masked")}</th>
                    <th className="py-3 px-4 font-bold text-center">{t("pages.admin_agents.txt_14")}</th>
                    <th className="py-3 px-4 font-bold">{t("pages.admin_sms_logs.txt_27")}</th>
                    <th className="py-3 px-4 font-bold text-center">{t("pages.admin_sms_logs.txt_28")}</th>
                    <th className="py-3 px-4 font-bold text-right">{t("pages.admin_deals.txt_21")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high text-on-surface font-body-sm text-body-sm">
                  {logsList.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-8 text-center text-on-surface-variant">
                        {t("pages.admin_sms_logs.txt_29")}</td>
                    </tr>
                  ) : (
                    logsList.map((sms) => (
                      <tr key={sms.id} className="hover:bg-surface-container-low/60 transition-colors">
                        <td className="py-3 px-4 font-numerical-data text-xs text-primary font-bold">
                          {sms.id}
                        </td>
                        <td className="py-3 px-4 font-numerical-data text-xs text-on-surface-variant">
                          <div>{new Date(sms.created_at).toLocaleTimeString("en-GB")}</div>
                          <div className="text-[11px] text-outline">
                            {new Date(sms.created_at).toLocaleDateString("en-GB")}
                          </div>
                        </td>
                        <td className="py-3 px-4 font-numerical-data font-bold text-on-surface">
                          {sms.recipient}
                        </td>
                        <td className="py-3 px-4 font-label-sm font-bold text-primary">
                          {sms.event}
                        </td>
                        <td className="py-3 px-4 max-w-xs">
                          <div className="p-2 bg-surface-container-low rounded text-xs text-on-surface font-mono truncate" title={sms.message_masked}>
                            {sms.message_masked}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                              sms.status === "sent"
                                ? "bg-[#E8F8F0] text-[#1E8E5A]"
                                : sms.status === "failed"
                                ? "bg-error-container text-on-error-container"
                                : "bg-secondary-fixed text-on-secondary-fixed"
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                sms.status === "sent"
                                  ? "bg-[#1E8E5A]"
                                  : sms.status === "failed"
                                  ? "bg-error"
                                  : "bg-secondary"
                              }`}
                            ></span>
                            <span className="capitalize">{sms.status}</span>
                          </span>
                        </td>
                        <td className="py-3 px-4 font-numerical-data text-xs text-outline">
                          {sms.failure_reason || "—"}
                        </td>
                        <td className="py-3 px-4 text-center font-numerical-data text-xs font-bold">
                          {sms.retry_count} / {sms.max_attempts}
                        </td>
                        <td className="py-3 px-4 text-right">
                          {sms.status !== "sent" ? (
                            <form
                              action={async () => {
                                "use server";
                                await adminRetrySmsAction(sms.id);
                              }}
                            >
                              <button
                                type="submit"
                                className="px-2.5 py-1 bg-surface-container-high hover:bg-surface-variant text-primary rounded text-xs font-bold inline-flex items-center gap-1 transition-colors"
                              >
                                <span className="material-symbols-outlined text-[14px]">replay</span>
                                <span>{t("pages.admin.txt_42")}</span>
                              </button>
                            </form>
                          ) : (
                            <span className="text-xs text-outline">—</span>
                          )}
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
                      href={`/admin/sms/logs?status=${currentStatus}&q=${searchQuery}&page=${page - 1}`}
                      className="px-3 py-1 bg-surface-container-lowest rounded font-bold text-primary"
                    >
                      {t("common.previous")}</Link>
                  )}
                  {page < totalPages && (
                    <Link
                      href={`/admin/sms/logs?status=${currentStatus}&q=${searchQuery}&page=${page + 1}`}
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
