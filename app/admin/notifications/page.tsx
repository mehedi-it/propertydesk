import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { count, eq, and, isNull, desc, or } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { notifications } from "@/db/schema";
import {
  markNotificationReadAction,
  markAllNotificationsReadAction,
} from "@/lib/actions/notification";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string; unread?: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  const admin = await requireRole("admin");
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page || 1));
  const filterUnread = params?.unread === "1";
  const db = await getDb();
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  const userCondition = or(
    eq(notifications.user_id, admin.id),
    eq(notifications.user_id, "usr_admin_master")
  );

  const totalCount = await db
    .select({ count: count() })
    .from(notifications)
    .where(and(userCondition, isNull(notifications.deleted_at)))
    .get();

  const unreadCount = await db
    .select({ count: count() })
    .from(notifications)
    .where(
      and(
        userCondition,
        isNull(notifications.read_at),
        isNull(notifications.deleted_at)
      )
    )
    .get();

  const conditions = [
    userCondition,
    isNull(notifications.deleted_at),
  ];
  if (filterUnread) {
    conditions.push(isNull(notifications.read_at));
  }

  const rows = await db
    .select()
    .from(notifications)
    .where(and(...conditions))
    .orderBy(desc(notifications.created_at))
    .limit(pageSize)
    .offset(offset)
    .all();

  return (
    <DashboardShell role="admin" title="Notification Center">
      <div className="w-full bg-surface min-h-screen px-space-lg py-space-md">
        <div className="flex flex-col w-full">
          <div className="flex flex-col gap-space-lg max-w-[1600px] mx-auto w-full">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-space-sm">
                  <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-wider font-bold">
                    Audit Core
                  </span>
                  <span className="text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider font-semibold">
                    Central Relay
                  </span>
                </div>
                <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                  {t("pages.admin_notifications.txt_1")}</h1>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
                  {t("pages.admin_notifications.txt_-")}</p>
              </div>

              <div className="flex flex-wrap items-center gap-space-sm shrink-0">
                <form action={markAllNotificationsReadAction}>
                  <button
                    type="submit"
                    className="flex items-center gap-space-xs px-space-md py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-primary font-label-md text-label-md transition-colors shadow-sm font-semibold cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">done_all</span>
                    <span>{t("pages.admin_notifications.txt_3")}</span>
                  </button>
                </form>
              </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
              <div className="bg-surface-container-lowest p-space-md rounded-xl flex items-center justify-between shadow-sm relative overflow-hidden">
                <div className="flex flex-col gap-1 z-10">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                    {t("pages.admin_notifications.txt_total")}</span>
                  <span className="font-headline-xl text-headline-xl text-primary font-bold">
                    {totalCount?.count ?? 0} <span className="font-label-md text-label-md font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span>
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-[26px]">notifications_active</span>
                </div>
              </div>

              <div className="bg-surface-container-lowest p-space-md rounded-xl flex items-center justify-between shadow-sm relative overflow-hidden">
                <div className="flex flex-col gap-1 z-10">
                  <div className="flex items-center gap-1.5">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                      {t("pages.admin_notifications.txt_unread")}</span>
                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-headline-xl text-headline-xl text-secondary font-bold">
                      {unreadCount?.count ?? 0}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold">
                      {t("pages.admin_notifications.txt_6")}</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
                  <span className="material-symbols-outlined text-[26px]">mark_email_unread</span>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-2">
              <Link
                href="/admin/notifications"
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  !filterUnread ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface"
                }`}
              >
                {t("pages.admin_notifications.txt_7")}{totalCount?.count ?? 0})
              </Link>
              <Link
                href="/admin/notifications?unread=1"
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  filterUnread ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface"
                }`}
              >
                {t("pages.admin_notifications.txt_8")}{unreadCount?.count ?? 0})
              </Link>
            </div>

            {/* Notification Stream */}
            <div className="flex flex-col gap-space-md">
              {rows.length === 0 ? (
                <div className="p-12 text-center bg-surface-container-lowest rounded-xl shadow-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-4xl mb-2 text-outline">notifications_off</span>
                  <p className="font-body-lg font-semibold">{t("pages.admin_notifications.txt_9")}</p>
                </div>
              ) : (
                rows.map((n) => {
                  const isUnread = !n.read_at;
                  return (
                    <article
                      key={n.id}
                      className={`relative bg-surface-container-lowest rounded-xl p-space-md shadow-sm transition-all hover:shadow-md overflow-hidden ${
                        isUnread ? "border-l-4 border-secondary" : ""
                      }`}
                    >
                      <div className="flex flex-col gap-space-sm">
                        <div className="flex flex-wrap items-center justify-between gap-space-xs">
                          <div className="flex items-center gap-space-xs">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-label-sm text-xs bg-surface-container text-primary font-bold">
                              {n.title}
                            </span>
                            {isUnread && (
                              <span className="w-2 h-2 rounded-full bg-error" title={t("pages.admin_notifications.title_10")}></span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-on-surface-variant font-label-sm text-xs">
                            <span className="material-symbols-outlined text-[15px]">schedule</span>
                            <span className="font-mono">{new Date(n.created_at).toLocaleString()}</span>
                          </div>
                        </div>

                        <p className="font-body-md text-body-md text-on-surface leading-relaxed">
                          {n.body}
                        </p>

                        <div className="flex justify-end pt-2 border-t border-surface-container">
                          {isUnread ? (
                            <form
                              action={async () => {
                                "use server";
                                await markNotificationReadAction(n.id);
                              }}
                            >
                              <button
                                type="submit"
                                className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-[14px]">check</span>
                                <span>{t("pages.admin_notifications.txt_11")}</span>
                              </button>
                            </form>
                          ) : (
                            <span className="text-xs text-outline font-semibold">{t("pages.admin_notifications.txt_12")}</span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
