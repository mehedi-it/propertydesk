import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, eq, or, isNull } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { properties, categories, propertyFieldValues } from "@/db/schema";
import { toOwner } from "@/lib/serializers/property";
import { formatSize, formatPrice, toBengaliDigits } from "@/lib/format";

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

  // Check agent permission
  if (
    row.property.submitted_by_user_id !== session.user.id &&
    row.property.listing_agent_id !== session.user.id &&
    row.property.owner_user_id !== session.user.id &&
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
    <DashboardShell role="agent" title="Agent Listing Details">
      <div className="w-full bg-background px-gutter min-h-screen">
        <div className="flex flex-col w-full pb-space-xl">
          <div className="flex flex-wrap items-center justify-between gap-space-sm py-space-sm mb-space-sm text-on-surface-variant font-label-sm">
            <div className="flex items-center gap-space-xs">
              <Link href="/agent" className="text-outline hover:text-primary">{t("pages.admin_agents.txt_1")}</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <Link href="/agent/listings" className="text-outline hover:text-primary">{t("pages.agent_listings__id_.txt_1")}</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-on-surface font-semibold">{ownerProp.display_id}</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm mb-space-lg flex flex-col gap-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <span className="bg-primary text-on-primary text-label-sm font-label-sm px-2 py-0.5 rounded font-numerical-data font-bold">
                  {ownerProp.display_id}
                </span>
                <span className="text-label-sm font-label-sm px-2.5 py-0.5 rounded-full bg-surface-container font-semibold">
                  {ownerProp.status}
                </span>
              </div>
            </div>

            <h1 className="text-headline-lg font-headline-lg text-primary font-bold">
              {ownerProp.title}
            </h1>
            <p className="text-body-md text-on-surface-variant">
              {t("pages.agent_listings__id_.txt_2")}{ownerProp.area}, {ownerProp.upazila}, {ownerProp.district}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-surface-container-low p-4 rounded-xl">
                <span className="text-label-sm text-outline">{t("pages.admin_matching_review.txt_10")}</span>
                <div className="text-headline-sm font-bold text-primary font-numerical-data mt-1">
                  {formatPrice(ownerProp.asking_price, lang)}
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl">
                <span className="text-label-sm text-outline">{t("pages.agent_listings__id_.txt_3")}</span>
                <div className="text-headline-sm font-bold text-on-surface font-numerical-data mt-1">
                  {formatSize(ownerProp.size_value, ownerProp.size_unit, lang)}
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-xl">
                <span className="text-label-sm text-outline">{t("pages.agent_listings__id_.txt_4")}</span>
                <div className="text-headline-sm font-bold text-on-surface font-numerical-data mt-1">
                  {ownerProp.road_width ? `${lang === "bn" ? toBengaliDigits(ownerProp.road_width) : ownerProp.road_width} ${lang === "en" ? "ft" : "ফুট"}` : "—"}
                </div>
              </div>
            </div>

            {ownerProp.description && (
              <div className="mt-4 pt-4 border-t border-surface-container">
                <h3 className="font-bold text-primary mb-1">{t("pages.agent_listings__id_.txt_5")}</h3>
                <p className="text-body-md text-on-surface-variant whitespace-pre-line">{ownerProp.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
