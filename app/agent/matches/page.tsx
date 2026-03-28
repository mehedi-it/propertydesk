import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, isNull, inArray, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { matches, properties, categories } from "@/db/schema";
import { toPublic } from "@/lib/serializers/property";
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
  // Find properties submitted by this agent
  const agentProps = await db
    .select({ id: properties.id })
    .from(properties)
    .where(
      and(
        eq(properties.submitted_by_user_id, session.user.id),
        isNull(properties.deleted_at)
      )
    )
    .all();

  const propIds = agentProps.map((p) => p.id);

  let rawMatches: any[] = [];
  if (propIds.length > 0) {
    rawMatches = await db
      .select({
        match: matches,
        property: properties,
        category_name: categories.name_bn,
      })
      .from(matches)
      .innerJoin(properties, eq(matches.property_id, properties.id))
      .leftJoin(categories, eq(properties.category_id, categories.id))
      .where(
        and(
          inArray(matches.property_id, propIds),
          eq(matches.status, "approved"),
          isNull(matches.deleted_at),
          isNull(properties.deleted_at)
        )
      )
      .orderBy(desc(matches.score), desc(matches.created_at))
      .all();
  }

  const items = rawMatches.map((m) => {
    let matchedCriteria: string[] = [];
    try {
      matchedCriteria = JSON.parse(m.match.matched_json || "[]");
    } catch {}

    return {
      matchId: m.match.id,
      score: m.match.score,
      type: m.match.type,
      matchedCriteria,
      rawId: m.property.id,
      prop: toPublic(m.property, m.category_name || m.property.category),
    };
  });

  const totalMatches = items.length;
  const exactCount = items.filter((i) => i.type === "exact").length;
  const partialCount = items.filter((i) => i.type === "partial").length;

  return (
    <DashboardShell role="agent" title="Matches on My Listings">
      <div className="w-full bg-background px-gutter min-h-screen">
        <div className="flex flex-col w-full pb-12">
          {/* Statutory Warning Banners */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-sm mb-space-lg">
            <div className="bg-surface-container-low p-space-md rounded-DEFAULT flex items-start gap-space-sm">
              <span className="material-symbols-outlined text-secondary font-bold text-[22px] shrink-0 mt-0.5">
                verified_user
              </span>
              <div className="flex flex-col">
                <span className="font-label-lg text-on-surface flex items-center gap-space-xs font-bold">
                  {t("pages.agent_matches.txt_1")}<span className="font-label-sm text-outline px-1.5 py-0.5 bg-surface-container-highest rounded-DEFAULT">
                    Advisory Only
                  </span>
                </span>
                <p className="font-body-sm text-on-surface-variant mt-1 leading-relaxed">
                  {t("pages.agent_matches.txt_suggested_match_-_not_a_guaran")}</p>
              </div>
            </div>
            <div className="bg-surface-container p-space-md rounded-DEFAULT flex items-start gap-space-sm">
              <span className="material-symbols-outlined text-primary text-[22px] shrink-0 mt-0.5">lock</span>
              <div className="flex flex-col">
                <span className="font-label-lg text-on-surface flex items-center gap-space-xs font-bold">
                  {t("dashboard_extra.extra_134")}<span className="font-label-sm text-on-primary bg-primary px-1.5 py-0.5 rounded-DEFAULT">
                    Strict Protocol
                  </span>
                </span>
                <p className="font-body-sm text-on-surface-variant mt-1 leading-relaxed">
                  {t("pages.agent_matches.txt_4")}</p>
              </div>
            </div>
          </div>

          {/* Header Section */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg bg-surface-container-lowest p-space-lg rounded-DEFAULT shadow-sm">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs font-label-sm text-outline-variant mb-1">
                <span>{t("pages.admin_agents.txt_1")}</span>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span>{t("pages.agent_matches.txt_5")}</span>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-on-surface font-semibold">{t("pages.agent_matches.txt_6")}</span>
              </div>
              <h1 className="font-headline-lg text-primary tracking-tight font-bold">
                {t("pages.agent_matches.txt_matches_on_my_listings")}</h1>
              <p className="font-body-md text-on-surface-variant mt-0.5">
                {t("pages.agent_matches.txt_-")}</p>
            </div>
          </div>

          {/* KPI Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-space-md mb-space-lg">
            <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-label-sm uppercase tracking-wider text-outline font-bold">{t("pages.agent_matches.txt_8")}</span>
                <span className="material-symbols-outlined text-primary text-[20px]">hub</span>
              </div>
              <div className="mt-space-sm flex items-baseline gap-space-xs">
                <span className="font-headline-xl text-primary font-bold">
                  {totalMatches.toString().padStart(2, "0")}
                </span>
                <span className="font-label-md text-on-surface-variant">{t("pages.agent_matches.txt_9")}</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-label-sm uppercase tracking-wider text-outline font-bold">
                  {t("pages.agent_matches.txt_exact")}</span>
                <div className="w-2.5 h-2.5 rounded-full bg-[#1E8E5A]"></div>
              </div>
              <div className="mt-space-sm flex items-baseline gap-space-xs">
                <span className="font-headline-xl text-[#1E8E5A] font-bold">
                  {exactCount.toString().padStart(2, "0")}
                </span>
                <span className="font-label-md text-on-surface-variant">{t("pages.agent_matches.txt_11")}</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-DEFAULT shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span className="font-label-sm uppercase tracking-wider text-outline font-bold">
                  {t("pages.agent_matches.txt_partial")}</span>
                <div className="w-2.5 h-2.5 rounded-full bg-secondary-fixed-dim"></div>
              </div>
              <div className="mt-space-sm flex items-baseline gap-space-xs">
                <span className="font-headline-xl text-secondary font-bold">
                  {partialCount.toString().padStart(2, "0")}
                </span>
                <span className="font-label-md text-on-surface-variant">{t("pages.agent_matches.txt_11")}</span>
              </div>
            </div>
          </div>

          {/* Property Match Cards */}
          <div className="flex flex-col gap-space-md">
            {items.length === 0 ? (
              <div className="bg-surface-container-lowest p-space-xl rounded-xl text-center flex flex-col items-center justify-center gap-space-sm shadow-xs">
                <span className="material-symbols-outlined text-outline text-[48px]">hub</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {t("pages.agent_matches.txt_13")}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  {t("pages.agent_matches.txt_14")}</p>
                <Link
                  href="/agent/submit"
                  className="mt-space-xs inline-flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold"
                >
                  <span className="material-symbols-outlined text-[18px]">add_circle</span>
                  <span>{t("pages.agent_matches.txt_15")}</span>
                </Link>
              </div>
            ) : (
              items.map(({ matchId, score, type, matchedCriteria, prop, rawId }) => (
                <div
                  key={matchId}
                  className="bg-surface-container-lowest p-space-lg rounded-xl shadow-xs border-l-4 border-primary flex flex-col gap-space-md"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-numerical-data font-bold text-primary">{prop.display_id}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary font-label-sm text-label-sm font-semibold">
                        {type === "exact" ? "Exact Match" : "Partial Match"} • {score}%
                      </span>
                      <span className="font-label-sm text-secondary font-semibold bg-secondary-container/20 px-2 py-0.5 rounded">
                        Suggested match - not a guarantee
                      </span>
                    </div>
                    <span className="text-on-surface-variant text-label-sm font-label-sm">
                      {t("pages.agent_matches.txt_16")}</span>
                  </div>

                  <div>
                    <h3 className="font-headline-md text-headline-md font-bold text-primary">
                      {prop.title}
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {t("pages.agent_matches.txt_17")}{prop.area}, {prop.upazila} {t("pages.agent_matches.txt_18")}{formatSize(prop.size_value, prop.size_unit, lang)} (
                      {formatSize(prop.size_sqft, "sqft", lang)})</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-surface-container">
                    <div className="font-headline-md font-numerical-data font-bold text-primary">
                      {formatPrice(prop.asking_price, lang)}
                    </div>
                    <Link
                      href={`/properties/${rawId}`}
                      className="px-3.5 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md font-semibold"
                    >
                      {t("pages.agent_matches.txt_19")}</Link>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
