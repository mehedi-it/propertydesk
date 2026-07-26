import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { count, eq, and, isNull, desc, like, or } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { users } from "@/db/schema";
import {
  adminSuspendUserAction,
  adminReactivateUserAction,
  adminResetPinAction,
  adminCreateUserAction,
} from "@/lib/actions/user";
import { PhoneInput, ConfirmSubmitButton } from "@/components/ui";
import { toBengaliDigits } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string; q?: string; role?: string; status?: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page || 1));
  const query = params?.q?.trim();
  const roleFilter = params?.role;
  const statusFilter = params?.status;
  const db = await getDb();
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  // KPI stats
  const totalCount = await db
    .select({ count: count() })
    .from(users)
    .where(isNull(users.deleted_at))
    .get();

  const activeCount = await db
    .select({ count: count() })
    .from(users)
    .where(and(eq(users.account_status, "approved"), isNull(users.deleted_at)))
    .get();

  const suspendedCount = await db
    .select({ count: count() })
    .from(users)
    .where(and(eq(users.account_status, "suspended"), isNull(users.deleted_at)))
    .get();

  const pendingCount = await db
    .select({ count: count() })
    .from(users)
    .where(and(eq(users.account_status, "pending"), isNull(users.deleted_at)))
    .get();

  // Query conditions
  const conditions = [isNull(users.deleted_at)];

  if (query) {
    conditions.push(or(like(users.name, `%${query}%`), like(users.mobile, `%${query}%`))!);
  }

  if (roleFilter && roleFilter !== "all") {
    conditions.push(eq(users.role, roleFilter as any));
  }

  if (statusFilter && statusFilter !== "all") {
    conditions.push(eq(users.account_status, statusFilter.toLowerCase() as any));
  }

  const rows = await db
    .select()
    .from(users)
    .where(and(...conditions))
    .orderBy(desc(users.created_at))
    .limit(pageSize)
    .offset(offset)
    .all();

  const totalUsers = totalCount?.count ?? 0;

  return (
    <DashboardShell role="admin" title="User Management">
      <div className="w-full bg-surface px-space-md py-space-md">
        <div className="flex flex-col w-full space-y-space-md">
          {/* Top Command & Metrics Overview Bar */}
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
              <div className="space-y-1">
                <div className="flex items-center gap-space-xs">
                  <span className="px-2 py-0.5 rounded-full bg-primary text-secondary-container font-label-sm text-[11px] font-bold tracking-wider uppercase">
                    Fiduciary Directory
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-label-sm text-secondary font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {t("pages.admin_users.txt_1")}</span>
                </div>
                <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                  {t("pages.admin_users.txt_2")}</h1>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-4xl">
                  {t("pages.admin_users.txt_3")}</p>
              </div>
            </div>

            {/* Aggregate Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm pt-space-md mt-space-md border-t border-surface-container">
              <div className="p-space-sm rounded-lg bg-surface-container-low">
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                  <span>{t("pages.admin_users.txt_4")}</span>
                  <span className="material-symbols-outlined text-[16px] text-primary">groups</span>
                </div>
                <div className="font-headline-md text-headline-md font-bold text-primary mt-1">
                  {totalUsers} <span className="font-body-sm font-normal text-on-surface-variant">{t("pages.admin_agents.txt_6")}</span>
                </div>
              </div>

              <div className="p-space-sm rounded-lg bg-surface-container-low">
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                  <span>{t("pages.admin_users.txt_5")}</span>
                  <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
                </div>
                <div className="font-headline-md text-headline-md font-bold text-on-surface mt-1">
                  {activeCount?.count ?? 0} <span className="font-body-sm font-normal text-on-surface-variant">{t("pages.admin_agents.txt_6")}</span>
                </div>
              </div>

              <div className="p-space-sm rounded-lg bg-surface-container-low">
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                  <span>{t("pages.admin_users.txt_6")}</span>
                  <span className="material-symbols-outlined text-[16px] text-error">gavel</span>
                </div>
                <div className="font-headline-md text-headline-md font-bold text-error mt-1">
                  {suspendedCount?.count ?? 0} <span className="font-body-sm font-normal text-on-surface-variant">{t("pages.admin_agents.txt_6")}</span>
                </div>
              </div>

              <div className="p-space-sm rounded-lg bg-surface-container-low">
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
                  <span>{t("pages.admin_users.txt_7")}</span>
                  <span className="material-symbols-outlined text-[16px] text-outline">pending_actions</span>
                </div>
                <div className="font-headline-md text-headline-md font-bold text-on-surface-variant mt-1">
                  {pendingCount?.count ?? 0} <span className="font-body-sm font-normal text-on-surface-variant">{t("pages.admin_agents.txt_6")}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Admin User Creation Card */}
          <details className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm border border-surface-container group">
            <summary className="flex items-center justify-between cursor-pointer font-label-lg text-primary font-bold select-none">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary">person_add</span>
                <span>{t("pages.admin_users.txt_direct_admin_creation")}</span>
              </div>
              <span className="material-symbols-outlined group-open:rotate-180 transition-transform text-outline">
                expand_more
              </span>
            </summary>

            <form action={adminCreateUserAction} className="mt-space-md pt-space-md border-t border-surface-container flex flex-col gap-space-md">
              <p className="text-xs text-on-surface-variant">
                {t("pages.admin_users.txt_approved_pbkdf2")}</p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface" htmlFor="user_name">
                    {t("pages.admin_users.txt_full_name")}<span className="text-error">*</span>
                  </label>
                  <input
                    id="user_name"
                    name="name"
                    required
                    placeholder={t("pages.admin_users.placeholder_11")}
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface" htmlFor="user_mobile">
                    {t("home.jv.inputPhone")}<span className="text-error">*</span>
                  </label>
                  <PhoneInput id="user_mobile" name="mobile" required placeholder="1XXXXXXXXX" />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface" htmlFor="user_role">
                    {t("pages.admin_users.txt_role")}<span className="text-error">*</span>
                  </label>
                  <select
                    id="user_role"
                    name="role"
                    defaultValue="buyer"
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm font-semibold border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  >
                    <option value="buyer">{t("pages.admin_approvals.txt_buyer")}</option>
                    <option value="seller">{t("pages.admin_roles.txt_seller")}</option>
                    <option value="agent">{t("pages.admin_approvals.txt_agent")}</option>
                    <option value="developer">{t("pages.admin_approvals.txt_developer")}</option>
                    <option value="admin">{t("pages.admin_users.txt_admin")}</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface" htmlFor="company_code">
                    {t("pages.admin_users.txt_14")}</label>
                  <select
                    id="company_code"
                    name="company_code"
                    defaultValue="other"
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  >
                    <option value="epic">EPIC Properties</option>
                    <option value="bti">BTI</option>
                    <option value="cpdl">CPDL</option>
                    <option value="other">Other / Independent</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface" htmlFor="company_name">
                    {t("pages.admin_users.txt_15")}</label>
                  <input
                    id="company_name"
                    name="company_name"
                    placeholder={t("pages.admin_users.placeholder_16")}
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface" htmlFor="user_email">
                    {t("pages.admin_users.txt_17")}</label>
                  <input
                    id="user_email"
                    name="email"
                    type="email"
                    placeholder="email@example.com"
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-bold text-sm shadow transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
                  <span>{t("pages.admin_users.txt_18")}</span>
                </button>
              </div>
            </form>
          </details>

          {/* Role Filter Tabs */}
          <div className="bg-surface-container-lowest rounded-xl p-space-sm shadow-sm flex flex-wrap items-center gap-1">
            <Link
              href="/admin/users"
              className={`px-3 py-1.5 rounded-lg font-label-md text-xs font-semibold ${
                !roleFilter || roleFilter === "all" ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
              }`}
            >
              {t("pages.admin_users.txt_19")}</Link>
            <Link
              href="/admin/users?role=buyer"
              className={`px-3 py-1.5 rounded-lg font-label-md text-xs font-semibold ${
                roleFilter === "buyer" ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
              }`}
            >
              {t("pages.admin_approvals.txt_buyer")}</Link>
            <Link
              href="/admin/users?role=seller"
              className={`px-3 py-1.5 rounded-lg font-label-md text-xs font-semibold ${
                roleFilter === "seller" ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
              }`}
            >
              {t("pages.admin_roles.txt_seller")}</Link>
            <Link
              href="/admin/users?role=agent"
              className={`px-3 py-1.5 rounded-lg font-label-md text-xs font-semibold ${
                roleFilter === "agent" ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
              }`}
            >
              {t("pages.admin_approvals.txt_agent")}</Link>
            <Link
              href="/admin/users?role=developer"
              className={`px-3 py-1.5 rounded-lg font-label-md text-xs font-semibold ${
                roleFilter === "developer" ? "bg-primary text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
              }`}
            >
              {t("pages.admin_approvals.txt_developer")}</Link>
          </div>

          {/* Search Bar */}
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
            <form method="GET" action="/admin/users" className="flex items-center gap-2">
              <input
                name="q"
                defaultValue={query || ""}
                placeholder={t("pages.admin_users.placeholder_20")}
                className="w-full h-10 px-4 rounded-lg bg-surface-container-low text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="h-10 px-4 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-semibold text-sm transition-colors cursor-pointer"
              >
                {t("nav.search")}</button>
            </form>
          </div>

          {/* Master Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="px-space-md py-space-sm bg-surface-container-low flex items-center justify-between">
              <span className="text-primary font-bold text-label-md">{t("pages.admin_users.txt_21")}{rows.length} {t("pages.admin_users.txt_22")}</span>
              <span className="text-xs text-on-surface-variant font-numerical-data">{t("pages.admin_audit.txt_35")}{page}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-body-sm text-body-sm">
                <thead className="bg-primary text-on-primary font-label-sm uppercase select-none">
                  <tr>
                    <th className="py-3 px-3">{t("pages.admin_users.txt_23")}</th>
                    <th className="py-3 px-3">{t("pages.admin_users.txt_role")}</th>
                    <th className="py-3 px-3">{t("pages.admin_agents.txt_14")}</th>
                    <th className="py-3 px-3">{t("pages.admin_users.txt_24")}</th>
                    <th className="py-3 px-3 text-right">{t("pages.admin_users.txt_25")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container text-on-surface">
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-on-surface-variant">
                        {t("pages.admin_users.txt_26")}</td>
                    </tr>
                  ) : (
                    rows.map((u) => (
                      <tr key={u.id} className="hover:bg-surface-container-low transition-colors">
                        <td className="py-3 px-3">
                          <div className="flex flex-col">
                            <Link href={`/admin/users/${u.id}`} className="font-bold text-primary hover:underline">
                              {u.name}
                            </Link>
                            <span className="text-xs text-secondary font-mono">{u.mobile}</span>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded-full bg-surface-container text-primary font-bold text-xs uppercase">
                            {u.role}
                          </span>
                        </td>

                        <td className="py-3 px-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                              u.account_status === "approved"
                                ? "bg-primary-container text-on-primary"
                                : u.account_status === "suspended"
                                ? "bg-error-container text-error"
                                : "bg-surface-container-high text-on-surface"
                            }`}
                          >
                            {u.account_status.toUpperCase()}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-xs text-on-surface-variant font-mono">
                          {new Date(u.created_at).toLocaleDateString()}
                        </td>

                        <td className="py-3 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5 flex-wrap">
                            <Link
                              href={`/admin/users/${u.id}`}
                              className="px-2 py-1 rounded bg-surface-container text-primary text-xs font-semibold hover:bg-surface-container-high transition-colors"
                            >
                              {t("pages.admin.txt_94")}</Link>

                            {/* Reset PIN Action: Generates new PIN, hashes with PBKDF2, queues SMS, shows NOTHING in UI */}
                            <form
                              action={async () => {
                                "use server";
                                await adminResetPinAction(u.id);
                              }}
                            >
                              <ConfirmSubmitButton
                                confirmMessage={`সতর্কতা: ${u.name} এর বর্তমান পিন বাতিল করে একটি নতুন পিন তৈরি ও এসএমএস পাঠানো হবে। আপনি কি নিশ্চিত?`}
                                title={t("pages.admin_users.title_27")}
                                className="px-2 py-1 rounded bg-surface-container-high hover:bg-surface-variant text-primary text-xs font-semibold cursor-pointer"
                              >
                                {t("pages.admin_users.txt_28")}</ConfirmSubmitButton>
                            </form>

                            {/* Suspend or Reactivate */}
                            {u.account_status === "approved" && u.role !== "admin" && (
                              <form
                                action={async () => {
                                  "use server";
                                  await adminSuspendUserAction(u.id);
                                }}
                              >
                                <ConfirmSubmitButton
                                  confirmMessage={`সতর্কতা: ${u.name} কে সাময়িকভাবে স্থগিত করা হবে এবং সে অ্যাকাউন্টে প্রবেশ করতে পারবে না। আপনি কি নিশ্চিত?`}
                                  className="px-2 py-1 rounded bg-error-container text-error hover:bg-error/20 text-xs font-semibold cursor-pointer"
                                >
                                  {t("status.onHold")}</ConfirmSubmitButton>
                              </form>
                            )}

                            {u.account_status === "suspended" && (
                              <form
                                action={async () => {
                                  "use server";
                                  await adminReactivateUserAction(u.id);
                                }}
                              >
                                <button
                                type="submit"
                                className="px-2 py-1 rounded bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed text-xs font-semibold cursor-pointer"
                              >
                                {t("pages.admin_users.txt_29")}</button>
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

            {/* Pagination Controls */}
            {totalUsers > pageSize && (
              <div className="px-space-md py-space-sm bg-surface-container-low border-t border-surface-container flex items-center justify-between">
                <span className="text-xs text-on-surface-variant font-numerical-data">
                  {t("pages.admin_audit.txt_7")}{lang === "bn" ? toBengaliDigits(totalUsers) : totalUsers} {t("pages.admin_users.txt_30")}{lang === "bn" ? toBengaliDigits(page) : page} / {lang === "bn" ? toBengaliDigits(Math.ceil(totalUsers / pageSize)) : Math.ceil(totalUsers / pageSize)}
                </span>
                <div className="flex gap-2">
                  {page > 1 && (
                    <Link
                      href={`/admin/users?page=${page - 1}${roleFilter ? `&role=${roleFilter}` : ""}${query ? `&q=${query}` : ""}`}
                      className="px-3 py-1 rounded bg-surface-container text-primary font-semibold text-xs hover:bg-surface-container-high"
                    >
                      {t("common.previous")}</Link>
                  )}
                  {page * pageSize < totalUsers && (
                    <Link
                      href={`/admin/users?page=${page + 1}${roleFilter ? `&role=${roleFilter}` : ""}${query ? `&q=${query}` : ""}`}
                      className="px-3 py-1 rounded bg-primary text-on-primary font-semibold text-xs hover:bg-primary-container"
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
