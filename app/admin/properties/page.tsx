import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { and, eq, isNull, sql, desc, or, like } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { properties, categories, areas, users } from "@/db/schema";
import { toAdmin } from "@/lib/serializers/property";
import { formatSize, formatPrice, toBengaliDigits } from "@/lib/format";
import {
  adminSoftDeletePropertyAction,
  adminTogglePublishPropertyAction,
  adminMarkSoldPropertyAction,
  adminDuplicatePropertyAction,
} from "@/lib/actions/property";
import { ConfirmSubmitButton } from "@/components/ui/confirm-submit-button";

export const dynamic = "force-dynamic";

interface SearchParams {
  q?: string;
  status?: string;
  category?: string;
  area?: string;
  page?: string;
}

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<SearchParams>;
}) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const params = (await searchParams) || {};
  const db = await getDb();

  const currentPage = Math.max(1, parseInt(params.page || "1", 10));
  const pageSize = 20;
  const offset = (currentPage - 1) * pageSize;

  const conditions = [isNull(properties.deleted_at)];

  if (params.q) {
    const term = `%${params.q.trim()}%`;
    conditions.push(
      or(
        like(properties.display_id, term),
        like(properties.area, term),
        like(properties.private_title, term),
        like(users.name, term),
        like(users.mobile, term)
      )!
    );
  }

  if (params.status && params.status !== "all") {
    conditions.push(eq(properties.status, params.status as any));
  }
  if (params.category && params.category !== "all") {
    conditions.push(eq(properties.category, params.category));
  }
  if (params.area && params.area !== "all") {
    conditions.push(eq(properties.area, params.area));
  }

  // Count total properties
  const countRes = await db
    .select({ count: sql<number>`count(*)` })
    .from(properties)
    .leftJoin(users, eq(properties.owner_user_id, users.id))
    .where(and(...conditions))
    .get();
  const totalCount = countRes?.count || 0;

  // Active count
  const activeRes = await db
    .select({ count: sql<number>`count(*)` })
    .from(properties)
    .where(and(eq(properties.status, "active"), isNull(properties.deleted_at)))
    .get();
  const activeCount = activeRes?.count || 0;

  // Pending count
  const pendingRes = await db
    .select({ count: sql<number>`count(*)` })
    .from(properties)
    .where(
      and(
        sql`${properties.status} IN ('pending', 'pending_review')`,
        isNull(properties.deleted_at)
      )
    )
    .get();
  const pendingCount = pendingRes?.count || 0;

  // Sold count
  const soldRes = await db
    .select({ count: sql<number>`count(*)` })
    .from(properties)
    .where(and(eq(properties.status, "sold"), isNull(properties.deleted_at)))
    .get();
  const soldCount = soldRes?.count || 0;

  // Fetch active taxonomy for filters
  const [activeCategories, activeAreas] = await Promise.all([
    db.select().from(categories).where(eq(categories.is_active, 1)).all(),
    db.select().from(areas).where(eq(areas.is_active, 1)).all(),
  ]);

  // Fetch paginated properties (20 per page SQL limit)
  const rows = await db
    .select({
      property: properties,
      category_name: categories.name_bn,
      owner_name: users.name,
      owner_mobile: users.mobile,
      owner_role: users.role,
    })
    .from(properties)
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .leftJoin(users, eq(properties.owner_user_id, users.id))
    .where(and(...conditions))
    .orderBy(desc(properties.created_at))
    .limit(pageSize)
    .offset(offset)
    .all();

  const adminProperties = rows.map((r) =>
    toAdmin(
      {
        ...r.property,
        owner_name: r.owner_name,
        owner_mobile: r.owner_mobile,
        owner_role: r.owner_role,
      },
      r.category_name || r.property.category
    )
  );
  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <DashboardShell role="admin" title="Property Management">
      <div className="w-full bg-surface px-space-md py-space-md">
        <div className="flex flex-col w-full">
          {/* Header */}
          <div className="flex flex-col gap-space-sm mb-space-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant">
                <Link href="/admin" className="hover:text-primary transition-colors">{t("pages.admin_agents.txt_1")}</Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-primary font-bold">{t("pages.admin_properties.txt_all_properties_directory")}</span>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pt-1">
              <div>
                <h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                  {t("pages.admin_properties.txt_2")}</h1>
                <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                  {t("pages.admin_properties.txt_3")}</p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/admin/properties/new"
                  className="px-4 py-2 bg-primary hover:bg-primary-container text-on-primary rounded-lg text-label-md font-bold transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <span className="material-symbols-outlined text-[18px]">add_circle</span>
                  <span>{t("pages.admin_properties.txt_4")}</span>
                </Link>
              </div>
            </div>

            {/* Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-space-xs pt-space-xs">
              <div className="bg-surface-container-lowest p-2.5 rounded-xl shadow-sm flex flex-col justify-between">
                <span className="text-on-surface-variant font-label-sm">{t("pages.admin.txt_8")}</span>
                <span className="font-headline-md text-primary font-bold font-numerical-data mt-1">{totalCount}</span>
              </div>
              <div className="bg-surface-container-lowest p-2.5 rounded-xl shadow-sm flex flex-col justify-between">
                <span className="text-on-surface-variant font-label-sm">{t("pages.admin.txt_10")}</span>
                <span className="font-headline-md text-secondary font-bold font-numerical-data mt-1">{activeCount}</span>
              </div>
              <div className="bg-surface-container-lowest p-2.5 rounded-xl shadow-sm flex flex-col justify-between">
                <span className="text-on-surface-variant font-label-sm">{t("pages.admin.txt_13")}</span>
                <span className="font-headline-md text-tertiary-container font-bold font-numerical-data mt-1">{pendingCount}</span>
              </div>
              <div className="bg-surface-container-lowest p-2.5 rounded-xl shadow-sm flex flex-col justify-between">
                <span className="text-on-surface-variant font-label-sm">{t("dashboard_extra.extra_198")}</span>
                <span className="font-headline-md text-error font-bold font-numerical-data mt-1">{soldCount}</span>
              </div>
            </div>

            {/* SQL Filter & Reference Search Bar */}
            <form method="GET" action="/admin/properties" className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-wrap items-center gap-3 mt-space-xs">
              <div className="flex-1 min-w-[200px] relative">
                <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">search</span>
                <input
                  name="q"
                  defaultValue={params.q || ""}
                  placeholder={t("pages.admin_properties.placeholder_prop-1001")}
                  className="w-full h-10 pl-9 pr-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                />
              </div>

              <select
                name="status"
                defaultValue={params.status || "all"}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-sm font-semibold border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
              >
                <option value="all">{t("pages.admin_properties.txt_7")}</option>
                <option value="active">{t("pages.admin_properties.txt_active")}</option>
                <option value="pending_review">{t("pages.admin_properties.txt_pending_review")}</option>
                <option value="sold">{t("pages.admin_properties.txt_sold")}</option>
                <option value="correction_requested">Correction Requested</option>
                <option value="rejected">Rejected</option>
              </select>

              <select
                name="category"
                defaultValue={params.category || "all"}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
              >
                <option value="all">{t("home.search.allCategories")}</option>
                {activeCategories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name_bn || c.name_en}</option>
                ))}
              </select>

              <select
                name="area"
                defaultValue={params.area || "all"}
                className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
              >
                <option value="all">{t("pages.admin_properties.txt_10")}</option>
                {activeAreas.map((a) => (
                  <option key={a.id} value={a.name_en}>{a.name_bn || a.name_en}</option>
                ))}
              </select>

              <button
                type="submit"
                className="h-10 px-4 rounded-lg bg-primary text-on-primary text-sm font-bold hover:bg-primary-container transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">filter_list</span>
                <span>{t("common.filter")}</span>
              </button>

              {(params.q || params.status || params.category || params.area) && (
                <Link
                  href="/admin/properties"
                  className="h-10 px-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-sm flex items-center transition-colors"
                >
                  {t("pages.admin_properties.txt_11")}</Link>
              )}
            </form>
          </div>

          {/* Table Container */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-primary text-on-primary">
                    <th className="py-3 px-4 font-label-sm uppercase tracking-wider">{t("pages.admin_properties.txt_12")}</th>
                    <th className="py-3 px-4 font-label-sm uppercase tracking-wider">{t("pages.admin_properties.txt_13")}</th>
                    <th className="py-3 px-4 font-label-sm uppercase tracking-wider">{t("pages.admin_properties.txt_14")}</th>
                    <th className="py-3 px-4 font-label-sm uppercase tracking-wider">{t("pages.admin_properties.txt_15")}</th>
                    <th className="py-3 px-4 font-label-sm uppercase tracking-wider">{t("pages.admin_properties.txt_16")}</th>
                    <th className="py-3 px-4 font-label-sm uppercase tracking-wider">{t("pages.admin_agents.txt_14")}</th>
                    <th className="py-3 px-4 font-label-sm uppercase tracking-wider text-right">{t("common.actions")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface text-body-md text-on-surface">
                  {adminProperties.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-on-surface-variant">
                        {t("pages.admin_properties.txt_17")}</td>
                    </tr>
                  ) : (
                    adminProperties.map((prop) => {
                      const nextFollowup = prop.admin_crm?.next_followup_date;
                      const followupDone = prop.admin_crm?.followup_status === "completed";
                      const isOverdue = Boolean(nextFollowup && !followupDone && nextFollowup < todayIso);
                      const isDueToday = Boolean(nextFollowup && !followupDone && nextFollowup === todayIso);

                      return (
                      <tr key={prop.id} className="hover:bg-surface-container-low transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-numerical-data font-bold text-primary">{prop.display_id}</div>
                          <div className="text-label-sm text-outline font-semibold">{prop.category}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-medium text-on-surface">{prop.owner_name || "মালিক"}</span>
                            {prop.owner_role && (
                              <span className="px-1.5 py-0.5 rounded bg-surface-container-high text-[10px] font-bold uppercase text-primary">
                                {prop.owner_role}
                              </span>
                            )}
                          </div>
                          <div className="font-numerical-data text-xs text-outline">{prop.owner_mobile || "—"}</div>
                          {nextFollowup && (
                            <div
                              className={`mt-1 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold font-numerical-data ${
                                isOverdue
                                  ? "bg-error-container text-on-error-container"
                                  : isDueToday
                                  ? "bg-secondary-container text-on-secondary-container"
                                  : followupDone
                                  ? "bg-secondary-fixed text-on-secondary-fixed"
                                  : "bg-surface-container text-on-surface-variant"
                              }`}
                            >
                              <span className="material-symbols-outlined text-[12px]">
                                {isOverdue ? "warning" : "calendar_month"}
                              </span>
                              <span>
                                {nextFollowup}
                                {isOverdue ? " (Due)" : isDueToday ? " (Today)" : ""}
                              </span>
                            </div>
                          )}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-medium">{prop.area}</div>
                          <div className="text-xs text-outline">{prop.upazila}, {prop.district}</div>
                        </td>
                        <td className="py-3.5 px-4 font-numerical-data font-bold">
                          {formatSize(prop.size_value, prop.size_unit, lang)}
                        </td>
                        <td className="py-3.5 px-4 font-numerical-data font-bold text-primary">
                          {formatPrice(prop.asking_price, lang)}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                              prop.status === "active"
                                ? "bg-secondary-fixed text-on-secondary-fixed"
                                : prop.status === "sold"
                                ? "bg-error/20 text-error font-bold"
                                : prop.status === "correction_requested"
                                ? "bg-error-container text-on-error-container"
                                : prop.status === "rejected"
                                ? "bg-error text-on-error"
                                : "bg-surface-container-high text-on-surface-variant"
                            }`}
                          >
                            {prop.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5 flex-wrap">
                            <Link
                              href={`/admin/properties/${prop.id}/review`}
                              className="px-2.5 py-1 bg-primary text-on-primary rounded text-xs font-semibold hover:bg-primary-container transition-colors"
                            >
                              {t("pages.admin_properties.txt_18")}</Link>

                            {/* Publish / Unpublish Toggle */}
                            <form
                              action={async () => {
                                "use server";
                                await adminTogglePublishPropertyAction(prop.id);
                              }}
                            >
                              <button
                                type="submit"
                                title={prop.status === "active" ? "আনপাবলিশ করুন" : "পাবলিশ করুন"}
                                className="px-2 py-1 bg-surface-container hover:bg-surface-container-high text-primary rounded text-xs font-semibold transition-colors"
                              >
                                {prop.status === "active" ? "আনপাবলিশ" : "পাবলিশ"}
                              </button>
                            </form>

                            {/* Mark Sold / Reactivate */}
                            <form
                              action={async () => {
                                "use server";
                                await adminMarkSoldPropertyAction(prop.id);
                              }}
                            >
                              <button
                                type="submit"
                                title={prop.status === "sold" ? "পুনরায় সক্রিয় করুন" : "বিক্রিত চিহ্নিত করুন"}
                                className={`px-2 py-1 rounded text-xs font-semibold transition-colors ${
                                  prop.status === "sold"
                                    ? "bg-secondary-fixed text-on-secondary-fixed"
                                    : "bg-surface-container text-on-surface hover:bg-surface-container-high"
                                }`}
                              >
                                {prop.status === "sold" ? "সক্রিয়" : "বিক্রিত"}
                              </button>
                            </form>

                            {/* Duplicate */}
                            <form
                              action={async () => {
                                "use server";
                                await adminDuplicatePropertyAction(prop.id);
                              }}
                            >
                              <button
                                type="submit"
                                title={t("pages.admin_properties.title_duplicate")}
                                className="p-1 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded transition-colors"
                              >
                                <span className="material-symbols-outlined text-[16px]">content_copy</span>
                              </button>
                            </form>

                            {/* Soft Delete */}
                            <form
                              action={async () => {
                                "use server";
                                await adminSoftDeletePropertyAction(prop.id);
                              }}
                            >
                              <ConfirmSubmitButton
                                confirmMessage={`সতর্কতা: ${prop.display_id} প্রপার্টি রেকর্ডটি সফট-ডিলিট করা হবে। আপনি কি নিশ্চিত?`}
                                title={t("pages.admin_properties.title_soft_delete")}
                                className="p-1 text-error hover:bg-error-container rounded transition-colors cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[16px]">delete</span>
                              </ConfirmSubmitButton>
                            </form>
                          </div>
                        </td>
                      </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination (20 per page) */}
            {totalCount > pageSize && (
              <div className="p-4 border-t border-surface-container flex items-center justify-between">
                <span className="text-label-md text-on-surface-variant font-numerical-data">
                  {t("pages.admin_audit.txt_7")}{lang === "bn" ? toBengaliDigits(totalCount) : totalCount} {t("pages.admin_properties.txt_21")}{lang === "bn" ? toBengaliDigits(currentPage) : currentPage} / {lang === "bn" ? toBengaliDigits(Math.ceil(totalCount / pageSize)) : Math.ceil(totalCount / pageSize)}
                </span>
                <div className="flex items-center gap-2">
                  {currentPage > 1 && (
                    <Link
                      href={`/admin/properties?page=${currentPage - 1}${params.q ? `&q=${encodeURIComponent(params.q)}` : ""}${params.status ? `&status=${params.status}` : ""}${params.category ? `&category=${params.category}` : ""}${params.area ? `&area=${encodeURIComponent(params.area)}` : ""}`}
                      className="px-3 py-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors"
                    >
                      {t("common.previous")}</Link>
                  )}
                  {currentPage * pageSize < totalCount && (
                    <Link
                      href={`/admin/properties?page=${currentPage + 1}${params.q ? `&q=${encodeURIComponent(params.q)}` : ""}${params.status ? `&status=${params.status}` : ""}${params.category ? `&category=${params.category}` : ""}${params.area ? `&area=${encodeURIComponent(params.area)}` : ""}`}
                      className="px-3 py-1.5 rounded bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors"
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
