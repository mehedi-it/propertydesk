import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { eq, or, and, isNull, sql } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { buyerRequirements, matches } from "@/db/schema";
import { cancelRequirementAction } from "@/lib/actions/requirement";

export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  const { id } = await params;
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const req = await db
    .select()
    .from(buyerRequirements)
    .where(
      and(
        or(eq(buyerRequirements.id, id), eq(buyerRequirements.display_id, id)),
        isNull(buyerRequirements.deleted_at)
      )
    )
    .get();

  if (!req) {
    notFound();
  }

  // Owner or Admin check
  if (req.buyer_id !== session.user.id && session.user.role !== "admin") {
    redirect("/ui-states/access-denied");
  }

  let parsedAreas: string[] = [];
  try {
    parsedAreas = JSON.parse(req.areas || "[]");
  } catch {
    parsedAreas = [];
  }

  const matchRes = await db
    .select({ count: sql<number>`count(*)` })
    .from(matches)
    .where(
      and(
        eq(matches.requirement_id, req.id),
        eq(matches.status, "approved"),
        isNull(matches.deleted_at)
      )
    )
    .get();

  const matchCount = matchRes?.count || 0;

  return (
    <DashboardShell role="buyer" title="Requirement Details">
      <div className="bg-surface min-h-screen">
        <div className="w-full max-w-[1440px] mx-auto p-space-xl">
          <div className="flex flex-col w-full space-y-space-xl">
            {/* Top Navigation & Summary Actions Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div className="flex flex-col space-y-space-xs">
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                  <Link href="/buyer/requirements" className="hover:text-primary cursor-pointer transition-colors">
                    {t("pages.buyer_requirements_new.txt_1")}</Link>
                  <span>/</span>
                  <span className="text-on-surface font-semibold">{req.display_id}</span>
                </div>
                <div className="flex flex-wrap items-center gap-space-sm">
                  <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-bold">
                    {t("pages.buyer_requirements__id_.txt_1")}{req.display_id} — {req.category}
                  </h1>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide border ${
                      req.status === "active" || req.status === "approved"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : req.status === "pending_review"
                        ? "bg-amber-50 text-amber-800 border-amber-200"
                        : "bg-surface-container-high text-on-surface-variant border-outline/20"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        req.status === "active" || req.status === "approved"
                          ? "bg-emerald-600 animate-pulse"
                          : "bg-amber-500"
                      }`}
                    ></span>
                    {req.status === "active" || req.status === "approved"
                      ? "সক্রিয় (Active)"
                      : req.status === "pending_review"
                      ? "পর্যালোচনাধীন (Pending Review)"
                      : req.status === "rejected"
                      ? "বাতিল (Rejected)"
                      : req.status}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("pages.buyer_requirements__id_.txt_2")}{req.display_id}
                </p>
              </div>
              {/* Action Buttons */}
              <div className="flex items-center gap-space-sm shrink-0">
                <Link
                  href="/buyer/matches"
                  className="flex items-center gap-2 bg-primary text-on-primary hover:bg-primary-container px-space-md py-2.5 rounded-lg transition-colors font-label-md text-label-md shadow-sm font-semibold"
                >
                  <span className="material-symbols-outlined text-[18px]">join_inner</span>
                  <span>{t("pages.buyer_requirements__id_.txt_3")}{matchCount})</span>
                </Link>
                {req.status !== "cancelled" && (
                  <form action={cancelRequirementAction}>
                    <input type="hidden" name="id" value={req.id} />
                    <button
                      className="flex items-center gap-2 bg-surface-container-lowest text-error hover:bg-error-container/30 px-space-md py-2.5 rounded-lg transition-colors font-label-md text-label-md border border-error/30"
                      type="submit"
                    >
                      <span className="material-symbols-outlined text-[18px]">block</span>
                      <span>{t("pages.buyer_requirements.title_22")}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Section 1: Requirement Specification Summary Card */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
              <div className="px-space-lg py-space-md bg-surface-container-low flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-primary">rule_folder</span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {t("pages.buyer_requirements__id_.txt_4")}</h2>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-lowest px-2.5 py-1 rounded shadow-xs">
                  {t("pages.account_status.txt_5")}{req.status}
                </span>
              </div>
              <div className="p-space-lg grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-lg">
                <div className="flex flex-col p-space-md bg-surface-container-low/40 rounded-lg">
                  <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">{t("pages.buyer_requirements__id_.txt_5")}</span>
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">{req.category}</span>
                </div>
                <div className="flex flex-col p-space-md bg-surface-container-low/40 rounded-lg">
                  <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">{t("pages.buyer_requirements__id_.txt_6")}</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {req.size_min ? `${req.size_min} — ` : ""}
                    {req.size_max} {req.size_unit}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {req.size_max_sqft.toLocaleString()} {t("units.sqft")}</span>
                </div>
                <div className="flex flex-col p-space-md bg-surface-container-low/40 rounded-lg">
                  <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">{t("pages.buyer_requirements__id_.txt_7")}</span>
                  <span className="font-headline-sm text-headline-sm text-primary font-bold">
                    {t("pages.admin_deals.txt_6")}{req.budget_max.toLocaleString()}
                  </span>
                  {req.budget_min && (
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      {t("pages.buyer_requirements.txt_20")}{req.budget_min.toLocaleString()}
                    </span>
                  )}
                </div>
                <div className="flex flex-col p-space-md bg-surface-container-low/40 rounded-lg">
                  <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">
                    {t("pages.buyer_requirements__id_.txt_8")}</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {req.road_width_min ? `${req.road_width_min} ফুট` : "যেকোনো প্রশস্ততা"}
                  </span>
                </div>
                <div className="flex flex-col p-space-md bg-surface-container-low/40 rounded-lg lg:col-span-2">
                  <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">
                    {t("pages.buyer_requirements__id_.txt_priority_locations")}</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {parsedAreas.length === 0 ? (
                      <span className="text-body-sm text-on-surface-variant">{t("pages.buyer_requirements__id_.txt_10")}</span>
                    ) : (
                      parsedAreas.map((area, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-surface-container text-on-surface font-label-md text-label-md rounded">
                          {area}
                        </span>
                      ))
                    )}
                  </div>
                </div>
                <div className="flex flex-col p-space-md bg-surface-container-low/40 rounded-lg lg:col-span-2">
                  <span className="font-label-sm text-label-sm text-on-surface-variant mb-1">
                    {t("pages.buyer_requirements__id_.txt_11")}</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {new Date(req.created_at).toLocaleString("bn-BD")}
                  </span>
                </div>
              </div>
            </div>

            {/* Special Instructions (filtered for privacy) */}
            {req.comments && !req.comments.startsWith("PRIVATE-") && (
              <div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-2">
                <span className="font-label-md text-label-md text-primary font-bold">
                  {t("pages.buyer_requirements__id_.txt_12")}</span>
                <p className="font-body-md text-body-md text-on-surface leading-relaxed">{req.comments}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
