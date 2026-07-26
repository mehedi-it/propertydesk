import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { isNotNull, desc, eq } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { properties, categories } from "@/db/schema";
import { adminRestorePropertyAction } from "@/lib/actions/property";
import { formatSize, formatPrice, formatDateTime } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const db = await getDb();

  const deletedProps = await db
    .select({
      property: properties,
      category_name: categories.name_bn,
    })
    .from(properties)
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .where(isNotNull(properties.deleted_at))
    .orderBy(desc(properties.deleted_at))
    .all();

  return (
    <DashboardShell role="admin" title="Trash & Restore">
      <div className="w-full bg-surface min-h-screen px-space-lg py-space-md">
        <div className="flex flex-col w-full pb-16">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs mb-1">
                <span className="px-2 py-0.5 rounded-full font-label-sm text-label-sm uppercase bg-error-container text-on-error-container font-bold tracking-wide flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">auto_delete</span>
                  Soft-Delete Protocol
                </span>
                <span className="text-outline text-label-sm font-label-sm">|</span>
                <span className="font-numerical-data text-label-sm text-on-surface-variant">Retention: 30 CALENDAR DAYS</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {t("pages.admin_trash.txt_-_trash_amp_soft-delete_ledger")}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                {t("pages.admin_trash.txt_2")}</p>
            </div>
            <div className="flex items-center gap-space-sm shrink-0">
              <Link
                href="/admin/properties"
                className="flex items-center gap-space-xs px-3.5 py-2 rounded-lg bg-surface-container-low text-primary font-label-md text-label-md hover:bg-surface-container transition-colors shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                <span>{t("pages.admin_trash.txt_3")}</span>
              </Link>
            </div>
          </div>

          {/* Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-space-lg">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary text-on-primary">
                    <th className="py-3 px-4 font-label-md uppercase tracking-wider">{t("pages.admin_trash.txt_4")}</th>
                    <th className="py-3 px-4 font-label-md uppercase tracking-wider">{t("pages.admin_trash.txt_5")}</th>
                    <th className="py-3 px-4 font-label-md uppercase tracking-wider">{t("pages.admin_trash.txt_6")}</th>
                    <th className="py-3 px-4 font-label-md uppercase tracking-wider text-right">{t("pages.admin_requirements_buyer.txt_10")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  {deletedProps.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-on-surface-variant font-body-md">
                        {t("pages.admin_trash.txt_7")}</td>
                    </tr>
                  ) : (
                    deletedProps.map((r) => {
                      const prop = r.property;
                      const restoreAction = adminRestorePropertyAction.bind(null, prop.id);
                      return (
                        <tr key={prop.id} className="hover:bg-surface-container-low/60 transition-colors">
                          <td className="py-3.5 px-4 align-top">
                            <div className="flex items-start gap-2">
                              <span className="w-1.5 h-10 rounded-full bg-error shrink-0 mt-0.5"></span>
                              <div>
                                <div className="font-numerical-data text-label-lg font-bold text-primary">
                                  {prop.display_id}
                                </div>
                                <span className="inline-block mt-0.5 px-2 py-0.2 rounded-full font-label-sm text-label-sm bg-surface-container-high text-primary font-bold">
                                  {r.category_name || prop.category}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            <div className="font-label-md font-bold text-on-surface">{prop.auto_label}</div>
                            <div className="text-on-surface-variant text-xs mt-0.5">
                              {prop.area}, {prop.upazila} | {formatSize(prop.size_value, prop.size_unit, lang)}
                            </div>
                            <div className="font-numerical-data text-xs text-primary font-bold mt-1">
                              {formatPrice(prop.asking_price, lang)}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 align-top font-numerical-data text-sm text-on-surface-variant">
                            {prop.deleted_at ? formatDateTime(prop.deleted_at, lang) : "—"}
                          </td>
                          <td className="py-3.5 px-4 align-top text-right">
                            <form
                              action={async () => {
                                "use server";
                                await adminRestorePropertyAction(prop.id);
                              }}
                            >
                              <button
                                type="submit"
                                className="px-3 py-1.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-sm shadow-sm transition-all inline-flex items-center gap-1 font-bold"
                              >
                                <span className="material-symbols-outlined text-[16px]">settings_backup_restore</span>
                                <span>{t("pages.admin_trash.txt_restore")}</span>
                              </button>
                            </form>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
