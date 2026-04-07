import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq, isNull, inArray, desc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { matches, properties, categories, buyerRequirements } from "@/db/schema";
import { toPublic } from "@/lib/serializers/property";
import { formatPrice, formatSize, toBengaliDigits } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const bReqs = await db
    .select()
    .from(buyerRequirements)
    .where(
      and(
        eq(buyerRequirements.buyer_id, session.user.id),
        isNull(buyerRequirements.deleted_at)
      )
    )
    .all();

  const reqIds = bReqs.map((r) => r.id);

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

  const exactCount = items.filter((i) => i.type === "exact").length;
  const partialCount = items.filter((i) => i.type === "partial").length;

  return (
    <DashboardShell role="buyer" title="Matched Properties">
      <div className="bg-surface w-full px-space-lg py-space-lg">
        <div className="flex flex-col w-full">
          {/* Statutory Regulatory & Algorithmic Disclaimer Banner */}
          <section className="mb-space-lg">
            <div className="bg-surface-container-high rounded-xl p-space-md shadow-sm relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md pl-space-xs">
                <div className="flex items-start gap-space-sm max-w-4xl">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-lowest flex items-center justify-center text-secondary shrink-0 shadow-xs mt-0.5">
                    <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      gavel
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-space-xs flex-wrap">
                      <span className="font-label-lg text-label-lg text-on-surface font-bold">
                        {t("pages.agent_matches.txt_1")}</span>
                      <span className="font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-surface-container-lowest text-secondary font-bold">
                        Suggested match - not a guarantee
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                      {t("pages.buyer_matches.txt_suggested_match_-_not_a_guaran")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-space-xs shrink-0 self-end md:self-center">
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">{t("pages.buyer_matches.txt_2")}</span>
                  <span className="material-symbols-outlined text-secondary text-[18px]">verified_user</span>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Filter Pill Bar */}
          <section className="mb-space-lg flex flex-col gap-space-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-primary text-[20px]">filter_alt</span>
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.buyer_matches.txt_3")}</h2>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  {t("pages.admin_audit.txt_36")}{items.length} {t("pages.buyer_matches.txt_4")}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-label-sm text-label-sm bg-surface-container px-2.5 py-1 rounded-full text-primary font-semibold">
                  {t("pages.buyer_matches.txt_5")}{exactCount} {t("pages.admin_approvals.txt_9")}</span>
                <span className="font-label-sm text-label-sm bg-surface-container px-2.5 py-1 rounded-full text-secondary font-semibold">
                  {t("pages.buyer_matches.txt_6")}{partialCount} {t("pages.admin_approvals.txt_9")}</span>
              </div>
            </div>
          </section>

          {/* Main Results Column */}
          <div className="flex flex-col gap-space-lg">
            {items.length === 0 ? (
              <div className="bg-surface-container-lowest p-space-xl rounded-xl text-center flex flex-col items-center justify-center gap-space-sm shadow-xs">
                <span className="material-symbols-outlined text-outline text-[48px]">join_inner</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  {t("pages.buyer_matches.txt_7")}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  {t("pages.buyer_matches.txt_8")}</p>
                <Link
                  href="/buyer/requirements"
                  className="mt-space-xs inline-flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold"
                >
                  <span className="material-symbols-outlined text-[18px]">fact_check</span>
                  <span>{t("pages.buyer_matches.txt_9")}</span>
                </Link>
              </div>
            ) : (
              items.map(({ matchId, score, type, matchedCriteria, prop, rawId }) => (
                <article
                  key={matchId}
                  className="relative bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden transition-all hover:shadow-md"
                >
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                      type === "exact" ? "bg-primary" : "bg-secondary"
                    }`}
                  ></div>
                  <div className="p-space-md md:p-space-lg pl-space-md md:pl-space-lg flex flex-col gap-space-md">
                    {/* Header Area */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-sm">
                      <div className="flex items-center gap-space-xs flex-wrap">
                        <span className="font-label-sm text-label-sm px-2.5 py-0.5 rounded-full bg-surface-container-high text-primary font-bold inline-flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                          <span>
                            {type === "exact" ? "Exact Match" : "Partial Match"} {score}{t("pages.buyer_matches.txt_10")}</span>
                        </span>
                        <span className="font-label-md text-label-md font-numerical-data text-primary font-semibold px-2 py-0.5 bg-surface-container rounded">
                          {prop.display_id}
                        </span>
                        <span className="font-label-sm text-label-sm text-secondary font-bold px-2 py-0.5 bg-secondary-container/20 rounded">
                          Suggested match - not a guarantee
                        </span>
                      </div>
                      <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
                        <span>{t("pages.buyer_matches.txt_11")}</span>
                      </div>
                    </div>

                    {/* Listing Structured Title */}
                    <div className="flex flex-col gap-1">
                      <h3 className="font-headline-md text-headline-md text-primary font-bold">
                        <Link href={`/properties/${rawId}`} className="hover:underline">
                          {prop.title}
                        </Link>
                      </h3>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        {t("pages.buyer_matches.txt_12")}{prop.area}, {prop.upazila}, {prop.district}।
                      </span>
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm p-space-sm rounded-xl bg-surface-container-low">
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          {t("pages.buyer_matches.txt_13")}</span>
                        <span className="font-headline-sm text-headline-sm font-bold text-primary font-numerical-data">
                          {formatPrice(prop.asking_price, lang)}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin_matching.txt_21")}</span>
                        <span className="font-body-lg text-body-lg font-bold text-on-surface font-numerical-data">
                          {formatSize(prop.size_value, prop.size_unit, lang)}
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">
                          {formatSize(prop.size_sqft, "sqft", lang)}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_matches.txt_14")}</span>
                        <span className="font-body-lg text-body-lg font-bold text-on-surface">
                          {prop.road_width ? `${lang === "bn" ? toBengaliDigits(prop.road_width) : prop.road_width} ${lang === "en" ? "ft" : "ফুট"}` : "—"}
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_matches.txt_15")}</span>
                        <span className="font-body-lg text-body-lg font-bold text-on-surface">
                          {prop.facing || "—"} {prop.corner ? "(কর্নার প্লট)" : ""}
                        </span>
                      </div>
                    </div>

                    {/* Match Criteria Chips */}
                    {matchedCriteria.length > 0 && (
                      <div className="flex flex-col gap-1.5 pt-1">
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-wider">
                          {t("pages.buyer_matches.txt_16")}</span>
                        <div className="flex items-center gap-space-xs flex-wrap">
                          {matchedCriteria.map((c, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[12px] font-semibold flex items-center gap-1"
                            >
                              <span className="material-symbols-outlined text-[13px]">check</span>
                              <span>{c}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Bottom Action Strip */}
                    <div className="flex items-center justify-between pt-space-xs border-t border-surface-container">
                      <div className="text-on-surface-variant font-body-sm text-body-sm">
                        {t("pages.buyer_matches.txt_-")}</div>
                      <div className="flex items-center gap-space-xs">
                        <Link
                          href={`/buyer/visits?new=1&property_id=${rawId}`}
                          className="px-4 py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary font-label-md text-label-md font-semibold transition-colors flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                          <span>{t("pages.admin_sms_settings.txt_28")}</span>
                        </Link>
                        <Link
                          href={`/properties/${rawId}`}
                          className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md font-semibold transition-colors"
                        >
                          {t("common.viewDetails")}</Link>
                      </div>
                    </div>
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
