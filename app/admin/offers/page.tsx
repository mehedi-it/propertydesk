import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { count, eq, and, isNull, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { offers, properties, users } from "@/db/schema";
import { recordOfferAction, acceptOfferAction } from "@/lib/actions/offer";
import { createDealAction } from "@/lib/actions/deal";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string; property_id?: string; new?: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const params = await searchParams;
  const page = Math.max(1, Number(params?.page || 1));
  const isNewModalOpen = params?.new === "1";
  const propertyFilter = params?.property_id;
  const db = await getDb();
  const pageSize = 20;
  const offset = (page - 1) * pageSize;

  // KPI stats
  const totalOffers = await db
    .select({ count: count() })
    .from(offers)
    .where(isNull(offers.deleted_at))
    .get();

  const acceptedOffers = await db
    .select({ count: count() })
    .from(offers)
    .where(and(eq(offers.status, "accepted"), isNull(offers.deleted_at)))
    .get();

  const counteredOffers = await db
    .select({ count: count() })
    .from(offers)
    .where(and(eq(offers.status, "countered"), isNull(offers.deleted_at)))
    .get();

  // Load properties list for dropdowns
  const availableProps = await db
    .select({
      id: properties.id,
      display_id: properties.display_id,
      auto_label: properties.auto_label,
      asking_price: properties.asking_price,
    })
    .from(properties)
    .where(isNull(properties.deleted_at))
    .limit(30)
    .all();

  // Load registered buyers for dropdowns
  const registeredBuyers = await db
    .select({ id: users.id, name: users.name, mobile: users.mobile })
    .from(users)
    .where(and(eq(users.role, "buyer"), isNull(users.deleted_at)))
    .limit(30)
    .all();

  // Offers conditions
  const conditions = [isNull(offers.deleted_at)];
  if (propertyFilter) {
    conditions.push(eq(offers.property_id, propertyFilter));
  }

  // Master Offers Query (Strictly Append-Only)
  const rows = await db
    .select({
      offer: offers,
      property_display_id: properties.display_id,
      property_auto_label: properties.auto_label,
      property_asking_price: properties.asking_price,
      buyer_name: users.name,
      buyer_mobile: users.mobile,
    })
    .from(offers)
    .innerJoin(properties, eq(offers.property_id, properties.id))
    .innerJoin(users, eq(offers.buyer_id, users.id))
    .where(and(...conditions))
    .orderBy(desc(offers.created_at))
    .limit(pageSize)
    .offset(offset)
    .all();

  return (
    <DashboardShell role="admin" title="Offers & Negotiations">
      <div className="w-full px-space-lg py-space-lg bg-surface">
        <div className="flex flex-col w-full space-y-space-md">
          {/* Breadcrumbs Bar */}
          <nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
            <Link href="/admin" className="hover:text-primary transition-colors">
              {t("pages.admin_agents.txt_1")}</Link>
            <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
            <span className="text-primary font-bold">{t("pages.admin_offers.txt_1")}</span>
            <span className="ml-2 px-1.5 py-0.5 rounded-DEFAULT bg-tertiary-container text-on-tertiary-container font-numerical-data text-[10px] tracking-wider uppercase font-bold">
              Strict Append-Only
            </span>
          </nav>

          {/* Header Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm">
            <div className="flex flex-col space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-headline-md">gavel</span>
                <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                  {t("pages.admin_offers.txt_offers_ledger")}</h1>
                <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold">
                  Immutable History
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-4xl">
                {t("pages.admin_offers.txt_counter_offer")}</p>
            </div>
            <div className="flex flex-wrap items-center gap-space-xs shrink-0">
              <Link
                href="/admin/offers?new=1"
                className="flex items-center gap-1.5 px-space-md py-2 rounded-DEFAULT bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">add_circle</span>
                <span>{t("pages.admin_offers.txt_add_offer")}</span>
              </Link>
            </div>
          </div>

          {/* Statutory Policy Notice */}
          <div className="flex items-start gap-space-md p-space-md bg-secondary-fixed/20 text-on-secondary-fixed-variant rounded-DEFAULT shadow-sm">
            <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center shrink-0 text-on-secondary-container">
              <span className="material-symbols-outlined text-[24px]">verified_user</span>
            </div>
            <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="font-headline-sm text-headline-sm text-secondary font-bold">
                    {t("pages.admin_offers.txt_strict_append-only_policy")}</span>
                  <span className="px-2 py-0.2 rounded-DEFAULT bg-error text-on-error font-numerical-data text-[10px] uppercase font-bold">
                    Immutable
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface">
                  {t("pages.admin_offers.txt_6")}</p>
              </div>
            </div>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
            <div className="p-space-md bg-surface-container-lowest rounded-DEFAULT shadow-sm flex flex-col justify-between">
              <span className="font-label-md text-on-surface-variant font-bold uppercase tracking-wider">
                {t("pages.admin_offers.txt_7")}</span>
              <div className="my-space-sm flex items-baseline gap-2">
                <span className="font-headline-xl text-primary font-bold font-numerical-data">
                  {totalOffers?.count ?? 0} {t("pages.admin_approvals.txt_9")}</span>
                <span className="font-label-sm text-on-surface-variant font-bold">{t("pages.admin_offers.txt_8")}</span>
              </div>
            </div>

            <div className="p-space-md bg-surface-container-lowest rounded-DEFAULT shadow-sm flex flex-col justify-between">
              <span className="font-label-md text-on-surface-variant font-bold uppercase tracking-wider">
                {t("pages.admin_offers.txt_9")}</span>
              <div className="my-space-sm flex items-baseline gap-2">
                <span className="font-headline-xl text-secondary font-bold font-numerical-data">
                  {counteredOffers?.count ?? 0} {t("pages.admin_approvals.txt_9")}</span>
                <span className="font-label-sm text-secondary font-bold">{t("pages.admin_offers.txt_10")}</span>
              </div>
            </div>

            <div className="p-space-md bg-surface-container-lowest rounded-DEFAULT shadow-sm flex flex-col justify-between">
              <span className="font-label-md text-on-surface-variant font-bold uppercase tracking-wider">
                {t("pages.admin_offers.txt_accepted")}</span>
              <div className="my-space-sm flex items-baseline gap-2">
                <span className="font-headline-xl text-primary font-bold font-numerical-data">
                  {acceptedOffers?.count ?? 0} {t("pages.admin_approvals.txt_9")}</span>
                <span className="font-label-sm text-primary font-bold">{t("pages.admin_offers.txt_12")}</span>
              </div>
            </div>
          </div>

          {/* Master Table */}
          <div className="bg-surface-container-lowest rounded-DEFAULT shadow-sm overflow-hidden flex flex-col">
            <div className="px-space-md py-space-sm bg-surface-container-low flex items-center justify-between">
              <span className="text-primary font-bold text-label-md">
                {t("pages.admin_offers.txt_13")}{rows.length} {t("pages.admin_offers.txt_14")}</span>
              <div className="text-xs text-on-surface-variant font-numerical-data">
                {t("pages.admin_audit.txt_35")}{page} {t("pages.admin_offers.txt_15")}</div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-body-sm text-body-sm">
                <thead className="bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-wider select-none">
                  <tr>
                    <th className="py-2.5 px-space-sm">{t("pages.admin_offers.txt_16")}</th>
                    <th className="py-2.5 px-space-sm">{t("pages.admin_offers.txt_17")}</th>
                    <th className="py-2.5 px-space-sm">{t("pages.admin_offers.txt_18")}</th>
                    <th className="py-2.5 px-space-sm text-right">{t("pages.admin_offers.txt_19")}</th>
                    <th className="py-2.5 px-space-sm text-right">{t("pages.admin_offers.txt_9")}</th>
                    <th className="py-2.5 px-space-sm">{t("pages.admin_offers.txt_20")}</th>
                    <th className="py-2.5 px-space-sm text-center">{t("pages.admin_agents.txt_14")}</th>
                    <th className="py-2.5 px-space-sm text-right">{t("common.actions")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container text-on-surface">
                  {rows.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-on-surface-variant">
                        {t("pages.admin_offers.txt_21")}</td>
                    </tr>
                  ) : (
                    rows.map((r) => (
                      <tr key={r.offer.id} className="hover:bg-surface-container-low transition-colors">
                        <td className="py-space-sm px-space-sm font-numerical-data text-on-surface-variant">
                          {r.offer.offer_date}
                        </td>

                        <td className="py-space-sm px-space-sm">
                          <div className="flex flex-col">
                            <span className="font-bold text-primary font-numerical-data">
                              {r.property_display_id}
                            </span>
                            <span className="text-xs text-on-surface-variant truncate max-w-xs">
                              {r.property_auto_label}
                            </span>
                          </div>
                        </td>

                        <td className="py-space-sm px-space-sm">
                          <div className="flex flex-col">
                            <span className="font-bold text-on-surface">{r.buyer_name}</span>
                            <span className="font-numerical-data text-xs text-secondary">{r.buyer_mobile}</span>
                          </div>
                        </td>

                        <td className="py-space-sm px-space-sm text-right font-numerical-data font-bold text-on-surface">
                          {formatPrice(r.offer.proposed_price, lang)}
                        </td>

                        <td className="py-space-sm px-space-sm text-right font-numerical-data text-primary font-bold">
                          {r.offer.counter_offer ? formatPrice(r.offer.counter_offer, lang) : "—"}
                        </td>

                        <td className="py-space-sm px-space-sm text-xs text-on-surface-variant max-w-xs">
                          {r.offer.notes || "কোনো বিশেষ শর্ত নেই"}
                        </td>

                        <td className="py-space-sm px-space-sm text-center">
                          <span
                            className={`px-2 py-0.5 rounded-full font-label-sm text-[11px] font-bold ${
                              r.offer.status === "accepted"
                                ? "bg-primary-container text-on-primary"
                                : r.offer.status === "countered"
                                ? "bg-secondary-fixed text-on-secondary-fixed"
                                : r.offer.status === "rejected"
                                ? "bg-error-container text-error"
                                : "bg-surface-container text-on-surface"
                            }`}
                          >
                            {r.offer.status.toUpperCase()}
                          </span>
                        </td>

                        <td className="py-space-sm px-space-sm text-right">
                          <div className="flex items-center justify-end gap-1">
                            {r.offer.status !== "accepted" && (
                              <>
                                <form
                                  action={async () => {
                                    "use server";
                                    const fd = new FormData();
                                    fd.set("property_id", r.offer.property_id);
                                    fd.set("buyer_id", r.offer.buyer_id);
                                    fd.set(
                                      "final_price",
                                      String(r.offer.counter_offer || r.offer.proposed_price)
                                    );
                                    await acceptOfferAction(fd);
                                    // Also create Deal directly
                                    const dealFd = new FormData();
                                    dealFd.set("property_id", r.offer.property_id);
                                    dealFd.set("buyer_id", r.offer.buyer_id);
                                    dealFd.set(
                                      "final_price",
                                      String(r.offer.counter_offer || r.offer.proposed_price)
                                    );
                                    dealFd.set("status", "booking_pending");
                                    await createDealAction(dealFd);
                                  }}
                                >
                                  <button
                                    type="submit"
                                    className="px-2 py-1 rounded bg-secondary text-on-secondary hover:bg-secondary-fixed font-label-sm text-xs font-bold transition-colors cursor-pointer"
                                  >
                                    {t("pages.admin_offers.txt_22")}</button>
                                </form>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Modal to add offer / counter-offer */}
        {isNewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-container/60 backdrop-blur-xs">
            <div className="bg-surface-container-lowest w-full max-w-xl rounded-xl shadow-2xl p-6">
              <div className="flex items-center justify-between pb-4 border-b border-surface-container mb-4">
                <h3 className="font-headline-md text-primary font-bold">{t("pages.admin_offers.txt_append-only")}</h3>
                <Link href="/admin/offers" className="text-on-surface-variant hover:text-on-surface">
                  <span className="material-symbols-outlined">close</span>
                </Link>
              </div>

              <form action={recordOfferAction} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_deals.txt_24")}</label>
                  <select
                    name="property_id"
                    required
                    className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                  >
                    {availableProps.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.display_id}: {p.auto_label} {t("pages.admin_offers.txt_24")}{formatPrice(p.asking_price, lang)})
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
                    {registeredBuyers.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} ({b.mobile})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_offers.txt_25")}</label>
                    <input
                      name="proposed_price"
                      type="number"
                      required
                      placeholder={t("pages.admin_deals.placeholder_31")}
                      className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_offers.txt_26")}</label>
                    <input
                      name="counter_offer"
                      type="number"
                      placeholder={t("pages.admin_offers.placeholder_27")}
                      className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_offers.txt_28")}</label>
                  <input
                    name="offer_date"
                    type="date"
                    defaultValue={new Date().toISOString().split("T")[0]}
                    required
                    className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_offers.txt_29")}</label>
                  <textarea
                    name="notes"
                    rows={3}
                    placeholder={t("pages.admin_offers.placeholder_30")}
                    className="w-full p-3 bg-surface-container-low rounded border border-surface-container text-sm resize-none"
                  ></textarea>
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <Link
                    href="/admin/offers"
                    className="px-4 py-2 rounded bg-surface-container text-on-surface font-semibold text-sm"
                  >
                    {t("status.cancelled")}</Link>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-primary text-on-primary hover:bg-primary-container font-semibold text-sm cursor-pointer"
                  >
                    {t("pages.admin_offers.txt_31")}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
