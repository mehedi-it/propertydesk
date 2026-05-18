import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { and, eq, or, isNull } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { properties, categories } from "@/db/schema";
import { updatePropertyCorrectionAction } from "@/lib/actions/property";
import { toOwner } from "@/lib/serializers/property";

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

  if (
    row.property.owner_user_id !== session.user.id &&
    row.property.submitted_by_user_id !== session.user.id &&
    session.user.role !== "admin"
  ) {
    redirect("/ui-states/access-denied");
  }

  const ownerProp = toOwner(row.property, row.category_name || row.property.category);

  return (
    <DashboardShell role="seller" title="Request Correction">
      <div className="w-full px-space-lg bg-surface min-h-screen">
        <div className="flex flex-col w-full">
          <div className="py-space-md flex flex-col gap-space-lg max-w-[1240px] mx-auto w-full">
            {/* Breadcrumbs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
              <nav className="flex items-center gap-1.5 text-body-sm font-body-sm text-outline">
                <Link href="/seller" className="hover:text-primary transition-colors">{t("pages.admin_agents.txt_1")}</Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <Link href="/seller/properties" className="hover:text-primary transition-colors">{t("pages.seller_properties__id__correction.txt_1")}</Link>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-on-surface font-label-sm font-label-sm">{ownerProp.display_id}</span>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-primary font-label-md font-label-md bg-surface-container-high px-2 py-0.5 rounded">{t("pages.seller_properties__id__correction.txt_2")}</span>
              </nav>
            </div>

            {/* Target Property Summary Bar */}
            <div className="relative bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-container"></div>
              <div className="p-space-lg pl-6 flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-primary text-on-primary text-label-sm font-label-sm px-2 py-0.5 rounded font-mono font-numerical-data">
                      {ownerProp.display_id}
                    </span>
                    <span className="text-label-md font-label-md text-primary font-bold">
                      {ownerProp.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-body-sm font-body-sm text-on-surface-variant">
                    <span className="material-symbols-outlined text-[16px] text-surface-tint">location_on</span>
                    <span>{ownerProp.area}, {ownerProp.upazila}, {ownerProp.district}</span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-space-lg">
                  <div className="flex flex-col">
                    <span className="text-label-sm font-label-sm text-outline">{t("pages.seller_properties__id__correction.txt_3")}</span>
                    <span className="text-numerical-data font-numerical-data text-primary text-headline-sm font-bold">
                      {t("pages.admin_deals.txt_6")}{ownerProp.asking_price.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Admin feedback if any */}
            {ownerProp.admin_feedback && (
              <div className="p-4 rounded-xl bg-error-container text-on-error-container">
                <span className="font-bold text-label-md">{t("pages.seller_properties__id__correction.txt_4")}</span>
                <p className="mt-1 text-body-md whitespace-pre-line">{ownerProp.admin_feedback}</p>
              </div>
            )}

            {/* Correction Form */}
            <form
              action={async (formData: FormData) => {
                "use server";
                await updatePropertyCorrectionAction(row.property.id, formData);
              }}
              className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-6"
            >
              <h2 className="text-headline-sm font-bold text-primary">{t("pages.seller_properties__id__correction.txt_5")}</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-label-md font-semibold text-on-surface">{t("pages.seller_properties__id__correction.txt_asking_price")}</label>
                  <input
                    name="asking_price"
                    type="number"
                    defaultValue={ownerProp.asking_price}
                    className="h-10 px-3 bg-surface-container-low rounded-lg text-primary font-numerical-data font-bold focus:outline-none focus:bg-surface-container-lowest border border-surface-container"
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-label-md font-semibold text-error">{t("pages.seller_properties__id__correction.txt_-_bottom_price")}</label>
                  <input
                    name="bottom_price"
                    type="number"
                    defaultValue={ownerProp.bottom_price || ""}
                    className="h-10 px-3 bg-surface-container-low rounded-lg text-error font-numerical-data font-bold focus:outline-none focus:bg-surface-container-lowest border border-surface-container"
                  />
                  <span className="text-body-sm text-outline">{t("pages.seller_properties__id__correction.txt_8")}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-label-md font-semibold text-on-surface">{t("pages.seller_properties__id__correction.txt_9")}</label>
                <input
                  name="full_address"
                  type="text"
                  defaultValue={ownerProp.full_address || ""}
                  className="h-10 px-3 bg-surface-container-low rounded-lg text-on-surface focus:outline-none focus:bg-surface-container-lowest border border-surface-container"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-label-md font-semibold text-on-surface">{t("pages.seller_properties__id__correction.txt_10")}</label>
                <textarea
                  name="description"
                  rows={4}
                  defaultValue={ownerProp.description || ""}
                  className="p-3 bg-surface-container-low rounded-lg text-on-surface focus:outline-none focus:bg-surface-container-lowest border border-surface-container"
                ></textarea>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-label-md font-semibold text-primary">{t("pages.seller_properties__id__correction.txt_11")}</label>
                <textarea
                  name="clarification_note"
                  rows={3}
                  placeholder={t("pages.seller_properties__id__correction.placeholder_12")}
                  className="p-3 bg-surface-container-low rounded-lg text-on-surface focus:outline-none focus:bg-surface-container-lowest border border-surface-container"
                ></textarea>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-surface-container">
                <Link
                  href={`/seller/properties/${ownerProp.id}`}
                  className="px-6 py-2.5 rounded-lg bg-surface-container text-on-surface font-label-md hover:bg-surface-container-high transition-colors"
                >
                  {t("status.cancelled")}</Link>
                <button
                  type="submit"
                  className="px-8 py-2.5 rounded-lg bg-secondary-container text-on-secondary-container font-label-md font-bold shadow-md hover:opacity-95 transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">send</span>
                  <span>{t("pages.seller_properties__id__correction.txt_13")}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
