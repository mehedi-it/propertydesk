import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { deals, dealStatusHistory, properties, users } from "@/db/schema";
import { updateDealStatusAction, reactivatePropertyAction } from "@/lib/actions/deal";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const { id } = await params;
  const db = await getDb();

  const dealRow = await db
    .select({
      deal: deals,
      property: properties,
      buyer_name: users.name,
      buyer_mobile: users.mobile,
      buyer_email: users.email,
    })
    .from(deals)
    .innerJoin(properties, eq(deals.property_id, properties.id))
    .innerJoin(users, eq(deals.buyer_id, users.id))
    .where(eq(deals.id, id))
    .get();

  if (!dealRow) {
    notFound();
  }

  const { deal, property } = dealRow;

  // Load Owner / Seller details
  const seller = await db
    .select({ name: users.name, mobile: users.mobile, email: users.email })
    .from(users)
    .where(eq(users.id, property.owner_user_id))
    .get();

  // Load Status History
  const history = await db
    .select({
      history: dealStatusHistory,
      changed_by_name: users.name,
    })
    .from(dealStatusHistory)
    .leftJoin(users, eq(dealStatusHistory.changed_by_user_id, users.id))
    .where(eq(dealStatusHistory.deal_id, deal.id))
    .orderBy(desc(dealStatusHistory.created_at))
    .all();

  return (
    <DashboardShell role="admin" title="Deal Detail Dossier">
      <div className="w-full px-space-lg py-space-lg bg-surface">
        <div className="flex flex-col w-full space-y-space-md">
          {/* Top Navigation & Breadcrumbs Bar */}
          <div className="flex flex-wrap items-center justify-between gap-space-sm bg-surface-container-lowest px-space-md py-space-sm rounded-DEFAULT shadow-sm">
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
              <Link href="/admin" className="hover:text-primary transition-colors">
                {t("pages.admin_agents.txt_1")}</Link>
              <span className="text-outline-variant">/</span>
              <Link href="/admin/deals" className="hover:text-primary transition-colors">
                {t("pages.admin_deals__id_.txt_1")}</Link>
              <span className="text-outline-variant">/</span>
              <span className="font-bold text-primary font-numerical-data">{property.display_id}</span>
            </div>
            <div className="flex items-center gap-space-xs font-numerical-data text-label-sm text-on-surface-variant bg-surface-container px-space-sm py-1 rounded-DEFAULT">
              <span className="material-symbols-outlined text-secondary text-[14px]">verified_user</span>
              <span>STRICT IMMUTABLE AUDIT TRAIL</span>
            </div>
          </div>

          {/* Header Dossier Title & Status Banner */}
          <div className="bg-surface-container-lowest p-space-lg rounded-DEFAULT shadow-sm flex flex-col xl:flex-row xl:items-center justify-between gap-space-md">
            <div className="space-y-space-xs">
              <div className="flex flex-wrap items-center gap-space-xs">
                <span className="px-2 py-0.5 rounded-DEFAULT bg-primary text-on-primary font-numerical-data text-label-sm uppercase font-bold tracking-wider">
                  {property.display_id}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                  {deal.status.toUpperCase()}
                </span>
                <span className="font-numerical-data text-label-sm text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded-DEFAULT">
                  {property.area}{t("pages.admin_deals__id_.txt_2")}</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {t("pages.admin_deals__id_.txt_deal_protocol")}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {t("pages.admin_deals__id_.txt_4")}<strong className="text-on-surface">{property.display_id}</strong> ({property.auto_label})
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-space-xs shrink-0">
              {property.status === "sold" && (
                <form
                  action={async () => {
                    "use server";
                    await reactivatePropertyAction(property.id);
                  }}
                >
                  <button
                    type="submit"
                    className="flex items-center gap-1.5 px-space-md py-2 rounded-DEFAULT bg-error-container hover:bg-error hover:text-on-error text-on-error-container font-label-md text-label-md transition-colors shadow-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">replay</span>
                    <span>{t("pages.admin_deals__id_.txt_reactivate")}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Critical Compliance Warning Banner */}
          <div className="bg-primary text-on-primary p-space-md rounded-DEFAULT shadow-md flex items-start gap-space-sm">
            <div className="p-2 rounded-DEFAULT bg-secondary-container text-on-secondary-container shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[20px]">gavel</span>
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <span className="font-headline-sm text-headline-sm text-secondary-fixed">
                  {t("pages.admin_deals__id_.txt_6")}</span>
                <span className="px-1.5 py-0.2 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-bold uppercase rounded-DEFAULT text-[10px]">
                  Strict Audit
                </span>
              </div>
              <p className="font-body-md text-body-md text-surface-container-high leading-relaxed">
                {t("pages.admin_deals__id_.txt_7")}<strong>'Closed Won'</strong> {t("pages.admin_deals__id_.txt_8")}<strong>'Sold'</strong> {t("pages.admin_deals__id_.txt_9")}</p>
            </div>
          </div>

          {/* Top KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {/* Final Agreed Price (Private Lock) */}
            <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm relative overflow-hidden flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  {t("pages.admin_deals__id_.txt_agreed_final_price")}</span>
                <div className="flex items-center gap-1 bg-surface-container px-2 py-0.5 rounded-DEFAULT text-primary">
                  <span className="material-symbols-outlined text-[14px]">lock</span>
                  <span className="font-label-sm text-label-sm font-bold">{t("pages.admin_deals__id_.txt_11")}</span>
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-xl text-headline-xl text-primary font-numerical-data">
                    {deal.final_price ? formatPrice(deal.final_price, lang) : (lang === "en" ? "Not Set" : "অনির্ধারিত")}
                  </span>
                </div>
                <div className="text-on-surface-variant font-body-sm text-body-sm">
                  {t("pages.admin_deals__id_.txt_12")}{formatPrice(property.asking_price, lang)}
                </div>
              </div>
            </div>

            {/* Percentage Note (Admin-Only Text) */}
            <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  {t("pages.admin_deals__id_.txt_percentage_note")}</span>
                <span className="material-symbols-outlined text-secondary-container text-[20px]">percent</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-xl text-headline-xl text-primary font-numerical-data">
                    {property.percentage_note || "উল্লেখ নেই"}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("pages.admin_deals__id_.txt_14")}</p>
              </div>
            </div>

            {/* Closing Target */}
            <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                  {t("pages.admin_deals__id_.txt_target_closing")}</span>
                <span className="material-symbols-outlined text-outline text-[20px]">calendar_month</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-headline-xl text-headline-xl text-primary font-numerical-data">
                    {deal.closing_date || "তারিখ অনির্ধারিত"}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("pages.admin_deals__id_.txt_16")}<strong>{deal.status}</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Main Grid: Details Left, Status Transition Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md">
            {/* Left 7 cols: Party info & History Timeline */}
            <div className="lg:col-span-7 space-y-space-md">
              <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm space-y-4">
                <h2 className="font-headline-sm text-primary font-bold">{t("pages.admin_deals__id_.txt_17")}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 bg-surface-container-low rounded">
                    <span className="text-xs text-on-surface-variant block font-bold uppercase">{t("pages.admin_deals__id_.txt_18")}</span>
                    <span className="font-bold text-on-surface text-sm block mt-1">
                      {seller?.name || "নিবন্ধিত মালিক"}
                    </span>
                    <span className="text-xs text-secondary font-mono block">{seller?.mobile}</span>
                  </div>

                  <div className="p-3 bg-surface-container-low rounded">
                    <span className="text-xs text-on-surface-variant block font-bold uppercase">{t("pages.admin_deals__id_.txt_19")}</span>
                    <span className="font-bold text-on-surface text-sm block mt-1">{dealRow.buyer_name}</span>
                    <span className="text-xs text-secondary font-mono block">{dealRow.buyer_mobile}</span>
                  </div>
                </div>

                {deal.notes && (
                  <div className="p-3 bg-surface-container rounded text-sm text-on-surface">
                    <span className="text-xs font-bold text-primary block uppercase mb-1">{t("pages.admin_deals__id_.txt_20")}</span>
                    {deal.notes}
                  </div>
                )}
              </div>

              {/* Deal Status History Stepper */}
              <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm space-y-3">
                <h2 className="font-headline-sm text-primary font-bold">{t("pages.admin_deals__id_.txt_immutable_timeline")}</h2>
                {history.length === 0 ? (
                  <p className="text-xs text-on-surface-variant">{t("pages.admin_deals__id_.txt_22")}</p>
                ) : (
                  <div className="space-y-2">
                    {history.map((h) => (
                      <div
                        key={h.history.id}
                        className="p-3 bg-surface-container-low rounded flex items-start justify-between text-xs"
                      >
                        <div>
                          <span className="font-bold text-primary">{h.history.new_status.toUpperCase()}</span>
                          <span className="text-outline mx-2">/</span>
                          <span className="text-on-surface-variant">{h.history.notes || "স্ট্যাটাস পরিবর্তন"}</span>
                          <span className="text-[10px] text-outline block mt-0.5">
                            {t("pages.admin_deals__id_.txt_23")}{h.changed_by_name || "সিস্টেম অ্যাডমিন"}
                          </span>
                        </div>
                        <span className="font-mono text-outline">
                          {new Date(h.history.created_at).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right 5 cols: Status Transition Form */}
            <div className="lg:col-span-5 space-y-space-md">
              <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm">
                <h2 className="font-headline-sm text-primary font-bold mb-4">
                  {t("pages.admin_deals__id_.txt_24")}</h2>

                <form action={updateDealStatusAction} className="space-y-4">
                  <input type="hidden" name="deal_id" value={deal.id} />

                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      {t("pages.admin_deals__id_.txt_25")}</label>
                    <select
                      name="status"
                      defaultValue={deal.status}
                      className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm"
                    >
                      <option value="pending">{t("pages.admin_deals.txt_pending")}</option>
                      <option value="negotiation">{t("pages.admin_deals.txt_negotiation")}</option>
                      <option value="booking_pending">{t("pages.admin_deals.txt_booking_pending")}</option>
                      <option value="closed_won">{t("pages.admin_deals__id_.txt_closed_won")}</option>
                      <option value="closed_lost">{t("pages.admin_deals__id_.txt_closed_lost")}</option>
                      <option value="cancelled">{t("pages.admin_deals__id_.txt_cancelled")}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      {t("pages.admin_deals__id_.txt_29")}</label>
                    <input
                      name="final_price"
                      type="number"
                      defaultValue={deal.final_price || ""}
                      placeholder={t("pages.admin_deals__id_.placeholder_30")}
                      className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm font-bold font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      {t("pages.admin_deals__id_.txt_31")}</label>
                    <input
                      name="closing_date"
                      type="date"
                      defaultValue={deal.closing_date || ""}
                      className="w-full h-10 px-3 bg-surface-container-low rounded border border-surface-container text-sm font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-primary mb-1">
                      {t("pages.admin_deals__id_.txt_32")}</label>
                    <textarea
                      name="notes"
                      rows={3}
                      defaultValue={deal.notes || ""}
                      placeholder={t("pages.admin_deals__id_.placeholder_33")}
                      className="w-full p-3 bg-surface-container-low rounded border border-surface-container text-sm resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container font-bold text-sm transition-colors cursor-pointer"
                  >
                    {t("pages.admin_deals__id_.txt_34")}</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
