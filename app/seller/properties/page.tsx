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
          eq(properties.owner_user_id, session.user.id),
          eq(properties.submitted_by_user_id, session.user.id)
        ),
        isNull(properties.deleted_at)
      )
    )
    .orderBy(desc(properties.created_at))
    .all();

  const ownerProperties = rows.map((r) => toOwner(r.property, r.category_name || r.property.category));

  const totalCount = ownerProperties.length;
  const activeCount = ownerProperties.filter((p) => p.status === "active").length;
  const pendingCount = ownerProperties.filter((p) => p.status === "pending" || p.status === "pending_review").length;
  const correctionCount = ownerProperties.filter((p) => p.status === "correction_requested").length;

  return (
    <DashboardShell role="seller" title="Seller My Properties">
      <div className="w-full px-space-lg bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <div className="flex flex-col gap-space-lg pb-space-xl">
            {/* Top Ledger Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-space-xs">
                  <span className="text-label-sm font-label-sm uppercase tracking-wider text-secondary font-bold bg-secondary-container/20 px-2 py-0.5 rounded">
                    {t("pages.seller_properties.txt_1")}</span>
                  <span className="text-outline-variant font-label-sm text-label-sm">•</span>
                  <span className="text-on-surface-variant font-label-sm text-label-sm">{t("pages.seller_properties.txt_2")}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <h1 className="text-headline-lg font-headline-lg text-primary tracking-tight">{t("pages.seller_properties.txt_3")}</h1>
                  <span className="text-body-md font-body-md text-outline">/ My Properties Ledger</span>
                </div>
                <p className="text-body-md font-body-md text-on-surface-variant max-w-3xl">
                  {t("pages.seller_properties.txt_4")}</p>
              </div>
              <div className="flex items-center gap-space-sm flex-wrap">
                <Link
                  href="/seller/post/land"
                  className="flex items-center gap-2 px-space-lg py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-all shadow-md text-label-lg font-label-lg"
                >
                  <span className="material-symbols-outlined text-[20px]">add_business</span>
                  <span>{t("pages.seller_properties.txt_5")}</span>
                </Link>
              </div>
            </div>

            {/* KPI Metric Summary Mosaic */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
              {/* Total Listings */}
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between text-outline">
                  <span className="text-label-sm font-label-sm tracking-wide">{t("pages.seller_properties.txt_6")}</span>
                  <span className="material-symbols-outlined text-[20px] text-primary">inventory_2</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-headline-xl font-headline-xl text-primary font-bold font-numerical-data">{totalCount}</span>
                  <span className="text-label-sm font-label-sm text-on-surface-variant">{t("pages.seller_properties.txt_7")}</span>
                </div>
              </div>
              {/* Active & Verified */}
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between text-outline">
                  <span className="text-label-sm font-label-sm tracking-wide">{t("pages.admin_users.txt_5")}</span>
                  <span className="material-symbols-outlined text-[20px] text-secondary">verified</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-headline-xl font-headline-xl text-secondary font-bold font-numerical-data">{activeCount}</span>
                  <span className="text-label-sm font-label-sm text-secondary font-semibold">{t("pages.seller_properties.txt_8")}</span>
                </div>
              </div>
              {/* Pending Verification */}
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between text-outline">
                  <span className="text-label-sm font-label-sm tracking-wide">{t("pages.seller_properties.txt_9")}</span>
                  <span className="material-symbols-outlined text-[20px] text-tertiary-container">pending_actions</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-headline-xl font-headline-xl text-tertiary-container font-bold font-numerical-data">{pendingCount}</span>
                  <span className="text-label-sm font-label-sm text-on-surface-variant">{t("pages.seller_properties.txt_10")}</span>
                </div>
              </div>
              {/* Attention Required */}
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between text-outline">
                  <span className="text-label-sm font-label-sm tracking-wide">{t("pages.seller_properties.txt_11")}</span>
                  <span className="material-symbols-outlined text-[20px] text-error">assignment_late</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-headline-xl font-headline-xl text-error font-bold font-numerical-data">{correctionCount}</span>
                  <span className="text-label-sm font-label-sm text-error font-semibold">{t("pages.seller_properties.txt_12")}</span>
                </div>
              </div>
            </div>

            {/* Master Real Estate Ledger Table */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[1100px]">
                  <thead>
                    <tr className="bg-primary text-on-primary font-label-md text-label-md">
                      <th className="py-3 px-space-md tracking-wider">{t("pages.seller_properties.txt_13")}</th>
                      <th className="py-3 px-space-md tracking-wider">{t("pages.seller_properties.txt_14")}</th>
                      <th className="py-3 px-space-md tracking-wider">{t("pages.seller_properties.txt_15")}</th>
                      <th className="py-3 px-space-md tracking-wider">{t("pages.seller_properties.txt_16")}</th>
                      <th className="py-3 px-space-md tracking-wider">{t("pages.admin_properties.txt_16")}</th>
                      <th className="py-3 px-space-md tracking-wider">{t("pages.seller_properties.txt_17")}</th>
                      <th className="py-3 px-space-md tracking-wider">{t("pages.seller_properties.txt_18")}</th>
                      <th className="py-3 px-space-md tracking-wider text-right">{t("pages.admin_deals.txt_21")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface text-body-md font-body-md text-on-surface">
                    {ownerProperties.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-12 text-center text-on-surface-variant">
                          {t("pages.seller_properties.txt_19")}</td>
                      </tr>
                    ) : (
                      ownerProperties.map((prop) => (
                        <tr key={prop.id} className="hover:bg-surface-container-low transition-colors bg-surface-container-lowest group">
                          <td className="py-3.5 px-space-md">
                            <div className="flex items-center gap-2">
                              <span
                                className={`w-1.5 h-8 rounded-full ${
                                  prop.status === "active"
                                    ? "bg-secondary"
                                    : prop.status === "correction_requested"
                                    ? "bg-error"
                                    : "bg-secondary-container"
                                }`}
                              ></span>
                              <div className="flex flex-col">
                                <span className="font-numerical-data text-numerical-data text-primary font-bold">
                                  {prop.display_id}
                                </span>
                                <span className="text-label-sm font-label-sm text-outline truncate max-w-[200px]">
                                  {prop.title}
                                </span>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-space-md">
                            <span className="px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container text-on-surface">
                              {prop.purpose === "development" ? "যৌথ উন্নয়ন (JV)" : "বিক্রয় (Sale)"}
                            </span>
                          </td>
                          <td className="py-3.5 px-space-md">
                            <div className="flex flex-col">
                              <span className="font-label-lg text-label-lg text-on-surface">{prop.area}</span>
                              <span className="text-body-sm font-body-sm text-outline">{prop.upazila}, {prop.district}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-space-md">
                            <div className="flex flex-col">
                              <span className="font-numerical-data text-numerical-data text-on-surface font-bold">
                                {formatSize(prop.size_value, prop.size_unit, lang)}
                              </span>
                              <span className="text-label-sm font-label-sm text-outline font-numerical-data">
                                {formatSize(prop.size_sqft, "sqft", lang)}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-space-md">
                            <div className="flex flex-col">
                              <span className="font-numerical-data text-numerical-data text-primary font-bold">
                                {formatPrice(prop.asking_price, lang)}
                              </span>
                            </div>
                          </td>
                          <td className="py-3.5 px-space-md">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-label-sm font-label-sm font-semibold ${
                                prop.status === "active"
                                  ? "bg-secondary-fixed text-on-secondary-fixed"
                                  : prop.status === "correction_requested"
                                  ? "bg-error-container text-on-error-container"
                                  : "bg-surface-container-high text-on-surface-variant"
                              }`}
                            >
                              {prop.status === "active"
                                ? "সক্রিয় (Active)"
                                : prop.status === "correction_requested"
                                ? "সংশোধন নির্দেশিত"
                                : prop.status === "rejected"
                                ? "বাতিল (Rejected)"
                                : "অপেক্ষমান (Pending)"}
                            </span>
                          </td>
                          <td className="py-3.5 px-space-md">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-label-sm font-label-sm bg-surface-container text-outline font-medium">
                              {prop.verification_status === "verified" ? "যাচাইকৃত" : "যাচাইাধীন"}
                            </span>
                          </td>
                          <td className="py-3.5 px-space-md text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {prop.status === "correction_requested" && (
                                <Link
                                  href={`/seller/properties/${prop.id}/correction`}
                                  className="px-2.5 py-1 bg-secondary text-on-secondary rounded text-label-sm font-label-sm hover:opacity-90 transition-opacity flex items-center gap-1 shadow-sm"
                                >
                                  <span className="material-symbols-outlined text-[15px]">edit_note</span>
                                  <span>{t("pages.seller_properties.txt_20")}</span>
                                </Link>
                              )}
                              <Link
                                href={`/seller/properties/${prop.id}`}
                                className="px-2.5 py-1 bg-surface-container text-on-surface rounded text-label-sm font-label-sm hover:bg-surface-container-high transition-colors flex items-center gap-1"
                              >
                                <span className="material-symbols-outlined text-[15px]">visibility</span>
                                <span>{t("pages.admin.txt_94")}</span>
                              </Link>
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
        </div>
      </div>
    </DashboardShell>
  );
}
