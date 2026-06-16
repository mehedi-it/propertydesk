import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { count, eq, and, isNull, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { deals, properties, users } from "@/db/schema";
import { createDealAction } from "@/lib/actions/deal";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string; new?: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page || 1));
  const isNewModalOpen = params?.new === "1";
  const db = await getDb();
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  // KPI Metrics
  const allDeals = await db
    .select({
      id: deals.id,
      status: deals.status,
      final_price: deals.final_price,
    })
    .from(deals)
    .where(isNull(deals.deleted_at))
    .all();

  const totalDealsCount = allDeals.length;
  const wonDealsCount = allDeals.filter((d) => d.status === "closed_won" || d.status === "completed").length;
  const bookingCount = allDeals.filter((d) => d.status === "booking_pending").length;
  const totalVolume = allDeals.reduce((acc, d) => acc + (d.final_price || 0), 0);

  // Load paginated deals
  const rows = await db
    .select({
      deal: deals,
      property_id: properties.id,
      property_display_id: properties.display_id,
      property_auto_label: properties.auto_label,
      property_area: properties.area,
      buyer_name: users.name,
      buyer_mobile: users.mobile,
    })
    .from(deals)
    .innerJoin(properties, eq(deals.property_id, properties.id))
    .innerJoin(users, eq(deals.buyer_id, users.id))
    .where(isNull(deals.deleted_at))
    .orderBy(desc(deals.created_at))
    .limit(pageSize)
    .offset(offset)
    .all();

  // Load properties and buyers for modal
  const availableProps = await db
    .select({ id: properties.id, display_id: properties.display_id, auto_label: properties.auto_label })
    .from(properties)
    .where(isNull(properties.deleted_at))
    .limit(20)
    .all();

  const availableBuyers = await db
    .select({ id: users.id, name: users.name, mobile: users.mobile })
    .from(users)
    .where(and(eq(users.role, "buyer"), isNull(users.deleted_at)))
    .limit(20)
    .all();

  return (
    <DashboardShell role="admin" title="Deals Pipeline">
      <div className="w-full px-space-lg py-space-lg bg-surface">
        <div className="flex flex-col w-full space-y-space-md">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
            <Link href="/admin" className="hover:text-primary transition-colors cursor-pointer">
              {t("pages.admin_agents.txt_1")}</Link>
            <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
            <span className="text-primary font-bold">{t("pages.admin_deals.txt_deals_pipeline")}</span>
          </nav>

          {/* Header Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
            <div className="flex flex-col space-y-1">
              <div className="flex items-center gap-space-xs flex-wrap">
                <h1 className="font-headline-md text-headline-md text-primary tracking-tight">
                  {t("pages.admin_deals.txt_2")}</h1>
                <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-numerical-data">
                  Strict Audit Trail
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {t("pages.admin_deals.txt_-")}</p>
            </div>
            <div className="flex items-center gap-space-xs">
              <Link
                href="/admin/deals?new=1"
                className="flex items-center gap-1.5 px-space-md py-2 rounded-DEFAULT bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px] text-secondary-container">add_circle</span>
                <span>{t("pages.admin_deals.txt_4")}</span>
              </Link>
            </div>
          </div>

          {/* Pipeline Stage Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {t("pages.admin_deals.txt_5")}</span>
                <span className="font-headline-xl text-headline-xl text-primary font-numerical-data mt-0.5">
                  {t("pages.admin_deals.txt_6")}{(totalVolume / 10000000).toFixed(2)} {t("currency.crore")}</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {t("pages.admin_deals.txt_7")}</span>
              </div>
              <div className="w-12 h-12 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[24px]">payments</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {t("pages.admin_deals.txt_8")}</span>
                <span className="font-headline-xl text-headline-xl text-primary font-numerical-data mt-0.5">
                  {totalDealsCount} {t("pages.admin_deals.txt_9")}</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {t("pages.admin_deals.txt_10")}</span>
              </div>
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[24px]">real_estate_agent</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {t("pages.admin_deals.txt_11")}</span>
                <span className="font-headline-xl text-headline-xl text-secondary font-numerical-data mt-0.5">
                  {bookingCount} {t("pages.admin_deals.txt_9")}</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.admin_deals.txt_12")}</span>
              </div>
              <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                <span className="material-symbols-outlined text-[24px]">account_balance</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  {t("pages.admin_deals.txt_won")}</span>
                <span className="font-headline-xl text-headline-xl text-primary font-numerical-data mt-0.5">
                  {wonDealsCount} {t("pages.admin_deals.txt_9")}</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.admin_deals.txt_14")}</span>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[24px]">verified</span>
              </div>
            </div>
          </div>

          {/* Master Table View */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="px-space-md py-space-sm bg-surface-container-low flex items-center justify-between">
              <span className="text-primary font-bold text-label-md">{t("pages.admin_deals.txt_15")}{rows.length} {t("pages.admin_deals.txt_16")}</span>
              <span className="text-xs text-on-surface-variant">{t("pages.admin_audit.txt_35")}{page} {t("pages.admin_deals.txt_17")}</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-body-sm text-body-sm">
                <thead className="bg-primary text-on-primary font-label-sm uppercase select-none">
                  <tr>
                    <th className="py-3 px-3">{t("pages.admin_deals.txt_18")}</th>
                    <th className="py-3 px-3">{t("roles.buyer")}</th>
                    <th className="py-3 px-3">{t("pages.admin_agents.txt_14")}</th>
                    <th className="py-3 px-3 text-right">{t("pages.admin_deals.txt_19")}</th>
                    <th className="py-3 px-3">{t("pages.admin_deals.txt_20")}</th>
                    <th className="py-3 px-3 text-right">{t("pages.admin_deals.txt_21")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container text-on-surface">
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-on-surface-variant">
                        {t("pages.admin_deals.txt_22")}</td>
                    </tr>
                  ) : (
                    rows.map((r) => (
                      <tr key={r.deal.id} className="hover:bg-surface-container-low transition-colors">
                        <td className="py-3 px-3">
                          <div className="flex flex-col">
                            <span className="font-bold text-primary font-numerical-data">
                              {r.property_display_id}
                            </span>
                            <span className="text-xs text-on-surface-variant">{r.property_auto_label}</span>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <div className="flex flex-col">
                            <span className="font-bold text-on-surface">{r.buyer_name}</span>
                            <span className="text-xs text-secondary font-numerical-data">{r.buyer_mobile}</span>
                          </div>
                        </td>

                        <td className="py-3 px-3">
                          <span
                            className={`px-2.5 py-1 rounded-full font-label-sm text-xs font-bold ${
                              r.deal.status === "closed_won"
                                ? "bg-primary-container text-on-primary"
                                : r.deal.status === "booking_pending"
                                ? "bg-secondary-container text-on-secondary-container"
                                : r.deal.status === "negotiation"
                                ? "bg-secondary-fixed text-on-secondary-fixed"
                                : r.deal.status === "closed_lost" || r.deal.status === "cancelled"
                                ? "bg-error-container text-error"
                                : "bg-surface-container-high text-on-surface"
                            }`}
                          >
                            {r.deal.status.toUpperCase()}
                          </span>
                        </td>

                        <td className="py-3 px-3 text-right font-numerical-data font-bold text-on-surface">
                          {r.deal.final_price ? `৳ ${r.deal.final_price.toLocaleString("en-US")}` : "নেগোসিয়েশন চলছে"}
                        </td>

                        <td className="py-3 px-3 text-on-surface-variant font-numerical-data">
                          {r.deal.closing_date || "অনির্ধারিত"}
                        </td>

                        <td className="py-3 px-3 text-right">
                          <Link
                            href={`/admin/deals/${r.deal.id}`}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-primary text-on-primary hover:bg-primary-container font-label-sm font-semibold transition-colors"
                          >
                            <span className="material-symbols-outlined text-[16px]">visibility</span>
                            <span>{t("pages.admin_deals.txt_23")}</span>
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Modal: Initiate New Deal */}
        {isNewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-container/60 backdrop-blur-xs">
            <div className="bg-surface-container-lowest w-full max-w-xl rounded-xl shadow-2xl p-6">
              <div className="flex items-center justify-between pb-4 border-b border-surface-container mb-4">
                <h3 className="font-headline-md text-primary font-bold">{t("pages.admin_deals.txt_4")}</h3>
                <Link href="/admin/deals" className="text-on-surface-variant hover:text-on-surface">
                  <span className="material-symbols-outlined">close</span>
                </Link>
              </div>

              <form action={createDealAction} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_deals.txt_24")}</label>
                  <select
                    name="property_id"
                    required
                    className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                  >
                    {availableProps.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.display_id}: {p.auto_label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_deals.txt_25")}</label>
                  <select
                    name="buyer_id"
                    required
                    className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                  >
                    {availableBuyers.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} ({b.mobile})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_deals.txt_26")}</label>
                    <select
                      name="status"
                      className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                    >
                      <option value="pending">{t("pages.admin_deals.txt_pending")}</option>
                      <option value="negotiation">{t("pages.admin_deals.txt_negotiation")}</option>
                      <option value="booking_pending">{t("pages.admin_deals.txt_booking_pending")}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_deals.txt_30")}</label>
                    <input
                      name="final_price"
                      type="number"
                      placeholder={t("pages.admin_deals.placeholder_31")}
                      className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_deals.txt_32")}</label>
                  <input
                    name="closing_date"
                    type="date"
                    className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_deals.txt_33")}</label>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder={t("pages.admin_deals.placeholder_34")}
                    className="w-full p-3 bg-surface-container-low rounded border border-surface-container text-sm resize-none"
                  ></textarea>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <Link href="/admin/deals" className="px-4 py-2 rounded bg-surface-container text-on-surface font-semibold text-sm">
                    {t("status.cancelled")}</Link>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-semibold text-sm cursor-pointer"
                  >
                    {t("pages.admin_deals.txt_35")}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
