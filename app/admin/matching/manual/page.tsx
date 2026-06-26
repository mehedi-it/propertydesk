import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { and, eq, isNull, inArray, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { buyerRequirements, developerRequirements, properties } from "@/db/schema";
import { adminManualMatchAction } from "@/lib/actions/matching";
import { formatSize, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole(["admin"]);
  const db = await getDb();

  const bReqs = await db
    .select()
    .from(buyerRequirements)
    .where(isNull(buyerRequirements.deleted_at))
    .orderBy(desc(buyerRequirements.created_at))
    .limit(30)
    .all();

  const dReqs = await db
    .select()
    .from(developerRequirements)
    .where(isNull(developerRequirements.deleted_at))
    .orderBy(desc(developerRequirements.created_at))
    .limit(30)
    .all();

  const activeProps = await db
    .select()
    .from(properties)
    .where(
      and(
        inArray(properties.status, ["active", "approved"]),
        isNull(properties.deleted_at)
      )
    )
    .orderBy(desc(properties.created_at))
    .limit(40)
    .all();

  return (
    <DashboardShell role="admin" title="Manual Match">
      <div className="flex-1 w-full px-space-lg bg-surface">
        <div className="flex flex-col w-full">
          <div className="py-space-md mb-space-lg">
            <div className="flex flex-wrap items-center gap-2 text-on-surface-variant font-label-sm text-label-sm mb-2">
              <Link href="/admin/matching" className="hover:text-primary cursor-pointer transition-colors">
                {t("nav.matching")}</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-secondary font-bold">{t("pages.admin_matching_manual.txt_1")}</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
              <div>
                <h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                  {t("pages.admin_matching_manual.txt_manual_match_creation")}</h1>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  {t("pages.admin_matching_manual.txt_3")}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center gap-2 shadow-sm font-semibold">
                  <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                  <span>{t("pages.admin_matching_manual.txt_4")}</span>
                </div>
              </div>
            </div>
          </div>

          <form action={adminManualMatchAction} className="flex flex-col gap-space-lg pb-space-xl">
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg">
              <div className="xl:col-span-8 flex flex-col gap-space-lg">
                {/* STEP 1: Select Requirement */}
                <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative overflow-hidden flex flex-col gap-space-md">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded bg-primary text-on-primary font-numerical-data text-label-sm flex items-center justify-center font-bold">
                      01
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      {t("pages.admin_matching_manual.txt_select_requirement")}</h2>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-label-md text-on-surface font-semibold">
                      {t("pages.admin_matching_manual.txt_6")}</label>
                    <select
                      name="requirement_id"
                      required
                      className="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest shadow-sm"
                    >
                      <option value="">{t("dashboard_extra.extra_189")}</option>
                      <optgroup label={t("pages.admin_matching_manual.label_buyer_requirements")}>
                        {bReqs.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.display_id}: {r.category} {t("pages.admin_matching_manual.txt_9")}{r.budget_max.toLocaleString()} ({r.size_max} {r.size_unit})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label={t("pages.admin_matching_manual.label_developer_requirements")}>
                        {dReqs.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.display_id}: {r.company_name} {t("pages.admin_matching_manual.txt_11")}{r.size_max} {r.size_unit} {t("pages.admin_matching_manual.txt_12")}{r.ratio || "৫০:৫০"})
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </section>

                {/* STEP 2: Select Property */}
                <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative overflow-hidden flex flex-col gap-space-md">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded bg-primary text-on-primary font-numerical-data text-label-sm flex items-center justify-center font-bold">
                      02
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      {t("pages.admin_matching_manual.txt_select_target_property")}</h2>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-label-md text-on-surface font-semibold">
                      {t("pages.admin_matching_manual.txt_14")}</label>
                    <select
                      name="property_id"
                      required
                      className="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest shadow-sm"
                    >
                      <option value="">{t("pages.admin_matching_manual.txt_--_--")}</option>
                      {activeProps.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.display_id}: {p.category} — {p.area}, {p.upazila} {t("pages.admin_matching_manual.txt_15")}{formatPrice(p.asking_price, lang)} | {formatSize(p.size_value, p.size_unit, lang)})
                        </option>
                      ))}
                    </select>
                  </div>
                </section>

                {/* STEP 3: Administrative Notes */}
                <section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded bg-primary text-on-primary font-numerical-data text-label-sm flex items-center justify-center font-bold">
                      03
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                      {t("pages.admin_matching_manual.txt_16")}</h2>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <textarea
                      name="note"
                      defaultValue={t("dashboard_extra.extra_190")}
                      rows={3}
                      className="w-full p-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest shadow-sm"
                      placeholder={t("pages.admin_matching_manual.placeholder_17")}
                    ></textarea>
                  </div>
                </section>
              </div>

              {/* Sidebar Info */}
              <div className="xl:col-span-4 flex flex-col gap-space-lg">
                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold mb-space-sm flex items-center gap-2">
                    <span className="material-symbols-outlined text-secondary text-[20px]">policy</span>
                    <span>{t("pages.admin_matching_manual.txt_18")}</span>
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed mb-space-md">
                    {t("pages.admin_matching_manual.txt_19")}</p>
                  <div className="space-y-2 font-label-sm text-label-sm text-on-surface">
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary text-[16px] shrink-0 mt-0.5">check</span>
                      <span>{t("pages.admin_matching_manual.txt_20")}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-primary text-[16px] shrink-0 mt-0.5">check</span>
                      <span>{t("pages.admin_matching_manual.txt_21")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-space-md bg-surface-container-lowest rounded-xl shadow-md flex items-center justify-between gap-space-md">
              <Link
                href="/admin/matching"
                className="px-space-md h-10 rounded bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md font-semibold flex items-center justify-center"
              >
                {t("pages.admin_matching_manual.txt_cancel")}</Link>
              <button
                type="submit"
                className="px-space-lg h-10 rounded bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md font-bold flex items-center gap-2 shadow"
              >
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  handshake
                </span>
                <span>{t("pages.admin_matching_manual.txt_create_match")}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardShell>
  );
}
