import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, isNull, inArray, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { matches, properties, buyerRequirements, developerRequirements } from "@/db/schema";
import { adminApproveMatchAction, adminRejectMatchAction } from "@/lib/actions/matching";
import { formatSize, formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole(["admin"]);
  const db = await getDb();

  // Fetch pending review matches first, followed by others
  const rawMatches = await db
    .select({
      match: matches,
      property: properties,
    })
    .from(matches)
    .innerJoin(properties, eq(matches.property_id, properties.id))
    .where(isNull(matches.deleted_at))
    .orderBy(desc(matches.created_at))
    .limit(20)
    .all();

  const items = rawMatches.map((m) => {
    let matched: string[] = [];
    let unmatched: string[] = [];
    try {
      matched = JSON.parse(m.match.matched_json || "[]");
    } catch {}
    try {
      unmatched = JSON.parse(m.match.unmatched_json || "[]");
    } catch {}

    return {
      match: m.match,
      prop: m.property,
      matched,
      unmatched,
    };
  });

  return (
    <DashboardShell role="admin" title="Match Review">
      <div className="flex-1 w-full px-space-lg bg-surface">
        <div className="flex flex-col w-full pb-space-xl">
          {/* Breadcrumb */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-md pt-space-md">
            <div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md flex-wrap">
              <Link href="/admin/matching" className="hover:text-primary transition-colors cursor-pointer">
                {t("nav.matching")}</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-primary font-bold bg-surface-container-high px-space-xs py-0.5 rounded">
                {t("pages.admin_matching_review.txt_1")}</span>
            </div>
            <div className="flex items-center gap-space-sm text-on-surface-variant font-numerical-data text-label-sm">
              <span className="inline-flex items-center gap-1 bg-surface-container-low px-2 py-0.5 rounded text-on-surface font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                {t("pages.admin_audit.txt_7")}{items.length} {t("pages.admin_matching_review.txt_2")}</span>
            </div>
          </div>

          {/* List of Matches for Review */}
          <div className="flex flex-col gap-space-lg">
            {items.length === 0 ? (
              <div className="bg-surface-container-lowest p-space-xl rounded-xl text-center flex flex-col items-center justify-center gap-space-sm shadow-xs">
                <span className="material-symbols-outlined text-outline text-[48px]">check_circle</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {t("pages.admin_matching_review.txt_3")}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  {t("pages.admin_matching_review.txt_4")}</p>
                <Link
                  href="/admin/matching"
                  className="mt-space-xs inline-flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                  <span>{t("pages.admin_matching_review.txt_5")}</span>
                </Link>
              </div>
            ) : (
              items.map(({ match, prop, matched, unmatched }) => (
                <article
                  key={match.id}
                  className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-md"
                >
                  <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-md pb-space-sm border-b border-surface-container">
                    <div className="flex flex-wrap items-center gap-space-md">
                      <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-sm">
                        <span className="material-symbols-outlined text-[26px]">join_inner</span>
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-space-sm flex-wrap">
                          <span className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                            {match.kind === "buyer_property" ? "ক্রেতা প্রপার্টি ম্যাচ" : "ডেভেলপার জমি ম্যাচ"}
                          </span>
                          <span className="bg-secondary-container text-on-secondary-container px-2.5 py-0.5 rounded-full font-label-sm text-label-sm font-bold flex items-center gap-1 shadow-sm">
                            <span className="material-symbols-outlined text-[14px]">stars</span>
                            {match.score}% ({match.type === "exact" ? "হুবহু মিল" : "আংশিক মিল"})
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full font-label-sm text-label-sm font-semibold ${
                              match.status === "approved"
                                ? "bg-emerald-100 text-emerald-800"
                                : match.status === "dismissed"
                                ? "bg-error-container text-on-error-container"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {t("pages.account_status.txt_5")}{match.status}
                          </span>
                        </div>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                          {t("pages.admin_matching_review.txt_6")}{prop.display_id} • {prop.area}, {prop.upazila}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-space-xs">
                      {match.status !== "approved" && (
                        <form action={adminApproveMatchAction}>
                          <input type="hidden" name="match_id" value={match.id} />
                          <button
                            type="submit"
                            className="h-9 px-space-md rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-md text-label-md flex items-center gap-1.5 shadow-sm font-bold"
                          >
                            <span className="material-symbols-outlined text-[16px]">check_circle</span>
                            <span>{t("pages.admin_matching_review.txt_approve")}</span>
                          </button>
                        </form>
                      )}
                      {match.status !== "dismissed" && (
                        <form action={adminRejectMatchAction}>
                          <input type="hidden" name="match_id" value={match.id} />
                          <input type="hidden" name="reason" value={t("pages.admin_matching_review.value_8")} />
                          <button
                            type="submit"
                            className="h-9 px-space-sm rounded-lg bg-error-container text-on-error-container hover:opacity-90 transition-opacity font-label-md text-label-md flex items-center gap-1 font-semibold"
                          >
                            <span className="material-symbols-outlined text-[16px]">cancel</span>
                            <span>{t("pages.admin_matching_review.txt_dismiss")}</span>
                          </button>
                        </form>
                      )}
                    </div>
                  </div>

                  {/* Property & Match Metrics Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-space-md">
                    <div className="bg-surface-container-low p-space-md rounded-xl">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.admin_matching_review.txt_10")}</span>
                      <div className="font-headline-md font-numerical-data font-bold text-primary mt-1">
                        {formatPrice(prop.asking_price, lang)}
                      </div>
                      <span className="font-label-sm text-label-sm text-secondary font-medium">
                        {prop.negotiable ? (lang === "en" ? "Negotiable" : "আলোচনা সাপেক্ষ") : (lang === "en" ? "Fixed" : "নির্ধারিত")}
                      </span>
                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-xl">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.admin_matching_review.txt_11")}</span>
                      <div className="font-headline-md font-numerical-data font-bold text-primary mt-1">
                        {formatSize(prop.size_value, prop.size_unit, lang)}
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">
                        {formatSize(prop.size_sqft, "sqft", lang)}</span>
                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-xl">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.admin_matching_review.txt_12")}</span>
                      <div className="font-headline-md font-numerical-data font-bold text-primary mt-1">
                        {prop.road_width ? `${prop.road_width} ফুট` : "—"}
                      </div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        {t("pages.admin_matching_review.txt_13")}{prop.facing || "—"}
                      </span>
                    </div>
                    <div className="bg-surface-container-low p-space-md rounded-xl">
                      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.admin_matching_review.txt_14")}</span>
                      <div className="font-headline-md font-bold text-primary mt-1">
                        {prop.verification_status === "verified" ? "যাচাইকৃত" : "অযাচাইকৃত"}
                      </div>
                      <span className="font-label-sm text-label-sm text-secondary font-medium">
                        {t("pages.admin_matching_review.txt_15")}</span>
                    </div>
                  </div>

                  {/* Criteria Analysis Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm pt-space-xs">
                    {matched.length > 0 && (
                      <div className="p-space-sm bg-emerald-50 rounded-lg">
                        <span className="font-label-sm text-label-sm font-bold text-emerald-900 block mb-1">
                          {t("pages.admin_matching_review.txt_16")}</span>
                        <div className="flex flex-wrap gap-1">
                          {matched.map((mItem, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[12px] font-semibold">
                              ✓ {mItem}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {unmatched.length > 0 && (
                      <div className="p-space-sm bg-amber-50 rounded-lg">
                        <span className="font-label-sm text-label-sm font-bold text-amber-900 block mb-1">
                          {t("pages.admin_matching_review.txt_17")}</span>
                        <div className="flex flex-wrap gap-1">
                          {unmatched.map((uItem, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[12px] font-semibold">
                              • {uItem}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
