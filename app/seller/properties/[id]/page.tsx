import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, eq, or, isNull } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { properties, categories, propertyFieldValues } from "@/db/schema";
import { toOwner } from "@/lib/serializers/property";
import { formatSize, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const { id } = await params;
  const db = await getDb();

  const row = await db
    .select({
      property: properties,
      category_name: categories.name_bn,
    })
    .from(properties)
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .where(
      and(
        or(eq(properties.id, id), eq(properties.display_id, id)),
        isNull(properties.deleted_at)
      )
    )
    .get();

  if (!row) {
    notFound();
  }

  // Ensure user owns this record or is admin
  if (
    row.property.owner_user_id !== session.user.id &&
    row.property.submitted_by_user_id !== session.user.id &&
    session.user.role !== "admin"
  ) {
    redirect("/ui-states/access-denied");
  }

  const fieldValues = await db
    .select()
    .from(propertyFieldValues)
    .where(eq(propertyFieldValues.property_id, row.property.id))
    .all();

  const ownerProp = toOwner(
    { ...row.property, field_values: fieldValues },
    row.category_name || row.property.category
  );

  return (
    <DashboardShell role="seller" title="Property Details Approval Status">
      <div className="w-full px-space-lg bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-16">
          <div className="flex flex-col gap-space-sm pb-space-lg">
            <nav className="flex items-center gap-2 text-outline text-label-md font-label-md">
              <Link href="/seller" className="hover:text-primary transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">grid_view</span>
                <span>{t("pages.admin_agents.txt_1")}</span>
              </Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <Link href="/seller/properties" className="hover:text-primary transition-colors">
                {t("pages.seller_properties__id__correction.txt_1")}</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-primary font-bold">{ownerProp.display_id} {t("pages.seller_properties__id_.txt_1")}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pt-space-xs">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="bg-primary text-on-primary text-label-sm font-label-sm px-2 py-0.5 rounded tracking-wider font-numerical-data">
                    {ownerProp.display_id}
                  </span>
                  <span
                    className={`text-label-sm font-label-sm px-2.5 py-0.5 rounded-full flex items-center gap-1 font-semibold ${
                      ownerProp.status === "active"
                        ? "bg-secondary-fixed text-on-secondary-fixed"
                        : ownerProp.status === "correction_requested"
                        ? "bg-error-container text-on-error-container"
                        : "bg-surface-container-high text-on-surface-variant"
                    }`}
                  >
                    {ownerProp.status === "active"
                      ? "সক্রিয় ও অনুমোদিত"
                      : ownerProp.status === "correction_requested"
                      ? "সংশোধন নির্দেশিত (Action Needed)"
                      : ownerProp.status === "rejected"
                      ? "বাতিলকৃত"
                      : "অপেক্ষমান (Pending Review)"}
                  </span>
                  <span className="bg-surface-container text-on-surface text-label-sm font-label-sm px-2 py-0.5 rounded">
                    {t("pages.seller_properties__id_.txt_2")}{ownerProp.category}
                  </span>
                </div>
                <h1 className="text-headline-lg font-headline-lg text-primary tracking-tight">
                  {ownerProp.title}
                </h1>
                <p className="text-outline text-body-sm font-body-sm flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]">location_on</span>
                  {t("pages.agent_matches.txt_17")}{ownerProp.area}, {ownerProp.upazila}, {ownerProp.district}।
                </p>
              </div>

              {ownerProp.status === "correction_requested" && (
                <div className="flex items-center gap-2">
                  <Link
                    href={`/seller/properties/${ownerProp.id}/correction`}
                    className="flex items-center gap-2 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed px-space-lg py-2 rounded-lg text-label-lg font-label-lg shadow-sm font-bold transition-all"
                  >
                    <span className="material-symbols-outlined text-[20px]">edit_document</span>
                    <span>{t("pages.seller_properties__id_.txt_edit_amp_resubmit")}</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Admin Feedback Notice if correction is requested */}
          {ownerProp.admin_feedback && (
            <div className="mb-6 p-4 rounded-xl bg-error-container text-on-error-container border border-error/20 flex flex-col gap-2">
              <div className="flex items-center gap-2 font-bold text-label-lg">
                <span className="material-symbols-outlined text-[20px]">assignment_late</span>
                <span>{t("pages.seller_properties__id_.txt_4")}</span>
              </div>
              <p className="text-body-md font-body-md whitespace-pre-line pl-7">
                {ownerProp.admin_feedback}
              </p>
            </div>
          )}

          {/* Details Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
              <span className="text-label-sm text-outline uppercase">{t("pages.buyer_matches.txt_13")}</span>
              <div className="text-headline-md font-bold text-primary font-numerical-data mt-1">
                {formatPrice(ownerProp.asking_price, lang)}
              </div>
              {ownerProp.negotiable && (
                <span className="text-label-sm text-secondary font-semibold">Negotiable</span>
              )}
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
              <span className="text-label-sm text-outline uppercase">{t("pages.seller_properties__id_.txt_5")}</span>
              <div className="text-headline-md font-bold text-error font-numerical-data mt-1">
                {ownerProp.bottom_price ? formatPrice(ownerProp.bottom_price, lang) : "উল্লেখ নেই"}
              </div>
              <span className="text-label-sm text-outline">{t("pages.seller_properties__id__correction.txt_8")}</span>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
              <span className="text-label-sm text-outline uppercase">{t("pages.seller_properties__id_.txt_6")}</span>
              <div className="text-headline-md font-bold text-on-surface font-numerical-data mt-1">
                {formatSize(ownerProp.size_value, ownerProp.size_unit, lang)}
              </div>
              <span className="text-label-sm text-outline font-numerical-data">
                {formatSize(ownerProp.size_sqft, "sqft", lang)}</span>
            </div>

            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm">
              <span className="text-label-sm text-outline uppercase">{t("pages.agent_listings__id_.txt_4")}</span>
              <div className="text-headline-md font-bold text-on-surface font-numerical-data mt-1">
                {ownerProp.road_width ? `${ownerProp.road_width} ফুট` : "—"}
              </div>
              <span className="text-label-sm text-outline">{t("pages.seller_properties__id_.txt_7")}</span>
            </div>
          </div>

          {/* Address & Description */}
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col gap-4">
            <h2 className="text-headline-sm font-bold text-primary">{t("pages.seller_properties__id_.txt_8")}</h2>
            {ownerProp.full_address && (
              <div>
                <span className="font-semibold text-on-surface text-label-md">{t("pages.admin_properties__id__review.txt_5")}</span>
                <p className="text-body-md text-on-surface-variant mt-0.5">{ownerProp.full_address}</p>
              </div>
            )}
            {ownerProp.description && (
              <div>
                <span className="font-semibold text-on-surface text-label-md">{t("pages.agent_listings__id_.txt_5")}</span>
                <p className="text-body-md text-on-surface-variant mt-0.5 whitespace-pre-line">{ownerProp.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
