import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { eq, or, and, isNull, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { properties, categories } from "@/db/schema";
import { toOwner } from "@/lib/serializers/property";
import { formatSize, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const rows = await db
    .select({
      property: properties,
      category_name: categories.name_bn,
    })
    .from(properties)
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .where(
      and(
        or(
          eq(properties.submitted_by_user_id, session.user.id),
          eq(properties.listing_agent_id, session.user.id),
          eq(properties.owner_user_id, session.user.id)
        ),
        isNull(properties.deleted_at)
      )
    )
    .orderBy(desc(properties.created_at))
    .all();

  const agentProperties = rows.map((r) => toOwner(r.property, r.category_name || r.property.category));

  return (
    <DashboardShell role="agent" title="Agent My Listings">
      <div className="w-full bg-background px-gutter min-h-screen">
        <div className="flex flex-col w-full pb-space-xl">
          {/* Top Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-space-sm py-space-sm mb-space-sm text-on-surface-variant font-label-sm">
            <div className="flex items-center gap-space-xs">
              <Link href="/agent" className="text-outline hover:text-primary">{t("pages.admin_agents.txt_1")}</Link>
              <span className="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
              <span className="text-on-surface font-semibold">{t("dashboard_extra.extra_133")}</span>
            </div>
          </div>

          {/* Ledger Header */}
          <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm mb-space-lg">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
              <div className="space-y-1">
                <div className="flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
                    <span className="material-symbols-outlined text-[22px]">inventory_2</span>
                  </div>
                  <div>
                    <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">{t("pages.agent_listings.txt_my_listings_ledger")}</h1>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      {t("pages.agent_listings.txt_2")}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-space-sm">
                <Link
                  href="/agent/submit"
                  className="inline-flex items-center gap-space-xs bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container font-label-md text-label-md px-space-md py-2 rounded-lg transition-colors shadow-sm font-bold"
                >
                  <span className="material-symbols-outlined text-[18px]">add_circle</span>
                  <span>{t("pages.agent_listings.txt_3")}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Master Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="bg-primary text-on-primary">
                    <th className="py-3 px-space-md font-label-sm text-label-sm uppercase tracking-wider">{t("pages.admin_properties.txt_12")}</th>
                    <th className="py-3 px-space-md font-label-sm text-label-sm uppercase tracking-wider">{t("pages.agent_listings.txt_4")}</th>
                    <th className="py-3 px-space-md font-label-sm text-label-sm uppercase tracking-wider">{t("pages.admin_matching_review.txt_11")}</th>
                    <th className="py-3 px-space-md font-label-sm text-label-sm uppercase tracking-wider">{t("pages.admin_properties.txt_16")}</th>
                    <th className="py-3 px-space-md font-label-sm text-label-sm uppercase tracking-wider text-center">{t("pages.admin_agents.txt_14")}</th>
                    <th className="py-3 px-space-md font-label-sm text-label-sm uppercase tracking-wider text-right">{t("pages.admin_requirements_buyer.txt_10")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface text-body-sm text-on-surface">
                  {agentProperties.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-on-surface-variant">
                        {t("pages.agent_listings.txt_5")}</td>
                    </tr>
                  ) : (
                    agentProperties.map((prop) => (
                      <tr key={prop.id} className="hover:bg-surface-container-low transition-colors">
                        <td className="py-3.5 px-space-md whitespace-nowrap">
                          <div className="flex items-center gap-space-xs">
                            <span className="w-1.5 h-6 rounded-full bg-primary"></span>
                            <div>
                              <div className="font-numerical-data font-bold text-primary">{prop.display_id}</div>
                              <div className="font-label-sm text-outline">{prop.category}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-space-md">
                          <div className="font-label-md font-semibold text-on-surface">{prop.area}</div>
                          <div className="font-body-sm text-outline-variant">{prop.upazila}, {prop.district}</div>
                        </td>
                        <td className="py-3.5 px-space-md whitespace-nowrap font-numerical-data font-bold">
                          {formatSize(prop.size_value, prop.size_unit, lang)}
                        </td>
                        <td className="py-3.5 px-space-md whitespace-nowrap font-numerical-data font-bold text-primary">
                          {formatPrice(prop.asking_price, lang)}
                        </td>
                        <td className="py-3.5 px-space-md text-center whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-label-sm font-semibold ${
                              prop.status === "active"
                                ? "bg-[#E8F8F0] text-[#1E8E5A]"
                                : prop.status === "correction_requested"
                                ? "bg-error-container text-on-error-container"
                                : "bg-surface-container text-on-surface-variant"
                            }`}
                          >
                            ● {prop.status === "active" ? "সক্রিয় (Active)" : prop.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-space-md text-right whitespace-nowrap">
                          <Link
                            href={`/agent/listings/${prop.id}`}
                            className="px-2.5 py-1 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-label-sm text-label-sm transition-colors"
                          >
                            {t("pages.admin.txt_94")}</Link>
                        </td>
                      </tr>
                    ))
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
