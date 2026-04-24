import { getLang, getT } from "@/lib/i18n/server";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession, requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { developerProfiles, auditLogs } from "@/db/schema";
import { MediaField } from "@/components/common/media-field";

async function developerUpdateProfileAction(formData: FormData) {
  "use server";
  const user = await requireRole("developer");
  const db = await getDb();
  const notes = String(formData.get("notes") || "");
  const topic = String(formData.get("topic") || "সাধারণ তথ্য হালনাগাদ");

  const now = Date.now();
  await db.insert(auditLogs).values({
    id: `audit_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: user.id,
    action: "DEVELOPER_PROFILE_UPDATE_REQUEST",
    record_type: "user",
    record_id: user.id,
    updated_value: JSON.stringify({ topic, notes }),
    created_at: now,
    updated_at: now,
  });

  revalidatePath("/developer/profile");
}

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }

  const db = await getDb();
  const devProfile = await db
    .select()
    .from(developerProfiles)
    .where(eq(developerProfiles.user_id, session.user.id))
    .get();

  const companyName = devProfile?.company_name || session.user.name || "কর্ণফুলী ডেভেলপার্স লিঃ";
  const mobile = session.user.mobile;
  return (
    <DashboardShell role="developer" title="Developer Profile">
      <div className="w-full  bg-surface-bright min-h-screen">
        <div className="w-full px-space-lg py-space-md"><div className="flex flex-col w-full space-y-space-lg">
{/* BREADCRUMB & METRICS ROW */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
<nav className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
<a className="hover:text-primary-container transition-colors" href="#">{t("pages.admin_agents.txt_1")}</a><span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
<a className="hover:text-primary-container transition-colors" href="#">{t("pages.developer_profile.txt_1")}</a><span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
<span className="text-on-surface font-semibold">{t("pages.developer_profile.txt_developer_profile")}</span>
</nav>
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
<span>{t("dashboard_extra.extra_169")}</span>
<span className="text-outline-variant">|</span>
<span className="font-numerical-data text-numerical-data">ID: DEV-CTG-782</span>
</div>
</div>
{/* INSTITUTIONAL HERO HEADER CARD */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg relative overflow-hidden">
<div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-gradient-to-br from-primary-fixed/30 to-secondary-fixed/20 blur-2xl pointer-events-none"></div>
<div className="flex flex-col xl:flex-row xl:items-center justify-between gap-space-lg relative z-10">
<div className="flex items-start gap-space-md">
<div className="relative shrink-0">
<div className="w-16 h-16 rounded-xl bg-primary-container text-surface-bright flex items-center justify-center font-headline-lg text-headline-lg font-bold shadow-md">
            {t("pages.developer.txt_66")}</div>
<div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center shadow-sm" title="Tier-1 Fiduciary Entity">
<span className="material-symbols-outlined text-[15px]" style={{"fontVariationSettings":"'FILL' 1"}}>shield</span>
</div>
</div>
<div className="space-y-1">
<div className="flex flex-wrap items-center gap-space-xs">
<h1 className="font-headline-lg text-headline-lg font-bold text-on-surface">
              {t("pages.developer_profile.txt_4")}</h1>
<span className="text-outline font-label-md text-label-md">(Developer Corporate Profile)</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
            {t("dashboard_extra.extra_170")}</p>
</div>
</div>
<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm shrink-0">
<div className="flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-emerald-50 text-emerald-800 border-0 shadow-sm font-label-md text-label-md font-semibold">
<span className="material-symbols-outlined text-[18px] text-emerald-600" style={{"fontVariationSettings":"'FILL' 1"}}>verified</span>
<span>{t("pages.developer_profile.txt_approved_corporate_developer_-")}</span>
</div>
<button className="flex items-center justify-center gap-space-xs px-space-md py-2.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-primary-container font-label-md text-label-md font-semibold transition-all" id="btn-export-dossier">
<span className="material-symbols-outlined text-[18px]">download_for_offline</span>
<span>{t("pages.developer_profile.txt_pdf")}</span>
</button>
</div>
</div>
</section>
{/* 2-COLUMN MAIN CONTENT */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
{/* LEFT COLUMN (65% -> 8 Cols) */}
<div className="lg:col-span-8 space-y-space-lg">
{/* 1. COMPANY IDENTITY */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
<div className="px-space-lg py-space-md bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary-container text-[20px]">corporate_fare</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              {t("pages.developer_profile.txt_7")}<span className="font-label-md text-label-md text-outline font-normal">(Company Identity)</span>
</h2>
</div>
<span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-label-sm text-label-sm font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.developer_profile.txt_8")}</span>
</div>
<div className="p-space-lg space-y-space-md">
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_company_registered_name")}</label>
<div className="px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-label-lg text-label-lg font-semibold flex items-center justify-between">
<span>{t("pages.admin.txt_73")}</span>
<span className="material-symbols-outlined text-emerald-600 text-[18px]">verified</span>
</div>
<p className="font-body-sm text-body-sm text-outline mt-1 font-numerical-data">Karnaphuli Developers Ltd.</p>
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_brand_trade_name")}</label>
<div className="px-3.5 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-lg text-label-lg shadow-sm">
                Karnaphuli Properties &amp; Holdings
              </div>
<p className="font-body-sm text-body-sm text-outline mt-1">{t("dashboard_extra.extra_171")}</p>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_authorized_signatory")}</label>
<div className="px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-label-lg text-label-lg font-semibold flex items-center justify-between">
<span>{t("pages.developer_profile.txt_arif_rahman")}</span>
<span className="material-symbols-outlined text-emerald-600 text-[18px]">badge</span>
</div>
<p className="font-body-sm text-body-sm text-outline mt-1">{t("pages.developer_profile.txt_13")}</p>
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_designation")}</label>
<div className="px-3.5 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-lg text-label-lg shadow-sm">
                {t("pages.developer_profile.txt_managing_director")}</div>
<p className="font-body-sm text-body-sm text-outline mt-1">{t("pages.developer_profile.txt_jv")}</p>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_official_mobile_otp")}</label>
<div className="px-3.5 py-2.5 rounded-lg bg-surface-container-low text-on-surface font-numerical-data text-numerical-data font-semibold flex items-center justify-between">
<span>+880 1819-550123</span>
<span className="inline-flex items-center gap-1 font-label-sm text-[11px] text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
<span className="material-symbols-outlined text-[12px]">check_circle</span> {t("pages.developer_profile.txt_otp")}</span>
</div>
<p className="font-body-sm text-body-sm text-outline mt-1">{t("pages.developer_profile.txt_19")}</p>
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_official_email")}</label>
<div className="px-3.5 py-2.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-lg text-label-lg shadow-sm flex items-center justify-between">
<span className="font-numerical-data text-numerical-data font-medium">arif.rahman@karnaphuli-dev.com</span>
<span className="material-symbols-outlined text-primary-container text-[18px]">mail</span>
</div>
<p className="font-body-sm text-body-sm text-outline mt-1">{t("pages.developer_profile.txt_google_workspace")}</p>
</div>
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_registered_office_address")}</label>
<div className="p-3.5 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md flex items-start gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">location_on</span>
<div>
<p className="font-semibold text-on-surface">{t("dashboard_extra.extra_172")}</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">Level 7, CDA Annex Building, Kotwali / Agrabad Commercial Area, Chattogram-4000, Bangladesh.</p>
</div>
</div>
</div>
</div>
</section>
{/* 2. LICENSES & ACCREDITATIONS */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
<div className="px-space-lg py-space-md bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary-container text-[20px]">verified_user</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              {t("pages.developer_profile.txt_23")}<span className="font-label-md text-label-md text-outline font-normal">(Licenses &amp; Accreditations)</span>
</h2>
</div>
<span className="px-2 py-0.5 rounded bg-secondary-container/30 text-secondary-fixed-dim font-label-sm text-label-sm font-semibold">
            {t("pages.developer_profile.txt_24")}</span>
</div>
<div className="p-space-lg space-y-space-md">
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
{/* REHAB */}
<div className="p-space-md rounded-lg bg-surface-container-low/70 shadow-sm relative">
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.developer_profile.txt_rehab_membership")}</span>
<div className="font-numerical-data text-headline-sm font-bold text-on-surface mt-1">REHAB-CTG-782</div>
</div>
<span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-label-sm text-[11px] font-bold">
                  ACTIVE &amp; VERIFIED
                </span>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>{t("pages.developer_profile.txt_26")}</span>
<span className="text-secondary font-medium">{t("pages.developer_profile.txt_27")}</span>
</div>
</div>
{/* CDA */}
<div className="p-space-md rounded-lg bg-surface-container-low/70 shadow-sm relative">
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.developer_profile.txt_cda_reg_no")}</span>
<div className="font-numerical-data text-headline-sm font-bold text-on-surface mt-1">CDA/DEV/2018-094</div>
</div>
<span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-label-sm text-[11px] font-bold">
                  VALID TILL 2026
                </span>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>{t("pages.developer_profile.txt_29")}</span>
<span className="text-secondary font-medium">{t("pages.developer_profile.txt_30")}</span>
</div>
</div>
{/* TRADE LICENSE */}
<div className="p-space-md rounded-lg bg-surface-container-low/70 shadow-sm">
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.developer_profile.txt_trade_license")}</span>
<div className="font-numerical-data text-numerical-data font-bold text-on-surface mt-1">TRAD/DSCC/019284/2023</div>
</div>
<span className="px-1.5 py-0.5 rounded bg-surface-container-highest text-on-surface-variant font-label-sm text-[11px]">
                  {t("pages.developer_profile.txt_32")}</span>
</div>
<div className="mt-space-sm pt-space-xs text-on-surface-variant font-body-sm text-body-sm">
                {t("dashboard_extra.extra_173")}</div>
</div>
{/* TIN / TAX CLEARANCE */}
<div className="p-space-md rounded-lg bg-surface-container-low/70 shadow-sm">
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("dashboard_extra.extra_174")}</span>
<div className="font-numerical-data text-numerical-data font-bold text-on-surface mt-1">e-TIN: 481928374910</div>
</div>
<span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-label-sm text-[11px] font-bold">
                  {t("pages.developer_profile.txt_33")}</span>
</div>
<div className="mt-space-sm pt-space-xs text-on-surface-variant font-body-sm text-body-sm">
                {t("pages.developer_profile.txt_-_-")}</div>
</div>
</div>
{/* RJSC Incorporation Single Wide Box */}
<div className="p-space-md rounded-lg bg-surface-container-high/40 flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary-container text-[24px]">account_balance</span>
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.developer_profile.txt_rjsc_registrar")}</div>
<div className="font-numerical-data text-headline-sm font-bold text-primary-container">{t("pages.developer_profile.txt_c-984122012")}</div>
</div>
</div>
<div className="text-left sm:text-right">
<div className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_profile.txt_37")}</div>
<div className="font-label-sm text-label-sm text-outline">{t("pages.developer_profile.txt_38")}</div>
</div>
</div>
</div>
</section>
{/* 3. TRACK RECORD & PORTFOLIO */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
<div className="px-space-lg py-space-md bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary-container text-[20px]">apartment</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
              {t("pages.developer_profile.txt_39")}<span className="font-label-md text-label-md text-outline font-normal">(Track Record &amp; Experience)</span>
</h2>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developer_profile.txt_-")}</span>
</div>
<div className="p-space-lg space-y-space-md">
{/* Metric KPI Grid */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<div className="p-space-md rounded-lg bg-surface-container-low">
<div className="flex items-center justify-between text-on-surface-variant">
<span className="font-label-sm text-label-sm uppercase">{t("pages.developer_profile.txt_40")}</span>
<span className="material-symbols-outlined text-secondary text-[20px]">history_edu</span>
</div>
<div className="font-headline-xl text-headline-xl font-bold text-on-surface mt-2 font-numerical-data">
                {t("pages.developer_profile.txt_41")}</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Fourteen Years in Chattogram Metro</p>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low">
<div className="flex items-center justify-between text-on-surface-variant">
<span className="font-label-sm text-label-sm uppercase">{t("pages.developer_profile.txt_42")}</span>
<span className="material-symbols-outlined text-emerald-600 text-[20px]">task_alt</span>
</div>
<div className="font-headline-xl text-headline-xl font-bold text-on-surface mt-2 font-numerical-data">
                {t("pages.developer_profile.txt_43")}</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.developer_profile.txt_44")}</p>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low">
<div className="flex items-center justify-between text-on-surface-variant">
<span className="font-label-sm text-label-sm uppercase">{t("pages.developer_profile.txt_45")}</span>
<span className="material-symbols-outlined text-primary-container text-[20px]">construction</span>
</div>
<div className="font-headline-xl text-headline-xl font-bold text-on-surface mt-2 font-numerical-data">
                {t("pages.developer_profile.txt_46")}</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.developer_profile.txt_47")}</p>
</div>
</div>
{/* Description Box */}
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1.5">{t("pages.developer_profile.txt_corporate_overview")}</label>
<div className="p-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md leading-relaxed">
              {t("pages.developer_profile.txt_bnbc_jv_-")}</div>
</div>
{/* Ongoing Projects Mini-Bento */}
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">{t("pages.developer_profile.txt_50")}</div>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
<div className="p-3 rounded-lg bg-surface-container-lowest shadow-sm">
<div className="flex items-center gap-1 font-label-md text-label-md font-bold text-on-surface">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                  {t("pages.developer_profile.txt_51")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{t("pages.developer_profile.txt_g14")}</div>
<div className="font-label-sm text-label-sm text-secondary font-medium mt-1 font-numerical-data">{t("pages.developer_profile.txt_53")}</div>
</div>
<div className="p-3 rounded-lg bg-surface-container-lowest shadow-sm">
<div className="flex items-center gap-1 font-label-md text-label-md font-bold text-on-surface">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                  {t("pages.developer_profile.txt_54")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{t("pages.developer_profile.txt_g12")}</div>
<div className="font-label-sm text-label-sm text-secondary font-medium mt-1 font-numerical-data">{t("pages.developer_profile.txt_56")}</div>
</div>
<div className="p-3 rounded-lg bg-surface-container-lowest shadow-sm">
<div className="flex items-center gap-1 font-label-md text-label-md font-bold text-on-surface">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                  {t("pages.developer_profile.txt_57")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{t("pages.developer_profile.txt_58")}</div>
<div className="font-label-sm text-label-sm text-secondary font-medium mt-1 font-numerical-data">{t("pages.developer_profile.txt_59")}</div>
</div>
</div>
</div>
</div>
</section>
</div>
{/* RIGHT COLUMN (35% -> 4 Cols) */}
<div className="lg:col-span-4 space-y-space-lg">
{/* a. ACCOUNT APPROVAL & AUDIT BADGES */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
<div className="p-space-lg bg-primary-container text-surface-bright">
<div className="flex items-center justify-between">
<span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-bold">
              {t("pages.developer_profile.txt_60")}</span>
<span className="material-symbols-outlined text-secondary-fixed-dim text-[24px]">verified</span>
</div>
<div className="mt-3">
<div className="font-headline-sm text-headline-sm font-bold">Tier-1 Corporate Status</div>
<p className="font-body-sm text-body-sm text-surface-variant mt-0.5">PropertyDesk Institutional Exchange Certified</p>
</div>
</div>
<div className="p-space-lg space-y-space-md">
<div className="space-y-space-sm text-on-surface font-body-sm text-body-sm">
<div className="flex items-start justify-between gap-space-xs">
<span className="text-on-surface-variant font-label-md text-label-md">{t("pages.developer_profile.txt_61")}</span>
<span className="text-right font-medium">Master Super Admin (PropertyDesk Compliance Wing)</span>
</div>
<div className="flex items-center justify-between gap-space-xs">
<span className="text-on-surface-variant font-label-md text-label-md">{t("pages.developer_profile.txt_62")}</span>
<span className="font-numerical-data text-numerical-data font-semibold">15 January 2024</span>
</div>
<div className="flex items-start justify-between gap-space-xs">
<span className="text-on-surface-variant font-label-md text-label-md">{t("pages.developer_profile.txt_63")}</span>
<span className="text-right font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                Level-3 Fiduciary Access
              </span>
</div>
</div>
{/* Inline Visual: Institutional Trust Rating Ring */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center gap-space-md">
<div className="relative w-14 h-14 shrink-0">
<svg className="w-14 h-14 -rotate-90" viewBox="0 0 36 36">
<path className="text-surface-variant" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.5" />
<path className="text-secondary-container" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="98, 100" strokeLinecap="round" strokeWidth="3.5" />
</svg>
<div className="absolute inset-0 flex items-center justify-center font-numerical-data text-label-sm font-bold text-on-surface">
                98%
              </div>
</div>
<div>
<div className="font-label-md text-label-md font-bold text-on-surface">{t("pages.developer_profile.txt_trust_index")}</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_profile.txt_65")}</p>
</div>
</div>
</div>
</section>
{/* b. SECURITY & AUTHENTICATION */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg space-y-space-md">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary-container text-[20px]">encrypted</span>
<h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface">
            {t("pages.buyer_profile.txt_60")}</h3>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low space-y-space-sm">
<div className="flex items-center justify-between">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.developer_profile.txt_-_6-digit_pin")}</span>
<div className="font-numerical-data text-headline-md font-bold tracking-widest text-on-surface mt-0.5">••••••</div>
</div>
<span className="px-2 py-0.5 rounded bg-primary-container text-surface-bright font-label-sm text-[11px] font-semibold">{t("pages.developer_profile.txt_67")}</span>
</div>
<button className="w-full py-2 px-space-md rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-primary-container font-label-md text-label-md font-semibold transition-colors flex items-center justify-center gap-1" id="btn-change-pin-modal">
<span className="material-symbols-outlined text-[16px]">key</span>
            {t("pages.developer_profile.txt_change_pin")}</button>
</div>
<div className="space-y-1">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.developer_profile.txt_active_node")}</span>
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center gap-space-sm">
<span className="material-symbols-outlined text-outline text-[20px]">laptop_mac</span>
<div className="min-w-0 flex-1">
<div className="font-label-md text-label-md font-semibold text-on-surface truncate">Chattogram Corporate Mac Node</div>
<div className="font-numerical-data text-body-sm text-on-surface-variant">IP: 103.205.112.42 (Agrabad Fiber)</div>
</div>
<span className="w-2 h-2 rounded-full bg-emerald-500"></span>
</div>
</div>
</section>
{/* c. NOTIFICATION DELIVERY PREFERENCES */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg space-y-space-md">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary-container text-[20px]">notifications_active</span>
<h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface">
            {t("pages.developer_profile.txt_70")}</h3>
</div>
<div className="space-y-space-sm">
{/* Toggle 1 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between gap-space-sm">
<div>
<div className="font-label-md text-label-md font-semibold text-on-surface">{t("pages.developer_profile.txt_71")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_profile.txt_72")}</div>
</div>
<button aria-checked="true" className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full bg-primary-container p-0.5 transition-colors duration-200 ease-in-out" role="switch" type="button">
<span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-bright shadow-sm ring-0 transition duration-200 ease-in-out"></span>
</button>
</div>
{/* Toggle 2 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between gap-space-sm">
<div>
<div className="font-label-md text-label-md font-semibold text-on-surface">{t("pages.developer_profile.txt_73")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_profile.txt_74")}</div>
</div>
<button aria-checked="true" className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full bg-primary-container p-0.5 transition-colors duration-200 ease-in-out" role="switch" type="button">
<span className="translate-x-5 pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-bright shadow-sm ring-0 transition duration-200 ease-in-out"></span>
</button>
</div>
</div>
</section>
{/* d. ATTACHED VERIFICATION DOSSIER */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg space-y-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary-container text-[20px]">folder_special</span>
<h3 className="font-headline-sm text-headline-sm font-semibold text-on-surface">
              {t("pages.developer_profile.txt_75")}</h3>
</div>
<span className="font-label-sm text-label-sm text-outline">{t("pages.developer_profile.txt_76")}</span>
</div>
<div className="space-y-space-xs">
{/* File 1 */}
<div className="p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between">
<div className="flex items-center gap-space-xs min-w-0">
<span className="material-symbols-outlined text-error text-[24px]">picture_as_pdf</span>
<div className="truncate">
<div className="font-label-md text-label-md font-semibold text-on-surface truncate">REHAB_Membership_CTG782.pdf</div>
<div className="font-label-sm text-[10px] text-outline font-numerical-data">{t("pages.developer_profile.txt_18_mb")}</div>
</div>
</div>
<button className="p-1 rounded text-primary-container hover:bg-surface-container-highest" title={t("pages.developer_profile.title_78")}>
<span className="material-symbols-outlined text-[18px]">download</span>
</button>
</div>
{/* File 2 */}
<div className="p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between">
<div className="flex items-center gap-space-xs min-w-0">
<span className="material-symbols-outlined text-error text-[24px]">picture_as_pdf</span>
<div className="truncate">
<div className="font-label-md text-label-md font-semibold text-on-surface truncate">CDA_Developer_Cert_2018.pdf</div>
<div className="font-label-sm text-[10px] text-outline font-numerical-data">{t("pages.developer_profile.txt_24_mb")}</div>
</div>
</div>
<button className="p-1 rounded text-primary-container hover:bg-surface-container-highest" title={t("pages.developer_profile.title_78")}>
<span className="material-symbols-outlined text-[18px]">download</span>
</button>
</div>
{/* File 3 */}
<div className="p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-center justify-between">
<div className="flex items-center gap-space-xs min-w-0">
<span className="material-symbols-outlined text-error text-[24px]">picture_as_pdf</span>
<div className="truncate">
<div className="font-label-md text-label-md font-semibold text-on-surface truncate">RJSC_Articles_Memorandum.pdf</div>
<div className="font-label-sm text-[10px] text-outline font-numerical-data">{t("pages.developer_profile.txt_41_mb")}</div>
</div>
</div>
<button className="p-1 rounded text-primary-container hover:bg-surface-container-highest" title={t("pages.developer_profile.title_78")}>
<span className="material-symbols-outlined text-[18px]">download</span>
</button>
</div>
</div>
</section>
</div>
</div>
{/* BOTTOM ACTIONS & AUDIT NOTICE */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md text-on-surface-variant font-body-sm text-body-sm">
<div className="w-10 h-10 rounded-full bg-secondary-container/20 text-on-secondary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[22px]">policy</span>
</div>
<div>
<div className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_profile.txt_compliance_notice")}</div>
<p>{t("pages.developer_profile.txt_82")}</p>
</div>
</div>
<div className="flex items-center gap-space-sm w-full md:w-auto shrink-0 justify-end">
<button className="flex-1 md:flex-none px-space-lg py-2.5 rounded-lg bg-primary-container hover:bg-primary text-surface-bright font-label-lg text-label-lg font-bold shadow-sm transition-colors flex items-center justify-center gap-space-xs" id="btn-request-update">
<span className="material-symbols-outlined text-[20px]">edit_document</span>
<span>{t("pages.developer_profile.txt_request_update")}</span>
</button>
</div>
</section>
{/* MODAL: REQUEST PROFILE UPDATE */}
<div className="hidden fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-space-md" id="modal-update">
<div className="bg-surface-container-lowest rounded-xl shadow-2xl max-w-xl w-full p-space-lg space-y-space-md relative">
<div className="flex items-center justify-between pb-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary-container text-[24px]">rate_review</span>
<h3 className="font-headline-md text-headline-md font-bold text-on-surface">{t("pages.developer_profile.txt_84")}</h3>
</div>
<button className="p-1 rounded text-outline hover:text-on-surface" id="btn-close-update">
<span className="material-symbols-outlined">close</span>
</button>
</div>
<p className="font-body-md text-body-md text-on-surface-variant">
        {t("pages.developer_profile.txt_85")}</p>
<form action={developerUpdateProfileAction} className="space-y-space-md">
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_86")}</label>
<select name="topic" className="w-full h-10 px-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none">
<option>{t("pages.developer_profile.txt_87")}</option>
<option>{t("pages.developer_profile.txt_88")}</option>
<option>{t("pages.developer_profile.txt_89")}</option>
<option>{t("pages.developer_profile.txt_90")}</option>
</select>
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_91")}</label>
<textarea name="notes" required className="w-full p-3 rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none" placeholder={t("pages.developer_profile.placeholder_92")} rows={3}></textarea>
</div>
<div>
<label className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-1">{t("pages.developer_profile.txt_pdf_scan")}</label>
<MediaField
  name="media_ids"
  labelBn="ডকুমেন্ট বা ছবি মিডিয়া লাইব্রেরি থেকে নির্বাচন/আপলোড করুন"
  labelEn="Select or Upload Supporting Documents from Media Library"
  multiple={true}
/>



</div>
<div className="flex items-center justify-end gap-space-sm pt-space-xs">
<button className="px-space-md py-2 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md" id="btn-cancel-update" type="button">
            {t("status.cancelled")}</button>
<button className="px-space-md py-2 rounded-lg bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md font-bold" type="submit">
            {t("pages.developer_profile.txt_submit_request")}</button>
</div>
</form>
</div>
</div>
{/* TOAST NOTIFICATION CONTAINER */}
<div className="fixed bottom-6 right-6 z-50 pointer-events-none flex flex-col gap-2" id="toast-container"></div>
</div>
</div>
      </div>
    </DashboardShell>
  );
}
