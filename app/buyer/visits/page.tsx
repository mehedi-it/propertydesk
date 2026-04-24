import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { count, eq, and, isNull, desc, or } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { visits, visitStatusHistory, properties, users, categories } from "@/db/schema";
import { requestVisitAction, adminUpdateVisitAction } from "@/lib/actions/visit";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string; new?: string; property_id?: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  const buyer = await requireRole("buyer");
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page || 1));
  const isNewModalOpen = params?.new === "1";
  const db = await getDb();
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  // KPI counts
  const upcomingCount = await db
    .select({ count: count() })
    .from(visits)
    .where(
      and(
        eq(visits.buyer_id, buyer.id),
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
        eq(visits.buyer_id, buyer.id),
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
        eq(visits.buyer_id, buyer.id),
        eq(visits.status, "rescheduled"),
        isNull(visits.deleted_at)
      )
    )
    .get();

  const cancelledCount = await db
    .select({ count: count() })
    .from(visits)
    .where(
      and(
        eq(visits.buyer_id, buyer.id),
        eq(visits.status, "cancelled"),
        isNull(visits.deleted_at)
      )
    )
    .get();

  // Load Buyer's Visits
  const rows = await db
    .select({
      visit: visits,
      property_display_id: properties.display_id,
      property_auto_label: properties.auto_label,
      property_area: properties.area,
      category_name: categories.name_bn,
      agent_name: users.name,
      agent_mobile: users.mobile,
    })
    .from(visits)
    .innerJoin(properties, eq(visits.property_id, properties.id))
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .leftJoin(users, eq(visits.assigned_user_id, users.id))
    .where(and(eq(visits.buyer_id, buyer.id), isNull(visits.deleted_at)))
    .orderBy(desc(visits.created_at))
    .limit(pageSize)
    .offset(offset)
    .all();

  // Load available active properties for request modal
  const availableProperties = await db
    .select({
      id: properties.id,
      display_id: properties.display_id,
      auto_label: properties.auto_label,
      area: properties.area,
    })
    .from(properties)
    .where(and(eq(properties.status, "active"), isNull(properties.deleted_at)))
    .limit(20)
    .all();

  return (
    <DashboardShell role="buyer" title="Buyer Site Visits">
      <div className="bg-surface w-full px-space-lg py-space-lg">
        <div className="flex flex-col w-full">
          {/* Top Context Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm mb-1 uppercase tracking-wider">
                <span>{t("pages.admin_agents.txt_1")}</span>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-primary font-bold">{t("pages.buyer_visits.txt_1")}</span>
              </div>
              <h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight">
                {t("pages.buyer_visits.txt_site_visits_ledger")}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                {t("dashboard_extra.extra_63")}</p>
            </div>
            {/* Action Header Button */}
            <div className="flex items-center gap-space-sm">
              <Link
                href="/buyer/visits?new=1"
                className="inline-flex items-center gap-space-xs px-space-lg py-2.5 bg-secondary-container text-on-secondary-container font-label-lg text-label-lg rounded-xl font-bold shadow-md hover:bg-secondary-fixed transition-colors"
                id="openModalBtn"
              >
                <span className="material-symbols-outlined text-[20px]">calendar_add_on</span>
                <span>{t("dashboard_extra.extra_64")}</span>
              </Link>
            </div>
          </div>

          {/* KPI Stat Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-lg">
            {/* Upcoming */}
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">{t("pages.buyer_visits.txt_upcoming")}</span>
                <div className="w-8 h-8 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[18px]">event_upcoming</span>
                </div>
              </div>
              <div className="mt-space-md">
                <div className="flex items-baseline gap-space-xs">
                  <span className="font-headline-xl text-headline-xl text-primary font-bold">
                    {upcomingCount?.count ?? 0}
                  </span>
                  <span className="font-label-sm text-label-sm text-secondary font-semibold">{t("pages.buyer_visits.txt_6")}</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.buyer_visits.txt_7")}</p>
              </div>
            </div>

            {/* Completed */}
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">{t("pages.admin_visits.txt_completed")}</span>
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[18px]">task_alt</span>
                </div>
              </div>
              <div className="mt-space-md">
                <div className="flex items-baseline gap-space-xs">
                  <span className="font-headline-xl text-headline-xl text-primary font-bold">
                    {completedCount?.count ?? 0}
                  </span>
                  <span className="font-label-sm text-label-sm text-primary-container font-semibold">{t("pages.buyer_visits.txt_8")}</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.buyer_visits.txt_9")}</p>
              </div>
            </div>

            {/* Rescheduled */}
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">{t("pages.buyer_visits.txt_10")}</span>
                <div className="w-8 h-8 rounded-full bg-secondary-fixed/30 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[18px]">update</span>
                </div>
              </div>
              <div className="mt-space-md">
                <div className="flex items-baseline gap-space-xs">
                  <span className="font-headline-xl text-headline-xl text-primary font-bold">
                    {rescheduledCount?.count ?? 0}
                  </span>
                  <span className="font-label-sm text-label-sm text-secondary font-semibold">{t("pages.buyer_visits.txt_11")}</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.buyer_visits.txt_12")}</p>
              </div>
            </div>

            {/* Cancelled */}
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">{t("pages.buyer_visits.txt_cancelled")}</span>
                <div className="w-8 h-8 rounded-full bg-error-container/40 flex items-center justify-center text-error">
                  <span className="material-symbols-outlined text-[18px]">event_busy</span>
                </div>
              </div>
              <div className="mt-space-md">
                <div className="flex items-baseline gap-space-xs">
                  <span className="font-headline-xl text-headline-xl text-primary font-bold">
                    {cancelledCount?.count ?? 0}
                  </span>
                  <span className="font-label-sm text-label-sm text-error font-semibold">{t("pages.buyer_visits.txt_14")}</span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.buyer_visits.txt_15")}</p>
              </div>
            </div>
          </div>

          {/* Operational Protocol Directive Banner */}
          <div className="bg-primary-container text-on-primary rounded-xl p-space-md mb-space-lg shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-space-md">
            <div className="flex items-start gap-space-md">
              <div className="p-2 bg-tertiary-container rounded-lg text-secondary-container mt-0.5">
                <span className="material-symbols-outlined text-[24px]">verified_user</span>
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm font-semibold tracking-tight text-on-primary">
                  {t("pages.buyer_visits.txt_-")}</span>
                <span className="font-body-sm text-body-sm text-surface-container-highest mt-0.5">
                  {t("dashboard_extra.extra_65")}</span>
              </div>
            </div>
            <div className="flex items-center gap-space-sm self-end md:self-center shrink-0">
              <span className="font-label-sm text-label-sm bg-tertiary text-surface-bright px-3 py-1.5 rounded-lg font-mono">
                STRICT: ZERO BROKER POLICY
              </span>
            </div>
          </div>

          {/* Main Ledger List */}
          <div className="flex flex-col gap-space-md">
            <div className="flex items-center justify-between mb-1">
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                {t("pages.buyer_visits.txt_scheduled_field_inspections")}</h2>
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px]">info</span>
                <span>{t("pages.buyer_visits.txt_18")}</span>
              </div>
            </div>

            {rows.length === 0 ? (
              <div className="p-12 text-center bg-surface-container-lowest rounded-xl shadow-sm text-on-surface-variant">
                <span className="material-symbols-outlined text-4xl mb-2 text-outline">event_busy</span>
                <p className="font-body-lg font-semibold">{t("pages.buyer_visits.txt_19")}</p>
                <p className="text-sm mt-1">{t("pages.buyer_visits.txt_20")}</p>
              </div>
            ) : (
              rows.map((row) => {
                const statusColor =
                  row.visit.status === "confirmed"
                    ? "bg-secondary-fixed/40 text-on-secondary-container"
                    : row.visit.status === "completed"
                    ? "bg-surface-container-high text-primary"
                    : row.visit.status === "cancelled"
                    ? "bg-error-container text-error"
                    : "bg-surface-container text-on-surface-variant";

                return (
                  <div
                    key={row.visit.id}
                    className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden relative"
                  >
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-[5px] ${
                        row.visit.status === "confirmed"
                          ? "bg-secondary"
                          : row.visit.status === "completed"
                          ? "bg-primary"
                          : row.visit.status === "cancelled"
                          ? "bg-error"
                          : "bg-outline"
                      }`}
                    ></div>
                    <div className="p-space-lg pl-7">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm pb-space-sm">
                        <div className="flex flex-wrap items-center gap-space-xs">
                          <span className="font-label-lg text-label-lg font-bold text-primary font-mono tracking-wide bg-surface-container-high px-2.5 py-1 rounded-lg">
                            {row.property_display_id}
                          </span>
                          <span className="font-label-sm text-label-sm bg-surface-container text-primary font-semibold px-2 py-0.5 rounded-full">
                            {row.property_auto_label || row.category_name || "প্রপার্টি"}
                          </span>
                          <span className="font-label-sm text-label-sm text-on-surface-variant flex items-center gap-1">
                            <span className="material-symbols-outlined text-[14px]">location_on</span>
                            {row.property_area}{t("pages.admin_deals__id_.txt_2")}</span>
                        </div>
                        <div className="flex items-center gap-space-xs">
                          <span
                            className={`inline-flex items-center gap-1 font-label-sm text-label-sm px-3 py-1 rounded-full font-bold ${statusColor}`}
                          >
                            <span className="w-2 h-2 rounded-full bg-current"></span>
                            {row.visit.status.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg py-space-md">
                        <div className="flex flex-col gap-space-xs">
                          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                            {t("pages.buyer_visits.txt_21")}</span>
                          <div className="flex items-center gap-space-xs text-primary font-bold font-headline-sm text-headline-sm">
                            <span className="material-symbols-outlined text-[20px] text-secondary">calendar_clock</span>
                            <span>{row.visit.preferred_date}</span>
                            <span className="text-on-surface-variant font-normal text-body-md font-body-md">
                              | {row.visit.preferred_time}
                            </span>
                          </div>
                          {row.visit.notes && (
                            <div className="mt-2 p-space-sm rounded-lg bg-surface-container-low flex flex-col gap-1">
                              <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold flex items-center gap-1">
                                <span className="material-symbols-outlined text-[16px] text-primary">notes</span>
                                {t("pages.buyer_visits.txt_22")}</span>
                              <p className="font-body-sm text-body-sm text-on-surface">{row.visit.notes}</p>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col gap-space-xs">
                          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                            {t("dashboard_extra.extra_66")}</span>
                          <div className="flex items-start gap-space-sm bg-surface-container-lowest p-space-xs rounded-lg">
                            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                              <span className="material-symbols-outlined text-[20px]">person_pin</span>
                            </div>
                            <div className="flex flex-col">
                              <span className="font-label-lg text-label-lg font-bold text-on-surface">
                                {row.agent_name || "অফিসার নিযুক্তির অপেক্ষায়"}
                              </span>
                              <span className="font-body-sm text-body-sm text-on-surface-variant">
                                {t("pages.buyer_visits.txt_23")}</span>
                              {row.agent_mobile && (
                                <span className="font-label-sm text-label-sm text-primary font-mono mt-1 font-semibold flex items-center gap-1">
                                  <span className="material-symbols-outlined text-[14px]">call</span>
                                  {row.agent_mobile}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-col gap-space-xs">
                          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                            {t("pages.buyer_visits.txt_24")}</span>
                          <p className="font-body-sm text-body-sm text-on-surface bg-surface-container-low p-space-sm rounded-lg">
                            {row.visit.feedback ||
                              (row.visit.cancel_reason
                                ? `বাতিলের কারণ: ${row.visit.cancel_reason}`
                                : "মালিকপক্ষের প্রতিনিধি ও দলিলের মূল সার্টিফাইড কপি সহ প্রশাসনিক টিম উপস্থিত থাকবে।")}
                          </p>
                        </div>
                      </div>

                      {/* Action Toolbar */}
                      <div className="flex flex-wrap items-center justify-between gap-space-sm mt-space-md pt-space-sm border-t border-surface-container">
                        <div className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
                          <span className="material-symbols-outlined text-[16px] text-secondary">lightbulb</span>
                          <span>{t("pages.buyer_visits.txt_25")}</span>
                        </div>
                        {row.visit.status !== "completed" && row.visit.status !== "cancelled" && (
                          <div className="flex items-center gap-space-xs">
                            <form
                              action={async () => {
                                "use server";
                                const fd = new FormData();
                                fd.set("visit_id", row.visit.id);
                                fd.set("intent", "cancel");
                                fd.set("cancel_reason", "ক্রেতা কর্তৃক প্রত্যাহার");
                                await adminUpdateVisitAction(fd);
                              }}
                            >
                              <button
                                type="submit"
                                className="px-space-md py-1.5 rounded-lg bg-error-container hover:bg-error/20 text-on-error-container font-label-sm text-label-sm font-semibold transition-colors flex items-center gap-1"
                              >
                                <span className="material-symbols-outlined text-[16px]">cancel</span>
                                <span>{t("pages.admin_approvals.txt_cancel")}</span>
                              </button>
                            </form>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Modal Overlay: Request Site Visit */}
        {isNewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-container/60 backdrop-blur-xs transition-opacity duration-200">
            <div className="bg-surface-container-lowest w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[942px]">
              <div className="bg-primary text-on-primary px-space-lg py-space-md flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <div className="w-8 h-8 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-headline-md text-headline-md font-bold tracking-tight text-on-primary">
                      {t("pages.buyer_visits.txt_request_site_visit")}</h3>
                    <p className="font-body-sm text-body-sm text-surface-container-highest">
                      {t("pages.buyer_visits.txt_propertydesk")}</p>
                  </div>
                </div>
                <Link
                  href="/buyer/visits"
                  className="w-8 h-8 rounded-lg bg-tertiary text-on-primary hover:bg-tertiary-container flex items-center justify-center transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </Link>
              </div>

              <form action={requestVisitAction} className="p-space-lg flex flex-col gap-space-md overflow-y-auto">
                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-primary font-bold flex items-center justify-between">
                    <span>{t("pages.buyer_visits.txt_select_property")}</span>
                    <span className="font-label-sm text-label-sm text-secondary font-normal">
                      {t("pages.buyer_visits.txt_27")}</span>
                  </label>
                  <select
                    name="property_id"
                    required
                    defaultValue={params?.property_id || ""}
                    className="w-full bg-surface-container-low text-primary font-body-md text-body-md rounded-lg px-space-md py-2.5 outline-none focus:bg-surface-container-lowest transition-all"
                  >
                    {availableProperties.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.display_id}: {p.auto_label || p.area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-label-md text-primary font-bold">
                      {t("pages.buyer_visits.txt_preferred_date")}</label>
                    <input
                      name="preferred_date"
                      type="date"
                      required
                      className="w-full bg-surface-container-low text-primary font-body-md text-body-md rounded-lg px-space-md py-2.5 outline-none focus:bg-surface-container-lowest transition-all"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-label-md text-primary font-bold">
                      {t("pages.buyer_visits.txt_preferred_time")}</label>
                    <input
                      name="preferred_time"
                      type="text"
                      placeholder={t("pages.buyer_visits.placeholder_30")}
                      required
                      className="w-full bg-surface-container-low text-primary font-body-md text-body-md rounded-lg px-space-md py-2.5 outline-none focus:bg-surface-container-lowest transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-label-md text-label-md text-primary font-bold">
                    {t("pages.buyer_visits.txt_visit_notes_amp_queries")}</label>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder={t("pages.buyer_visits.placeholder_32")}
                    className="w-full bg-surface-container-low text-primary font-body-md text-body-md rounded-lg p-space-md outline-none focus:bg-surface-container-lowest transition-all resize-none"
                  ></textarea>
                </div>

                <div className="flex items-center justify-end gap-space-md pt-space-xs mt-1">
                  <Link
                    href="/buyer/visits"
                    className="px-space-lg py-2.5 rounded-xl bg-surface-container text-on-surface hover:bg-surface-container-high font-label-md text-label-md font-bold transition-colors"
                  >
                    {t("pages.admin_matching_manual.txt_cancel")}</Link>
                  <button
                    type="submit"
                    className="px-space-xl py-2.5 rounded-xl bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-label-md text-label-md font-bold transition-colors shadow-md flex items-center gap-space-xs cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">send</span>
                    <span>{t("pages.buyer_visits.txt_submit_request")}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
