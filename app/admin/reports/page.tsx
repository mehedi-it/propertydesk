import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { users, properties, buyerRequirements, developerRequirements, matches, visits, deals } from "@/db/schema";
import { sql, isNull, and, gte } from "drizzle-orm";
import Link from "next/link";

interface PageProps {
  searchParams: Promise<{
    days?: string;
  }>;
}

export default async function Page({ searchParams }: PageProps) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const db = await getDb();
  const params = await searchParams;
  const daysParam = params.days || "30";

  const now = Date.now();
  let since = 0;
  if (daysParam !== "all") {
    const days = parseInt(daysParam, 10) || 30;
    since = now - days * 24 * 60 * 60 * 1000;
  }

  // Pure SQL aggregate counts (free plan CPU constraint compliant: never loads rows into JS)
  const [
    userRoles,
    userStatuses,
    propStatuses,
    propCategories,
    propTopAreas,
    reqCountRes,
    matchCountRes,
    visitStatuses,
    dealStatuses,
  ] = await Promise.all([
    // 1. Users by role
    db
      .select({
        role: users.role,
        count: sql<number>`COUNT(*)`,
      })
      .from(users)
      .where(and(isNull(users.deleted_at), since > 0 ? gte(users.created_at, since) : undefined))
      .groupBy(users.role),

    // 2. Users by status
    db
      .select({
        status: users.account_status,
        count: sql<number>`COUNT(*)`,
      })
      .from(users)
      .where(and(isNull(users.deleted_at), since > 0 ? gte(users.created_at, since) : undefined))
      .groupBy(users.account_status),

    // 3. Properties by status
    db
      .select({
        status: properties.status,
        count: sql<number>`COUNT(*)`,
      })
      .from(properties)
      .where(and(isNull(properties.deleted_at), since > 0 ? gte(properties.created_at, since) : undefined))
      .groupBy(properties.status),

    // 4. Properties by category
    db
      .select({
        category: properties.category,
        count: sql<number>`COUNT(*)`,
      })
      .from(properties)
      .where(and(isNull(properties.deleted_at), since > 0 ? gte(properties.created_at, since) : undefined))
      .groupBy(properties.category),

    // 5. Properties by top areas
    db
      .select({
        area: properties.area,
        count: sql<number>`COUNT(*)`,
      })
      .from(properties)
      .where(and(isNull(properties.deleted_at), since > 0 ? gte(properties.created_at, since) : undefined))
      .groupBy(properties.area)
      .orderBy(sql`COUNT(*) DESC`)
      .limit(6),

    // 6. Requirements count (Buyer + Developer)
    db
      .select({ count: sql<number>`COUNT(*)` })
      .from(buyerRequirements)
      .where(and(isNull(buyerRequirements.deleted_at), since > 0 ? gte(buyerRequirements.created_at, since) : undefined)),

    // 7. Matches count
    db
      .select({ count: sql<number>`COUNT(*)` })
      .from(matches)
      .where(and(isNull(matches.deleted_at), since > 0 ? gte(matches.created_at, since) : undefined)),

    // 8. Visits by status
    db
      .select({
        status: visits.status,
        count: sql<number>`COUNT(*)`,
      })
      .from(visits)
      .where(and(isNull(visits.deleted_at), since > 0 ? gte(visits.created_at, since) : undefined))
      .groupBy(visits.status),

    // 9. Deals by status
    db
      .select({
        status: deals.status,
        count: sql<number>`COUNT(*)`,
      })
      .from(deals)
      .where(and(isNull(deals.deleted_at), since > 0 ? gte(deals.created_at, since) : undefined))
      .groupBy(deals.status),
  ]);

  const totalUsers = userRoles.reduce((acc, curr) => acc + Number(curr.count), 0);
  const totalProperties = propStatuses.reduce((acc, curr) => acc + Number(curr.count), 0);
  const totalRequirements = Number(reqCountRes[0]?.count || 0);
  const totalMatches = Number(matchCountRes[0]?.count || 0);
  const totalVisits = visitStatuses.reduce((acc, curr) => acc + Number(curr.count), 0);
  const totalDeals = dealStatuses.reduce((acc, curr) => acc + Number(curr.count), 0);

  return (
    <DashboardShell role="admin" title="Reports Hub">
      <div className="w-full bg-surface min-h-screen px-space-lg py-space-md">
        <div className="flex flex-col w-full gap-space-lg">
          {/* Top Header */}
          <div className="relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm overflow-hidden">
            <div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-space-md">
              <div className="flex flex-col gap-1 max-w-3xl">
                <div className="flex items-center gap-space-xs">
                  <span className="font-label-sm text-label-sm uppercase px-2 py-0.5 rounded-full bg-primary text-on-primary font-bold tracking-wider">
                    GOVERNANCE BI REGISTRY
                  </span>
                  <span className="font-label-sm text-label-sm text-secondary font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    CTG METROPOLITAN AUTHORITY READY
                  </span>
                </div>
                <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                  {t("pages.admin_reports.txt_1")}{" "}
                  <span className="text-on-surface-variant font-medium text-lg">
                    (Institutional Reports Hub &amp; BI)
                  </span>
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {t("pages.admin_reports.txt_2")}</p>
              </div>

              {/* Date Filter & Export */}
              <div className="flex flex-wrap items-center gap-space-sm shrink-0">
                <form method="GET" className="flex items-center gap-2">
                  <select
                    name="days"
                    defaultValue={daysParam}
                    className="h-10 px-3 bg-surface-container-low rounded-lg text-sm text-on-surface focus:outline-none"
                  >
                    <option value="7">{t("pages.admin_reports.txt_3")}</option>
                    <option value="30">{t("pages.admin_reports.txt_4")}</option>
                    <option value="90">{t("pages.admin_reports.txt_5")}</option>
                    <option value="all">{t("pages.admin_reports.txt_all_time")}</option>
                  </select>
                  <button
                    type="submit"
                    className="h-10 px-3 bg-surface-container-high hover:bg-surface-variant text-primary rounded-lg text-sm font-bold"
                  >
                    {t("common.filter")}</button>
                </form>

                <Link
                  href="/api/export/csv?type=properties"
                  className="flex items-center gap-space-xs px-space-md py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary/90 font-label-md text-label-md font-bold transition-all shadow-md"
                >
                  <span className="material-symbols-outlined text-[18px]">file_download</span>
                  <span>{t("pages.admin_reports.txt_csv")}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* KPI Stat Ribbon */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-space-md">
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{t("pages.admin_reports.txt_8")}</span>
              <div className="font-headline-lg text-headline-lg text-primary font-bold mt-1 font-numerical-data">
                {totalUsers}
              </div>
              <Link href="/admin/reports/users" className="text-xs text-secondary font-bold hover:underline mt-1">
                {t("pages.admin_reports.txt_9")}</Link>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{t("pages.admin.txt_8")}</span>
              <div className="font-headline-lg text-headline-lg text-primary font-bold mt-1 font-numerical-data">
                {totalProperties}
              </div>
              <Link href="/admin/reports/properties" className="text-xs text-secondary font-bold hover:underline mt-1">
                {t("pages.admin_reports.txt_10")}</Link>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{t("pages.admin_reports.txt_11")}</span>
              <div className="font-headline-lg text-headline-lg text-primary font-bold mt-1 font-numerical-data">
                {totalRequirements}
              </div>
              <span className="text-xs text-on-surface-variant mt-1">{t("pages.admin_reports.txt_12")}</span>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{t("pages.admin_reports.txt_13")}</span>
              <div className="font-headline-lg text-headline-lg text-primary font-bold mt-1 font-numerical-data">
                {totalMatches}
              </div>
              <span className="text-xs text-on-surface-variant mt-1">{t("pages.admin_reports.txt_14")}</span>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{t("nav.visits")}</span>
              <div className="font-headline-lg text-headline-lg text-primary font-bold mt-1 font-numerical-data">
                {totalVisits}
              </div>
              <Link href="/admin/reports/visits" className="text-xs text-secondary font-bold hover:underline mt-1">
                {t("pages.admin_reports.txt_15")}</Link>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{t("pages.admin_reports.txt_16")}</span>
              <div className="font-headline-lg text-headline-lg text-primary font-bold mt-1 font-numerical-data">
                {totalDeals}
              </div>
              <Link href="/admin/reports/deals" className="text-xs text-secondary font-bold hover:underline mt-1">
                {t("pages.admin_reports.txt_17")}</Link>
            </div>
          </div>

          {/* Breakdown Grids */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
            {/* 1. Properties by Status */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                  {t("pages.admin_reports.txt_status_breakdown")}</h2>
                <Link
                  href="/api/export/csv?type=properties"
                  className="text-xs text-primary font-bold flex items-center gap-1 hover:underline"
                >
                  <span className="material-symbols-outlined text-[16px]">file_download</span>
                  <span>CSV</span>
                </Link>
              </div>
              <div className="space-y-2">
                {propStatuses.map((st) => (
                  <div
                    key={st.status}
                    className="flex items-center justify-between p-2.5 bg-surface-container-low rounded-lg text-sm"
                  >
                    <span className="font-medium text-on-surface capitalize">{st.status}</span>
                    <span className="font-bold text-primary font-numerical-data">{st.count} {t("pages.admin_approvals.txt_9")}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Users by Role & Status */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                  {t("pages.admin_reports.txt_users_by_role")}</h2>
                <Link
                  href="/api/export/csv?type=users"
                  className="text-xs text-primary font-bold flex items-center gap-1 hover:underline"
                >
                  <span className="material-symbols-outlined text-[16px]">file_download</span>
                  <span>CSV</span>
                </Link>
              </div>
              <div className="space-y-2">
                {userRoles.map((ur) => (
                  <div
                    key={ur.role}
                    className="flex items-center justify-between p-2.5 bg-surface-container-low rounded-lg text-sm"
                  >
                    <span className="font-medium text-on-surface capitalize">{ur.role}</span>
                    <span className="font-bold text-primary font-numerical-data">{ur.count} {t("pages.admin_agents.txt_6")}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Properties by Category */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                {t("pages.admin_reports.txt_categories")}</h2>
              <div className="space-y-2">
                {propCategories.map((cat) => (
                  <div
                    key={cat.category}
                    className="flex items-center justify-between p-2.5 bg-surface-container-low rounded-lg text-sm"
                  >
                    <span className="font-medium text-on-surface capitalize">{cat.category}</span>
                    <span className="font-bold text-primary font-numerical-data">{cat.count} {t("pages.admin_approvals.txt_9")}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Top Areas */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                {t("pages.admin_reports.txt_top_areas")}</h2>
              <div className="space-y-2">
                {propTopAreas.map((ar) => (
                  <div
                    key={ar.area}
                    className="flex items-center justify-between p-2.5 bg-surface-container-low rounded-lg text-sm"
                  >
                    <span className="font-medium text-on-surface">{ar.area}</span>
                    <span className="font-bold text-primary font-numerical-data">{ar.count} {t("pages.admin_approvals.txt_9")}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Direct CSV Export Hub */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
            <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
              {t("pages.admin_reports.txt_authorized_csv_exports")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-space-sm">
              <Link
                href="/api/export/csv?type=properties"
                className="p-3 bg-surface-container-low hover:bg-surface-container rounded-lg flex items-center justify-between transition-colors"
              >
                <span className="font-bold text-xs text-primary">{t("pages.admin_reports.txt_23")}</span>
                <span className="material-symbols-outlined text-[18px] text-secondary">download</span>
              </Link>

              <Link
                href="/api/export/csv?type=users"
                className="p-3 bg-surface-container-low hover:bg-surface-container rounded-lg flex items-center justify-between transition-colors"
              >
                <span className="font-bold text-xs text-primary">{t("pages.admin_reports.txt_24")}</span>
                <span className="material-symbols-outlined text-[18px] text-secondary">download</span>
              </Link>

              <Link
                href="/api/export/csv?type=deals"
                className="p-3 bg-surface-container-low hover:bg-surface-container rounded-lg flex items-center justify-between transition-colors"
              >
                <span className="font-bold text-xs text-primary">{t("pages.admin_reports.txt_25")}</span>
                <span className="material-symbols-outlined text-[18px] text-secondary">download</span>
              </Link>

              <Link
                href="/api/export/csv?type=visits"
                className="p-3 bg-surface-container-low hover:bg-surface-container rounded-lg flex items-center justify-between transition-colors"
              >
                <span className="font-bold text-xs text-primary">{t("pages.admin_reports.txt_26")}</span>
                <span className="material-symbols-outlined text-[18px] text-secondary">download</span>
              </Link>

              <Link
                href="/api/export/csv?type=sms"
                className="p-3 bg-surface-container-low hover:bg-surface-container rounded-lg flex items-center justify-between transition-colors"
              >
                <span className="font-bold text-xs text-primary">{t("pages.admin_reports.txt_27")}</span>
                <span className="material-symbols-outlined text-[18px] text-secondary">download</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
