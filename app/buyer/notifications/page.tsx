import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { count, eq, and, isNull, desc } from "drizzle-orm";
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
  const buyer = await requireRole("buyer");
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page || 1));
  const filterUnread = params?.unread === "1";
  const db = await getDb();
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  const totalCount = await db
    .select({ count: count() })
    .from(notifications)
    .where(and(eq(notifications.user_id, buyer.id), isNull(notifications.deleted_at)))
    .get();

  const unreadCount = await db
    .select({ count: count() })
    .from(notifications)
    .where(
      and(
        eq(notifications.user_id, buyer.id),
        isNull(notifications.read_at),
        isNull(notifications.deleted_at)
      )
    )
    .get();

  const conditions = [
    eq(notifications.user_id, buyer.id),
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
    <DashboardShell role="buyer" title="Notifications">
      <div className="bg-surface w-full px-space-lg py-space-lg">
        <div className="flex flex-col w-full">
          {/* Top Headline Context Banner */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs mb-1">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                  {t("pages.buyer_notifications.txt_-")}</span>
                <span className="text-outline-variant">•</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-mono">
                  {buyer.name}
                </span>
              </div>
              <h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight">
                {t("pages.agent_notifications.txt_2")}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                {t("pages.buyer_notifications.txt_2")}</p>
            </div>

            {/* Global Controls */}
            <div className="flex flex-wrap items-center gap-space-sm">
              <form action={markAllNotificationsReadAction}>
                <button
                  type="submit"
                  className="inline-flex items-center gap-space-xs px-space-md py-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-all font-label-md text-label-md active:scale-95 shadow-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px] text-primary">done_all</span>
                  <span>{t("pages.agent_notifications.txt_4")}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Metric Badges Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-lg">
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.agent_notifications.txt_5")}</span>
                <span className="font-headline-lg text-headline-lg text-primary font-bold mt-1 font-mono">
                  {totalCount?.count ?? 0} {t("pages.admin_approvals.txt_9")}</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[24px]">notifications</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-error font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
                  {t("pages.agent_notifications.txt_6")}</span>
                <span className="font-headline-lg text-headline-lg text-error font-bold mt-1 font-mono">
                  {unreadCount?.count ?? 0} {t("pages.admin_approvals.txt_9")}</span>
              </div>
              <div className="w-12 h-12 rounded-xl bg-error-container/40 flex items-center justify-center text-error">
                <span className="material-symbols-outlined text-[24px]">mark_email_unread</span>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 mb-4">
            <Link
              href="/buyer/notifications"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                !filterUnread ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface"
              }`}
            >
              {t("pages.agent_notifications.txt_7")}{totalCount?.count ?? 0})
            </Link>
            <Link
              href="/buyer/notifications?unread=1"
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                filterUnread ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface"
              }`}
            >
              {t("pages.admin_notifications.txt_8")}{unreadCount?.count ?? 0})
            </Link>
          </div>

          {/* Feed Container */}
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
    </DashboardShell>
  );
}
