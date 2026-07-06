import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq, or, and, isNull, inArray, asc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { properties, categories, users, propertyImages, propertyFieldValues } from "@/db/schema";
import { toAdmin, ADMIN_APPROVABLE } from "@/lib/serializers/property";
import {
  adminReviewPropertyAction,
  adminSoftDeletePropertyAction,
  adminTogglePublishPropertyAction,
  adminMarkSoldPropertyAction,
  adminDuplicatePropertyAction,
} from "@/lib/actions/property";
import { ConfirmSubmitButton } from "@/components/ui/confirm-submit-button";
import { uploadPropertyImageAction, deletePropertyImageAction } from "@/lib/actions/media";
import { AdminImageUploader } from "@/components/admin/admin-image-uploader";
import { AdminCrmPanel } from "@/components/admin/admin-crm-panel";

export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  const admin = await requireRole("admin");
  const { id } = await params;
  const db = await getDb();

  const row = await db
    .select({
      property: properties,
      category_name: categories.name_bn,
      owner_name: users.name,
      owner_mobile: users.mobile,
      owner_email: users.email,
      owner_role: users.role,
    })
    .from(properties)
    .leftJoin(categories, eq(properties.category_id, categories.id))
    .leftJoin(users, eq(properties.owner_user_id, users.id))
    .where(or(eq(properties.id, id), eq(properties.display_id, id)))
    .get();

  if (!row) {
    notFound();
  }

  const [images, fieldValues, usersList, listingAgentRow] = await Promise.all([
    db
      .select()
      .from(propertyImages)
      .where(
        and(
          eq(propertyImages.property_id, row.property.id),
          isNull(propertyImages.deleted_at)
        )
      )
      .all(),
    db
      .select()
      .from(propertyFieldValues)
      .where(eq(propertyFieldValues.property_id, row.property.id))
      .all(),
    db
      .select({
        id: users.id,
        name: users.name,
        mobile: users.mobile,
        role: users.role,
        account_status: users.account_status,
      })
      .from(users)
      .where(and(isNull(users.deleted_at), inArray(users.account_status, ["approved", "pending"])))
      .orderBy(asc(users.name))
      .all(),
    row.property.listing_agent_id
      ? db
        .select({ name: users.name, role: users.role })
        .from(users)
        .where(eq(users.id, row.property.listing_agent_id))
        .get()
      : Promise.resolve(null),
  ]);

  const adminProp = toAdmin(
    {
      ...row.property,
      owner_name: row.owner_name,
      owner_mobile: row.owner_mobile,
      owner_email: row.owner_email,
      owner_role: row.owner_role,
      images,
      field_values: fieldValues,
    },
    row.category_name || row.property.category
  );

  return (
    <DashboardShell role="admin" title="Property Review & Approval">
      <div className="w-full bg-surface px-space-md py-space-md">
        <div className="flex flex-col w-full pb-16">
          {/* Context bar */}
          <div className="w-full bg-surface-container-lowest px-space-md py-space-sm mb-space-md shadow-sm rounded-lg flex flex-wrap items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-md">
              <Link href="/admin/properties" className="inline-flex items-center text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md">
                <span className="material-symbols-outlined text-[18px] mr-1">arrow_back</span>
                {t("pages.admin_properties_new.txt_1")}</Link>
              <span className="text-outline-variant font-bold">/</span>
              <span className="font-numerical-data text-label-md text-primary font-bold">{adminProp.display_id}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-bold uppercase ${adminProp.status === "active"
                    ? "bg-secondary-fixed text-on-secondary-fixed"
                    : adminProp.status === "correction_requested"
                      ? "bg-error-container text-on-error-container"
                      : "bg-secondary-container text-on-secondary-container"
                  }`}
              >
                {adminProp.status}
              </span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {/* Publish / Unpublish */}
              <form
                action={async () => {
                  "use server";
                  await adminTogglePublishPropertyAction(adminProp.id);
                }}
              >
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">visibility</span>
                  <span>{adminProp.status === "active" ? "আনপাবলিশ করুন" : "পাবলিশ করুন"}</span>
                </button>
              </form>

              {/* Mark Sold / Reactivate */}
              <form
                action={async () => {
                  "use server";
                  await adminMarkSoldPropertyAction(adminProp.id);
                }}
              >
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-bold text-xs transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">sell</span>
                  <span>{adminProp.status === "sold" ? "পুনরায় সক্রিয় করুন" : "বিক্রিত চিহ্নিত করুন"}</span>
                </button>
              </form>

              {/* Duplicate */}
              <form
                action={async () => {
                  "use server";
                  await adminDuplicatePropertyAction(adminProp.id);
                }}
              >
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-bold text-xs transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">content_copy</span>
                  <span>{t("pages.admin_properties__id__review.txt_1")}</span>
                </button>
              </form>

              {/* Soft Delete */}
              <form
                action={async () => {
                  "use server";
                  await adminSoftDeletePropertyAction(adminProp.id);
                }}
              >
                <ConfirmSubmitButton
                  confirmMessage={`সতর্কতা: ${adminProp.display_id} প্রপার্টিটি ট্র্যাশে সরানো হবে। আপনি কি নিশ্চিত?`}
                  className="px-3 py-1.5 rounded bg-error-container text-on-error-container hover:bg-error/20 font-label-md text-label-sm font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                  <span>Move to Trash</span>
                </ConfirmSubmitButton>
              </form>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-gutter items-start">
            {/* Left 4 Cols: Owner Info & Private Details */}
            <div className="col-span-12 lg:col-span-4 space-y-space-md">
              {/* Owner card */}
              <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm">
                <h3 className="font-bold text-primary text-label-lg mb-2">{t("pages.admin_properties__id__review.txt_2")}</h3>
                <div className="p-3 bg-surface-container-low rounded-lg space-y-1 text-sm">
                  <div><strong>{t("pages.admin_properties__id__review.txt_3")}</strong> {adminProp.owner_name || "—"}</div>
                  <div><strong>{t("pages.account_status.txt_4")}</strong> <span className="font-numerical-data">{adminProp.owner_mobile || "—"}</span></div>
                  <div><strong>{t("pages.admin_properties__id__review.txt_4")}</strong> {adminProp.owner_email || "—"}</div>
                  <div><strong>{t("pages.admin_properties__id__review.txt_5")}</strong> {adminProp.full_address || "—"}</div>
                  <div><strong>{t("pages.admin_properties__id__review.txt_6")}</strong> {adminProp.block || "—"} / {adminProp.road_no || "—"}</div>
                  <div><strong>{t("pages.admin_properties__id__review.txt_7")}</strong> <span className="font-numerical-data text-error font-bold">{adminProp.bottom_price ? `৳ ${adminProp.bottom_price.toLocaleString()}` : "উল্লেখ নেই"}</span></div>
                  <div><strong>{t("pages.admin_properties__id__review.txt_admin_only")}</strong> <span className="font-bold text-secondary">{adminProp.percentage_note || "উল্লেখ নেই"}</span></div>
                </div>
              </div>

              {/* Admin CRM: Reassign Owner / Inline Account + Follow-up Reminder & Call History */}
              <AdminCrmPanel
                propertyId={adminProp.id}
                adminId={admin.id}
                currentOwnerId={adminProp.owner_user_id}
                ownerName={adminProp.owner_name || null}
                ownerMobile={adminProp.owner_mobile || null}
                ownerEmail={adminProp.owner_email || null}
                ownerRole={adminProp.owner_role || null}
                listingAgentName={listingAgentRow?.name || null}
                sourceCompany={adminProp.source_company || null}
                adminCrm={adminProp.admin_crm || null}
                usersList={usersList}
              />

              {/* Private Images Management (Admin Only) */}
              <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-primary text-label-lg">{t("pages.admin_properties__id__review.txt_cloudinary_authenticated_-_adm")}</h3>
                  <span className="text-xs bg-error-container text-on-error-container px-2 py-0.5 rounded font-bold">Strictly Admin</span>
                </div>
                <p className="text-xs text-on-surface-variant mb-3">
                  {t("pages.admin_properties__id__review.txt_10")}</p>

                {/* Upload Form */}
                <form
                  action={async (formData: FormData) => {
                    "use server";
                    await uploadPropertyImageAction(adminProp.id, formData);
                  }}
                  className="flex flex-col gap-2 mb-4 p-3 bg-surface-container-low rounded-lg"
                >
                  <label className="text-xs font-semibold text-on-surface">{t("pages.admin_properties__id__review.txt_jpgpngwebp")}</label>
                  <input type="file" name="file" accept="image/*" className="text-xs" required />
                  <button
                    type="submit"
                    className="mt-1 px-3 py-1.5 bg-primary text-on-primary rounded text-xs font-bold hover:bg-primary-container transition-colors flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[14px]">cloud_upload</span>
                    <span>{t("pages.admin_media.txt_10")}</span>
                  </button>
                </form>

                {/* Image List */}
                <div className="space-y-2">
                  {adminProp.images && adminProp.images.length > 0 ? (
                    adminProp.images.map((img) => (
                      <div key={img.id} className="p-2 bg-surface-container-low rounded flex items-center justify-between text-xs gap-2">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={`/api/admin/media/${encodeURIComponent(img.r2_key)}`}
                          alt={img.file_name || "Property Photo"}
                          className="w-12 h-12 object-cover rounded bg-surface-container flex-shrink-0"
                        />
                        <div className="flex flex-col truncate flex-1 min-w-0 pr-2">
                          <span className="font-bold truncate">{img.file_name || img.r2_key}</span>
                          <span className="text-outline font-numerical-data font-mono truncate">{img.r2_key}</span>
                        </div>
                        <form
                          action={async () => {
                            "use server";
                            await deletePropertyImageAction(img.id, adminProp.id);
                          }}
                        >
                          <button
                            type="submit"
                            title={t("pages.admin_properties__id__review.title_12")}
                            className="p-1 text-error hover:bg-error-container rounded transition-colors"
                          >
                            <span className="material-symbols-outlined text-[16px]">delete</span>
                          </button>
                        </form>
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-on-surface-variant text-center py-4 bg-surface-container-low rounded">
                      {t("pages.admin_properties__id__review.txt_13")}</div>
                  )}
                </div>
              </div>

              {/* Action Decision Box */}
              <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm space-y-3">
                <h3 className="font-bold text-primary text-label-lg border-b border-surface-container pb-2">
                  {t("pages.admin_properties__id__review.txt_14")}</h3>

                {/* Approve & Publish Form */}
                <form
                  action={async (formData: FormData) => {
                    "use server";
                    await adminReviewPropertyAction(adminProp.id, formData);
                  }}
                  className="space-y-2"
                >
                  <input type="hidden" name="intent" value="approve" />
                  <div className="p-2 bg-surface-container-high rounded text-xs">
                    <label className="flex items-start gap-1.5 cursor-pointer">
                      <input type="checkbox" defaultChecked required className="mt-0.5 rounded text-primary" />
                      <span>{t("pages.admin_properties__id__review.txt_15")}</span>
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-bold text-label-md flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    <span>{t("pages.admin_properties__id__review.txt_approve_amp_publish")}</span>
                  </button>
                </form>

                {/* Request Correction Form */}
                <form
                  action={async (formData: FormData) => {
                    "use server";
                    await adminReviewPropertyAction(adminProp.id, formData);
                  }}
                  className="space-y-2 pt-2 border-t border-surface-container"
                >
                  <input type="hidden" name="intent" value="request_correction" />
                  <label className="text-xs font-semibold text-on-surface block">{t("pages.admin_properties__id__review.txt_17")}</label>
                  <input
                    name="correction_reason"
                    type="text"
                    placeholder={t("pages.admin_properties__id__review.placeholder_18")}
                    className="w-full px-2 py-1.5 text-xs bg-surface-container-low rounded border border-surface-container"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded bg-surface-container-high hover:bg-surface-container text-primary font-bold text-label-sm flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">edit_note</span>
                    <span>{t("pages.admin_properties__id__review.txt_request_correction")}</span>
                  </button>
                </form>

                {/* Reject Form */}
                <form
                  action={async (formData: FormData) => {
                    "use server";
                    await adminReviewPropertyAction(adminProp.id, formData);
                  }}
                  className="space-y-2 pt-2 border-t border-surface-container"
                >
                  <input type="hidden" name="intent" value="reject" />
                  <label className="text-xs font-semibold text-error block">{t("pages.admin_properties__id__review.txt_20")}</label>
                  <input
                    name="rejection_reason"
                    type="text"
                    placeholder={t("pages.admin_properties__id__review.placeholder_21")}
                    className="w-full px-2 py-1.5 text-xs bg-surface-container-low rounded border border-surface-container"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded bg-error-container hover:bg-error/20 text-on-error-container font-bold text-label-sm flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">cancel</span>
                    <span>{t("pages.admin_properties__id__review.txt_reject")}</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Right 8 Cols: Editable Fields and Public Visibility Toggles */}
            <div className="col-span-12 lg:col-span-8 space-y-space-md">
              {/* Admin Images Vault */}
              <AdminImageUploader propertyId={adminProp.id} existingImages={images} />

              <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm">
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold mb-4">
                  {t("pages.admin_properties__id__review.txt_23")}</h2>

                <form
                  action={async (formData: FormData) => {
                    "use server";
                    await adminReviewPropertyAction(adminProp.id, formData);
                  }}
                  className="space-y-4"
                >
                  <input type="hidden" name="intent" value="save_edits" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_properties__id__review.txt_admin_title")}</label>
                      <input
                        name="private_title"
                        defaultValue={adminProp.private_title || ""}
                        className="w-full h-9 px-3 bg-surface-container-low rounded text-sm focus:outline-none focus:bg-surface-container-lowest border border-surface-container"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_properties__id__review.txt_-")}</label>
                      <input
                        readOnly
                        defaultValue={adminProp.title}
                        className="w-full h-9 px-3 bg-surface-container-high text-on-surface-variant rounded text-sm font-semibold cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_properties__id__review.txt_26")}</label>
                      <input
                        name="size_value"
                        type="number"
                        step="any"
                        defaultValue={adminProp.size_value}
                        className="w-full h-9 px-3 bg-surface-container-low rounded text-sm font-numerical-data font-bold border border-surface-container"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_properties__id__review.txt_unit")}</label>
                      <select
                        name="size_unit"
                        defaultValue={adminProp.size_unit}
                        className="w-full h-9 px-3 bg-surface-container-low rounded text-sm border border-surface-container"
                      >
                        <option value="katha">{t("pages.admin_properties__id__review.txt_katha")}</option>
                        <option value="shatak">{t("pages.admin_properties__id__review.txt_shatak")}</option>
                        <option value="bigha">{t("pages.admin_properties__id__review.txt_bigha")}</option>
                        <option value="sqft">{t("pages.admin_properties__id__review.txt_sqft")}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_properties__id__review.txt_area")}</label>
                      <input
                        name="area"
                        defaultValue={adminProp.area}
                        className="w-full h-9 px-3 bg-surface-container-low rounded text-sm border border-surface-container"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_properties__id__review.txt_asking_price")}</label>
                      <input
                        name="asking_price"
                        type="number"
                        defaultValue={adminProp.asking_price}
                        className="w-full h-9 px-3 bg-surface-container-low rounded text-sm font-numerical-data font-bold border border-surface-container"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-error mb-1">{t("pages.admin_properties__id__review.txt_bottom_price")}</label>
                      <input
                        name="bottom_price"
                        type="number"
                        defaultValue={adminProp.bottom_price || ""}
                        className="w-full h-9 px-3 bg-surface-container-low rounded text-sm font-numerical-data text-error font-bold border border-surface-container"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-primary mb-1">{t("pages.admin_properties__id__review.txt_percentage_note")}</label>
                      <input
                        name="percentage_note"
                        type="text"
                        placeholder="e.g. 2% or 1.5%"
                        defaultValue={adminProp.percentage_note || ""}
                        className="w-full h-9 px-3 bg-surface-container-low rounded text-sm font-semibold border border-surface-container"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_properties__id__review.txt_36")}</label>
                      <input
                        name="road_width"
                        type="number"
                        defaultValue={adminProp.road_width || ""}
                        className="w-full h-9 px-3 bg-surface-container-low rounded text-sm border border-surface-container"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_properties__id__review.txt_facing")}</label>
                      <input
                        name="facing"
                        type="text"
                        defaultValue={adminProp.facing || ""}
                        className="w-full h-9 px-3 bg-surface-container-low rounded text-sm border border-surface-container"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-error mb-1">{t("pages.admin_properties__id__review.txt_38")}</label>
                    <input
                      name="full_address"
                      defaultValue={adminProp.full_address || ""}
                      className="w-full h-9 px-3 bg-surface-container-low rounded text-sm border border-surface-container"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-on-surface mb-1">{t("pages.admin_properties__id__review.txt_description")}</label>
                    <textarea
                      name="description"
                      rows={3}
                      defaultValue={adminProp.description || ""}
                      className="w-full p-3 bg-surface-container-low rounded text-sm border border-surface-container"
                    ></textarea>
                  </div>

                  {/* ADMIN_APPROVABLE Fields for Public Display */}
                  <div className="p-4 bg-surface-container-low rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-primary">{t("pages.admin_properties__id__review.txt_admin_approvable")}</span>
                      <span className="text-xs text-outline">Section 5.3 Compliance</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      {ADMIN_APPROVABLE.filter((f) => !f.includes(" ")).map((key) => (
                        <label key={key} className="flex items-center gap-1.5 p-1.5 bg-surface-container-lowest rounded cursor-pointer">
                          <input
                            type="checkbox"
                            defaultChecked={adminProp.public_fields.includes(key) || true}
                            className="rounded text-primary"
                          />
                          <span className="font-mono">{key}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-primary text-on-primary rounded font-bold text-sm hover:bg-primary-container transition-colors flex items-center gap-1.5 shadow-sm"
                    >
                      <span className="material-symbols-outlined text-[18px]">save</span>
                      <span>{t("pages.admin_properties__id__review.txt_41")}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
