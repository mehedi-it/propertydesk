import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, isNull, inArray, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { matches, properties, categories, developerRequirements } from "@/db/schema";
import { toPublic } from "@/lib/serializers/property";
import { formatSize, formatPrice, toBengaliDigits } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const dReqs = await db
    .select()
    .from(developerRequirements)
    .where(
      and(
        eq(developerRequirements.developer_id, session.user.id),
        isNull(developerRequirements.deleted_at)
      )
    )
    .all();

  const reqIds = dReqs.map((r) => r.id);

  let rawMatches: any[] = [];
  if (reqIds.length > 0) {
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
          inArray(matches.requirement_id, reqIds),
          eq(matches.status, "approved"),
          isNull(matches.deleted_at),
          inArray(properties.status, ["active", "approved"]),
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

  return (
    <DashboardShell role="developer" title="Matched Land">
      <div className="w-full bg-surface-bright min-h-screen">
        <div className="w-full px-space-lg py-space-md">
          <div className="flex flex-col w-full space-y-space-md">
            {/* 1. Breadcrumb */}
            <nav className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
              <Link className="hover:text-primary transition-colors" href="/developer/requirements">
                {t("pages.admin_agents.txt_1")}</Link>
              <span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
              <span className="text-on-surface font-semibold">{t("pages.developer_matches.txt_matched_land_for_development")}</span>
            </nav>

            {/* 2. Institutional Top Alert / Statutory Banner */}
            <div className="relative overflow-hidden bg-primary-container text-surface-bright rounded-lg p-space-md shadow-sm">
              <div className="flex items-start gap-space-md">
                <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">verified_user</span>
                </div>
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center gap-space-sm flex-wrap">
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-container bg-primary/60 px-2 py-0.5 rounded">
                      {t("pages.developer_matches.txt_fiduciary_notice")}</span>
                    <span className="font-label-sm text-label-sm text-secondary-fixed font-bold">
                      Suggested match - not a guarantee
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-surface-bright leading-relaxed">
                    {t("pages.developer_matches.txt_suggested_match_-_not_a_guaran")}</p>
                </div>
              </div>
            </div>

            {/* 3. Header & Filter Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
              <div className="space-y-1">
                <div className="flex items-center gap-space-sm flex-wrap">
                  <h1 className="font-headline-lg text-headline-lg text-primary font-bold">
                    {t("pages.developer_matches.txt_4")}</h1>
                  <span className="text-outline-variant font-headline-sm text-headline-sm font-normal">|</span>
                  <span className="font-label-lg text-label-lg text-on-surface-variant font-medium">
                    Matched Land for Development
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {t("pages.developer_matches.txt_5")}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container font-label-md text-label-md text-primary font-bold">
                  {t("pages.admin_audit.txt_7")}{items.length} {t("pages.developer_matches.txt_6")}</span>
              </div>
            </div>

            {/* 4. Match List */}
            <div className="flex flex-col gap-space-md">
              {items.length === 0 ? (
                <div className="bg-surface-container-lowest p-space-xl rounded-xl text-center flex flex-col items-center justify-center gap-space-sm shadow-xs">
                  <span className="material-symbols-outlined text-outline text-[48px]">domain_disabled</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {t("pages.developer_matches.txt_7")}</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                    {t("pages.developer_matches.txt_8")}</p>
                  <Link
                    href="/developer/requirements"
                    className="mt-space-xs inline-flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold"
                  >
                    <span className="material-symbols-outlined text-[18px]">inventory_2</span>
                    <span>{t("pages.developer_matches.txt_9")}</span>
                  </Link>
                </div>
              ) : (
                items.map(({ matchId, score, type, matchedCriteria, prop, rawId }) => (
                  <article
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
                        {t("pages.developer_matches.txt_10")}</span>
                    </div>

                    <div>
                      <h3 className="font-headline-md text-headline-md font-bold text-primary">
                        <Link href={`/properties/${rawId}`} className="hover:underline">
                          {prop.title}
                        </Link>
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {t("pages.buyer_matches.txt_12")}{prop.area}, {prop.upazila}, {prop.district}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm p-space-sm rounded-xl bg-surface-container-low">
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developer_matches.txt_11")}</span>
                        <span className="font-headline-sm font-numerical-data font-bold text-primary">
                          {formatSize(prop.size_value, prop.size_unit, lang)}
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">
                          {formatSize(prop.size_sqft, "sqft", lang)}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developer_matches.txt_12")}</span>
                        <span className="font-body-lg font-bold text-on-surface">
                          {prop.road_width ? `${lang === "bn" ? toBengaliDigits(prop.road_width) : prop.road_width} ${lang === "en" ? "ft" : "ফুট"}` : "—"}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developer_matches.txt_13")}</span>
                        <span className="font-body-lg font-bold text-on-surface">
                          {prop.facing || "—"} {prop.corner ? (lang === "en" ? "(Corner)" : "(কর্নার)") : ""}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin_matching_review.txt_10")}</span>
                        <span className="font-headline-sm font-numerical-data font-bold text-primary">
                          {formatPrice(prop.asking_price, lang)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-surface-container">
                      <span className="text-on-surface-variant font-body-sm text-body-sm">
                        {t("pages.developer_matches.txt_-")}</span>
                      <Link
                        href={`/properties/${rawId}`}
                        className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md font-semibold transition-colors"
                      >
                        {t("pages.developer_matches.txt_15")}</Link>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
