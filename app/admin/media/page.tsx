import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { isNull, desc, eq } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { propertyImages, properties } from "@/db/schema";
import { uploadPropertyImageAction, deletePropertyImageAction } from "@/lib/actions/media";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const db = await getDb();

  const images = await db
    .select({
      image: propertyImages,
      display_id: properties.display_id,
      auto_label: properties.auto_label,
    })
    .from(propertyImages)
    .leftJoin(properties, eq(propertyImages.property_id, properties.id))
    .where(isNull(propertyImages.deleted_at))
    .orderBy(desc(propertyImages.created_at))
    .all();

  const allProps = await db
    .select({ id: properties.id, display_id: properties.display_id, label: properties.auto_label })
    .from(properties)
    .where(isNull(properties.deleted_at))
    .all();

  return (
    <DashboardShell role="admin" title="Image & Document Manager">
      <div className="w-full bg-surface px-space-md py-space-md">
        <div className="flex flex-col w-full space-y-space-lg pb-16">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md">
              <Link href="/admin" className="hover:text-primary transition-colors">{t("pages.admin_agents.txt_1")}</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <Link href="/admin/properties" className="hover:text-primary transition-colors">{t("pages.admin_media.txt_1")}</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-primary font-bold">{t("pages.admin_media.txt_2")}</span>
            </div>
            <span className="px-2 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-[11px] font-bold">
              RESTRICTED LEVEL-4 ARCHIVE
            </span>
          </div>

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md pb-1">
            <div className="space-y-1">
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
                {t("pages.admin_media.txt_3")}<span className="font-normal text-on-surface-variant text-body-lg">(Admin Image &amp; Document Vault)</span>
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-4xl">
                {t("pages.admin_media.txt_authenticated_cloudinary_stora")}</p>
            </div>
          </div>

          {/* Security Banner */}
          <div className="bg-primary-container text-surface-container-lowest rounded-xl p-space-md shadow-sm flex items-start gap-3">
            <span className="material-symbols-outlined text-[24px] text-secondary-container mt-0.5">gshield</span>
            <div>
              <span className="font-label-lg font-bold text-secondary-container">{t("pages.admin_media.txt_zero-public-exposure_protocol")}</span>
              <p className="text-body-md text-surface-container leading-relaxed mt-1">
                {t("pages.admin_media.txt_-")}</p>
            </div>
          </div>

          {/* Image Upload for a Property */}
          {allProps.length > 0 && (
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm">
              <h3 className="font-bold text-primary text-label-lg mb-3">{t("pages.admin_media.txt_cloudinary_authenticated")}</h3>
              <form
                action={async (formData: FormData) => {
                  "use server";
                  const propId = String(formData.get("property_id") || "");
                  if (propId) {
                    await uploadPropertyImageAction(propId, formData);
                  }
                }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
              >
                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_media.txt_8")}</label>
                  <select name="property_id" className="w-full h-9 px-2 bg-surface-container-low rounded text-xs border border-surface-container">
                    {allProps.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.display_id} - {p.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_media.txt_jpgpngwebp")}</label>
                  <input type="file" name="file" accept="image/*" className="text-xs" required />
                </div>
                <div>
                  <button
                    type="submit"
                    className="w-full h-9 px-4 bg-primary text-on-primary rounded text-xs font-bold hover:bg-primary-container transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">cloud_upload</span>
                    <span>{t("pages.admin_media.txt_10")}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Media Grid */}
          <div className="space-y-4">
            <h2 className="font-headline-sm text-primary font-bold">{t("pages.admin_media.txt_11")}{images.length} {t("pages.admin_deals.txt_16")}</h2>

            {images.length === 0 ? (
              <div className="bg-surface-container-lowest p-12 text-center text-on-surface-variant rounded-xl shadow-sm">
                {t("pages.admin_media.txt_12")}</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-md">
                {images.map((item) => {
                  const img = item.image;
                  return (
                    <div key={img.id} className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
                      <div className="relative h-48 w-full bg-surface-container overflow-hidden">
                        {/* Served strictly through authenticated admin route handler */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/api/admin/media/${encodeURIComponent(img.r2_key)}?w=400`}
                          alt={img.file_name || "Property Photo"}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-3 flex flex-col justify-between flex-1 gap-2">
                        <div>
                          <div className="font-bold text-sm text-on-surface truncate">{img.file_name || img.r2_key}</div>
                          <div className="text-xs text-outline font-numerical-data">{item.display_id} - {item.auto_label}</div>
                          <div className="text-xs text-outline font-mono mt-0.5 truncate">{img.r2_key}</div>
                        </div>
                        <div className="flex items-center justify-between pt-2 border-t border-surface-container">
                          <span className="text-[11px] text-on-surface-variant font-numerical-data">
                            {img.size_bytes ? `${Math.round(img.size_bytes / 1024)} KB` : "—"}
                          </span>
                          <form
                            action={async () => {
                              "use server";
                              await deletePropertyImageAction(img.id);
                            }}
                          >
                            <button
                              type="submit"
                              className="p-1 text-error hover:bg-error-container rounded transition-colors"
                              title={t("pages.admin_media.title_13")}
                            >
                              <span className="material-symbols-outlined text-[18px]">delete</span>
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
