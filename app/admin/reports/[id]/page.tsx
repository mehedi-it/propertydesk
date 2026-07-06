import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { users, properties, deals, visits, smsLogs } from "@/db/schema";
import { sql, isNull, and, gte } from "drizzle-orm";
import Link from "next/link";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ days?: string }>;
}

export default async function Page({ params, searchParams }: PageProps) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const { id: reportType } = await params;
  const { days: daysParam = "30" } = await searchParams;
  const db = await getDb();

  const now = Date.now();
  let since = 0;
  if (daysParam !== "all") {
    const days = parseInt(daysParam, 10) || 30;
    since = now - days * 24 * 60 * 60 * 1000;
  }

  // Titles and configurations for supported reports
  const reportMeta: Record<
    string,
    { title: string; subtitle: string; exportType: string; code: string }
  > = {
    properties: {
      title: "প্রপার্টি ও লিস্টিং পারফরম্যান্স রিপোর্ট",
      subtitle: "Property Listings Pipeline, Verification & Geographic Distribution",
      exportType: "properties",
      code: "REP-PROP-01",
    },
    users: {
      title: "ব্যবহারকারী ও এজেন্ট রেজিস্ট্রি রিপোর্ট",
      subtitle: "User Registrations, Roles, Approvals & KYC Verification",
      exportType: "users",
      code: "REP-USER-02",
    },
    deals: {
      title: "ডিল ও চুক্তি রূপান্তর অগ্রগতি রিপোর্ট",
      subtitle: "Deals Pipeline, Stage Conversions & Closing Metrics",
      exportType: "deals",
      code: "REP-DEAL-03",
    },
    visits: {
      title: "সাইট পরিদর্শন ও সমন্বয় লগ রিপোর্ট",
      subtitle: "Site Visits Scheduling, Confirmations & Completions",
      exportType: "visits",
      code: "REP-VISIT-04",
    },
    sms: {
      title: "টেলিকম গেটওয়ে ও এসএমএস অডিট রিপোর্ট",
      subtitle: "SMS Gateway Transmission, Success Rates & Telephony Audit",
      exportType: "sms",
      code: "REP-SMS-05",
    },
  };

  const currentMeta = reportMeta[reportType] || {
    title: "সিস্টেম অপারেশনাল রিপোর্ট",
    subtitle: "Custom System Activity & Operational Ledger",
    exportType: "properties",
    code: `REP-${reportType.toUpperCase()}`,
  };

  // Run SQL aggregates based on report type
  let breakdown: Array<{ label: string; count: number; sub?: string }> = [];
  let totalMetric = 0;

  if (reportType === "properties") {
    const res = await db
      .select({
        category: properties.category,
        count: sql<number>`COUNT(*)`,
      })
      .from(properties)
      .where(and(isNull(properties.deleted_at), since > 0 ? gte(properties.created_at, since) : undefined))
      .groupBy(properties.category);

    breakdown = res.map((r) => ({ label: r.category, count: Number(r.count), sub: "ক্যাটাগরি" }));
    totalMetric = breakdown.reduce((sum, b) => sum + b.count, 0);
  } else if (reportType === "users") {
    const res = await db
      .select({
        role: users.role,
        count: sql<number>`COUNT(*)`,
      })
      .from(users)
      .where(and(isNull(users.deleted_at), since > 0 ? gte(users.created_at, since) : undefined))
      .groupBy(users.role);

    breakdown = res.map((r) => ({ label: r.role, count: Number(r.count), sub: "রোল" }));
    totalMetric = breakdown.reduce((sum, b) => sum + b.count, 0);
  } else if (reportType === "deals") {
    const res = await db
      .select({
        status: deals.status,
        count: sql<number>`COUNT(*)`,
      })
      .from(deals)
      .where(and(isNull(deals.deleted_at), since > 0 ? gte(deals.created_at, since) : undefined))
      .groupBy(deals.status);

    breakdown = res.map((r) => ({ label: r.status, count: Number(r.count), sub: "ডিল স্ট্যাটাস" }));
    totalMetric = breakdown.reduce((sum, b) => sum + b.count, 0);
  } else if (reportType === "visits") {
    const res = await db
      .select({
        status: visits.status,
        count: sql<number>`COUNT(*)`,
      })
      .from(visits)
      .where(and(isNull(visits.deleted_at), since > 0 ? gte(visits.created_at, since) : undefined))
      .groupBy(visits.status);

    breakdown = res.map((r) => ({ label: r.status, count: Number(r.count), sub: "ভিজিট স্ট্যাটাস" }));
    totalMetric = breakdown.reduce((sum, b) => sum + b.count, 0);
  } else {
    // SMS
    const res = await db
      .select({
        status: smsLogs.status,
        count: sql<number>`COUNT(*)`,
      })
      .from(smsLogs)
      .where(and(isNull(smsLogs.deleted_at), since > 0 ? gte(smsLogs.created_at, since) : undefined))
      .groupBy(smsLogs.status);

    breakdown = res.map((r) => ({ label: r.status, count: Number(r.count), sub: "ডেলিভারি স্ট্যাটাস" }));
    totalMetric = breakdown.reduce((sum, b) => sum + b.count, 0);
  }

  return (
    <DashboardShell role="admin" title="Report Detail">
      <div className="w-full bg-surface min-h-screen px-space-lg py-space-md">
        <div className="flex flex-col w-full gap-space-lg">
          {/* Header Bar */}
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
              <Link className="hover:text-primary transition-colors flex items-center gap-1" href="/admin">
                <span className="material-symbols-outlined text-[15px]">dashboard</span>
                <span>{t("pages.admin_agents.txt_1")}</span>
              </Link>
              <span className="material-symbols-outlined text-[13px] text-outline">chevron_right</span>
              <Link className="hover:text-primary transition-colors" href="/admin/reports">
                {t("pages.admin_reports__id_.txt_reports_hub")}</Link>
              <span className="material-symbols-outlined text-[13px] text-outline">chevron_right</span>
              <span className="text-primary font-bold">{currentMeta.title}</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mt-1">
              <div className="flex flex-col">
                <div className="flex items-center gap-space-sm">
                  <div className="w-2.5 h-7 bg-secondary rounded-sm shrink-0"></div>
                  <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                    {currentMeta.title}
                  </h1>
                  <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-label-sm font-bold uppercase tracking-wider">
                    {currentMeta.code}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant ml-4 mt-0.5">
                  {currentMeta.subtitle}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-space-sm">
                <Link
                  href={`/api/export/csv?type=${currentMeta.exportType}`}
                  className="flex items-center gap-1.5 px-4 py-2.5 bg-primary hover:bg-primary/90 text-on-primary font-label-md text-label-md rounded-lg shadow-sm transition-colors font-bold"
                >
                  <span className="material-symbols-outlined text-[18px]">download</span>
                  <span>{t("pages.admin_reports__id_.txt_csv_export_csv")}</span>
                </Link>
              </div>
            </div>

            {/* Fiduciary Notice Strip */}
            <div className="flex items-center justify-between bg-surface-container-low px-space-md py-2 rounded-lg text-on-surface-variant">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px]">verified_user</span>
                <span className="font-label-sm text-label-sm">
                  <strong>{t("pages.admin_reports__id_.txt_9")}</strong> {t("pages.admin_reports__id_.txt_10")}</span>
              </div>
              <span className="text-xs font-bold text-primary font-numerical-data">
                {t("pages.admin_reports__id_.txt_11")}{totalMetric}
              </span>
            </div>
          </div>

          {/* Filter Bar */}
          <section className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <form method="GET" className="flex items-center justify-between gap-space-sm">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">filter_alt</span>
                <span className="font-label-md font-bold text-primary">{t("pages.admin_reports__id_.txt_12")}</span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  name="days"
                  defaultValue={daysParam}
                  className="h-9 px-3 bg-surface-container-low text-on-surface font-body-sm text-body-sm rounded-md focus:outline-none"
                >
                  <option value="7">{t("pages.admin_reports.txt_3")}</option>
                  <option value="30">{t("pages.admin_reports.txt_4")}</option>
                  <option value="90">{t("pages.admin_reports.txt_5")}</option>
                  <option value="all">{t("pages.admin_reports.txt_all_time")}</option>
                </select>
                <button
                  type="submit"
                  className="h-9 px-3 bg-surface-container-high hover:bg-surface-variant text-primary rounded-md text-xs font-bold"
                >
                  {t("pages.admin_reports__id_.txt_13")}</button>
              </div>
            </form>
          </section>

          {/* Breakdown Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="px-space-md py-3 bg-primary text-on-primary flex items-center justify-between">
              <span className="font-label-md font-bold uppercase tracking-wider">
                {t("pages.admin_reports__id_.txt_14")}</span>
              <span className="text-xs font-numerical-data opacity-80">{breakdown.length} {t("pages.admin_reports__id_.txt_15")}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant text-xs uppercase font-bold">
                    <th className="py-3 px-space-md">{t("pages.admin_reports__id_.txt_16")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_reports__id_.txt_17")}</th>
                    <th className="py-3 px-space-md text-right">{t("pages.admin_reports__id_.txt_count")}</th>
                    <th className="py-3 px-space-md text-right">{t("pages.admin_reports__id_.txt_19")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low text-sm">
                  {breakdown.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-on-surface-variant">
                        {t("pages.admin_reports__id_.txt_20")}</td>
                    </tr>
                  ) : (
                    breakdown.map((item, idx) => {
                      const pct = totalMetric > 0 ? ((item.count / totalMetric) * 100).toFixed(1) : "0.0";
                      return (
                        <tr key={idx} className="hover:bg-surface-container-low/50">
                          <td className="py-3 px-space-md font-bold text-primary capitalize">
                            {item.label}
                          </td>
                          <td className="py-3 px-space-md text-xs text-on-surface-variant">
                            {item.sub || "গ্রুপ"}
                          </td>
                          <td className="py-3 px-space-md text-right font-bold text-primary font-numerical-data">
                            {item.count}
                          </td>
                          <td className="py-3 px-space-md text-right font-numerical-data text-xs text-secondary font-bold">
                            {pct}%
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
    </DashboardShell>
  );
}
