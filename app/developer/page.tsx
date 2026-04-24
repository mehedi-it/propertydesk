import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ContactItem } from "@/components/ui/contact-item";
import { getContactSettings } from "@/lib/contact-settings";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const contact = await getContactSettings();

  return (
    <DashboardShell role="developer" title="Developer Overview">
      <div className="w-full  bg-surface-bright min-h-screen">
        <div className="w-full px-space-lg py-space-md"><div className="flex flex-col w-full">
{/* BREADCRUMB & CONTEXT PILL */}
<div className="flex items-center justify-between py-space-sm mb-space-sm">
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="hover:text-primary transition-colors cursor-pointer">{t("pages.admin_agents.txt_1")}</span>
<span className="text-outline-variant">/</span>
<span className="text-primary font-bold">{t("dashboard_extra.extra_163")}</span>
<span className="text-outline-variant">/</span>
<span className="text-outline">{t("pages.developer.txt_2")}</span>
</div>
<div className="hidden md:flex items-center gap-space-xs bg-surface-container-high px-space-sm py-1 rounded-full text-on-surface-variant font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
<span>{t("pages.developer.txt_ctg-dev-5501")}</span>
<span className="text-outline-variant mx-1">•</span>
<span className="text-secondary font-bold">REHAB #CTG-782</span>
</div>
</div>
{/* INSTITUTIONAL HERO HEADER */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm mb-space-lg relative overflow-hidden">
<div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-primary/5 via-secondary/5 to-transparent pointer-events-none"></div>
<div className="relative z-10 flex flex-col xl:flex-row xl:items-center justify-between gap-space-md">
<div className="space-y-space-xs max-w-3xl">
<div className="flex items-center gap-space-xs flex-wrap">
<span className="px-2 py-0.5 rounded bg-primary-container text-surface-bright font-label-sm text-label-sm tracking-wide">CDA &amp; REHAB VERIFIED</span>
<span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-semibold">{t("pages.developer.txt_4")}</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
          {t("pages.developer.txt_developer_overview")}</h1>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          {t("pages.developer.txt_jv")}</p>
</div>
<div className="flex items-center gap-space-sm flex-wrap shrink-0">
<button className="h-10 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg flex items-center gap-space-xs transition-colors">
<span className="material-symbols-outlined text-[18px] text-primary">sim_card_download</span>
<span>{t("pages.developer.txt_pdfcsv")}</span>
</button>
<button className="h-10 px-space-md rounded-lg bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-lg text-label-lg flex items-center gap-space-xs shadow-sm transition-colors">
<span className="material-symbols-outlined text-[20px]">add_circle</span>
<span>{t("pages.developer.txt_post_requirement")}</span>
</button>
</div>
</div>
</div>
{/* 4 EXECUTIVE KPI CARDS */}
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md mb-space-xl">
{/* KPI 1 */}
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider block">{t("pages.developer.txt_active_demands")}</span>
<div className="font-headline-xl text-headline-xl text-primary font-bold mt-1">{t("pages.admin.txt_39")}<span className="font-label-md text-label-md text-outline">{t("pages.admin_approvals.txt_9")}</span></div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[22px]">post_add</span>
</div>
</div>
<div className="mt-space-md pt-space-xs bg-surface-container-lowest flex flex-col gap-1">
<div className="flex justify-between items-center font-label-sm text-label-sm text-on-surface-variant">
<span>Residential JV: <strong>{t("pages.developer.txt_9")}</strong></span>
<span>Commercial JV: <strong>{t("pages.admin.txt_41")}</strong></span>
</div>
<div className="font-numerical-data text-body-sm text-secondary font-semibold">
          {t("pages.developer.txt_10")}</div>
</div>
</div>
{/* KPI 2 */}
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider block">{t("pages.developer.txt_matches")}</span>
<div className="font-headline-xl text-headline-xl text-primary font-bold mt-1">{t("pages.buyer.txt_16")}<span className="font-label-md text-label-md text-outline">{t("pages.admin_approvals.txt_9")}</span></div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[22px]">join_inner</span>
</div>
</div>
<div className="mt-space-md pt-space-xs bg-surface-container-lowest flex flex-col gap-1">
<div className="flex justify-between items-center font-label-sm text-label-sm text-on-surface-variant">
<span className="text-on-surface font-semibold">{t("pages.developer.txt_exact")}</span>
<span className="text-on-surface-variant">{t("pages.developer.txt_partial")}</span>
</div>
<div className="inline-flex items-center gap-1 font-label-sm text-[11px] text-error font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-error"></span>
<span>{t("pages.developer.txt_14")}</span>
</div>
</div>
</div>
{/* KPI 3 */}
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider block">{t("pages.developer.txt_in_negotiation")}</span>
<div className="font-headline-xl text-headline-xl text-primary font-bold mt-1">{t("pages.agent.txt_25")}<span className="font-label-md text-label-md text-outline">{t("pages.admin_approvals.txt_9")}</span></div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-on-tertiary-container">
<span className="material-symbols-outlined text-[22px]">pending_actions</span>
</div>
</div>
<div className="mt-space-md pt-space-xs bg-surface-container-lowest flex flex-col gap-1">
<div className="font-label-sm text-label-sm text-on-surface-variant truncate">
          {t("pages.developer.txt_prop-1088_prop-2045")}</div>
<div className="font-label-sm text-[11px] text-primary font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">gavel</span>
<span>{t("pages.developer.txt_17")}</span>
</div>
</div>
</div>
{/* KPI 4 */}
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm relative overflow-hidden flex flex-col justify-between">
<div className="flex items-start justify-between">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider block">{t("pages.developer.txt_deals_finalized")}</span>
<div className="font-headline-xl text-headline-xl text-primary font-bold mt-1">{t("pages.buyer.txt_13")}<span className="font-label-md text-label-md text-outline">{t("pages.admin_approvals.txt_9")}</span></div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[22px]">workspace_premium</span>
</div>
</div>
<div className="mt-space-md pt-space-xs bg-surface-container-lowest flex flex-col gap-1">
<div className="font-label-sm text-label-sm text-on-surface-variant truncate">
          {t("pages.developer.txt_19")}</div>
<div className="font-numerical-data text-body-sm text-on-surface font-semibold">
          {t("pages.developer.txt_20")}</div>
</div>
</div>
</div>
{/* MAIN 2-COLUMN SECTION (70% / 30%) */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mb-space-xl">
{/* LEFT COLUMN (70% = 8.4 cols approx -> 8 cols on lg, 8 on xl) */}
<div className="lg:col-span-8 flex flex-col gap-space-lg">
{/* SECTION: RECENT MATCHED LAND */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex flex-col sm:flex-row sm:items-center justify-between pb-space-md mb-space-md bg-surface-container-low/40 -mx-space-lg -mt-space-lg p-space-lg rounded-t-xl gap-space-xs">
<div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[22px]">radar</span>
<h2 className="font-headline-md text-headline-md text-primary font-bold">
                {t("pages.developer.txt_recent_matched_land")}</h2>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {t("pages.developer.txt_22")}</p>
</div>
<a className="font-label-sm text-label-sm text-secondary hover:text-primary font-bold flex items-center gap-0.5 shrink-0" href="#">
<span>{t("pages.developer.txt_23")}</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a></div>
{/* LISTING CARDS (TEXT-ONLY ARCHITECTURAL CARDS, NO LISTING PHOTOS) */}
<div className="space-y-space-md">
{/* MATCH 1: EXACT MATCH 96% */}
<div className="relative bg-surface rounded-lg p-space-md shadow-sm pl-space-lg overflow-hidden group hover:shadow-md transition-all">
{/* 5px Category Accent Stripe (Industrial/Developer Amber) */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-container"></div>
<div className="flex flex-col gap-space-sm">
<div className="flex flex-wrap items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-xs flex-wrap">
<span className="font-numerical-data text-body-sm text-outline font-semibold tracking-wider">PROP-1088</span>
<span className="text-outline-variant">•</span>
<span className="px-2 py-0.5 rounded-full bg-[#E8F8F0] text-[#1E8E5A] font-label-sm text-label-sm font-bold flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">check_circle</span>
<span>{t("dashboard_extra.extra_164")}</span>
</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-[11px]">{t("dashboard_extra.extra_165")}</span>
</div>
<div className="font-label-sm text-[11px] text-outline">{t("dashboard_extra.extra_166")}</div>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                  {t("pages.developer.txt_27")}</h3>
<div className="font-numerical-data text-body-sm text-on-surface-variant mt-0.5">
                  {t("pages.developer.txt_r-1")}</div>
</div>
{/* SPECIFICATION MATRIX */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm p-space-sm bg-surface-container-low rounded-lg font-label-sm text-label-sm">
<div>
<span className="text-on-surface-variant block text-[11px]">{t("pages.developer_matches.txt_12")}</span>
<span className="text-on-surface font-bold">{t("pages.developer.txt_29")}</span>
</div>
<div>
<span className="text-on-surface-variant block text-[11px]">{t("pages.developer.txt_30")}</span>
<span className="text-on-surface font-bold">{t("pages.developer.txt_31")}</span>
</div>
<div>
<span className="text-on-surface-variant block text-[11px]">{t("pages.admin_requirements_developer.txt_8")}</span>
<span className="text-secondary font-bold">{t("dashboard_extra.extra_167")}</span>
</div>
<div>
<span className="text-on-surface-variant block text-[11px]">{t("pages.developer.txt_33")}</span>
<span className="text-primary font-bold">{t("pages.developer.txt_34")}</span>
</div>
</div>
{/* CARD ACTIONS */}
<div className="flex items-center justify-between pt-space-xs flex-wrap gap-space-sm">
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="material-symbols-outlined text-secondary text-[16px]">verified</span>
<span>{t("pages.developer.txt_35")}</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="h-8 px-space-sm rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-colors">
                    {t("pages.developer.txt_track_deal")}</button>
<button className="h-8 px-space-md rounded bg-primary text-on-primary hover:bg-primary-container font-label-sm text-label-sm font-semibold transition-colors flex items-center gap-1">
<span>{t("pages.developer.txt_37")}</span>
<span className="material-symbols-outlined text-[16px]">open_in_new</span>
</button>
</div>
</div>
</div>
</div>
{/* MATCH 2: EXACT MATCH 92% */}
<div className="relative bg-surface rounded-lg p-space-md shadow-sm pl-space-lg overflow-hidden group hover:shadow-md transition-all">
{/* 5px Category Accent Stripe (Commercial Info Blue) */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#2F6FDE]"></div>
<div className="flex flex-col gap-space-sm">
<div className="flex flex-wrap items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-xs flex-wrap">
<span className="font-numerical-data text-body-sm text-outline font-semibold tracking-wider">PROP-2058</span>
<span className="text-outline-variant">•</span>
<span className="px-2 py-0.5 rounded-full bg-[#E8F8F0] text-[#1E8E5A] font-label-sm text-label-sm font-bold flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">check_circle</span>
<span>{t("pages.developer.txt_exact_match")}</span>
</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-[11px]">{t("pages.developer.txt_38")}</span>
</div>
<div className="font-label-sm text-[11px] text-outline">{t("pages.developer.txt_39")}</div>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                  {t("pages.developer.txt_40")}</h3>
<div className="font-numerical-data text-body-sm text-on-surface-variant mt-0.5">
                  {t("pages.developer.txt_far_85")}</div>
</div>
{/* SPECIFICATION MATRIX */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm p-space-sm bg-surface-container-low rounded-lg font-label-sm text-label-sm">
<div>
<span className="text-on-surface-variant block text-[11px]">{t("pages.developer_matches.txt_12")}</span>
<span className="text-on-surface font-bold">{t("pages.developer.txt_42")}</span>
</div>
<div>
<span className="text-on-surface-variant block text-[11px]">{t("pages.developer.txt_30")}</span>
<span className="text-on-surface font-bold">{t("pages.developer.txt_43")}</span>
</div>
<div>
<span className="text-on-surface-variant block text-[11px]">{t("pages.admin_requirements_developer.txt_8")}</span>
<span className="text-secondary font-bold">{t("pages.developer.txt_dev_owner")}</span>
</div>
<div>
<span className="text-on-surface-variant block text-[11px]">{t("pages.developer.txt_33")}</span>
<span className="text-primary font-bold">{t("pages.developer.txt_44")}</span>
</div>
</div>
{/* CARD ACTIONS */}
<div className="flex items-center justify-between pt-space-xs flex-wrap gap-space-sm">
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="material-symbols-outlined text-secondary text-[16px]">verified</span>
<span>{t("pages.developer.txt_45")}</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="h-8 px-space-sm rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-colors">
                    {t("pages.developer.txt_46")}</button>
<button className="h-8 px-space-md rounded bg-primary text-on-primary hover:bg-primary-container font-label-sm text-label-sm font-semibold transition-colors flex items-center gap-1">
<span>{t("pages.developer.txt_37")}</span>
<span className="material-symbols-outlined text-[16px]">open_in_new</span>
</button>
</div>
</div>
</div>
</div>
{/* MATCH 3: PARTIAL MATCH 79% */}
<div className="relative bg-surface rounded-lg p-space-md shadow-sm pl-space-lg overflow-hidden group hover:shadow-md transition-all">
{/* 5px Category Accent Stripe (Amber) */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#B87708]"></div>
<div className="flex flex-col gap-space-sm">
<div className="flex flex-wrap items-center justify-between gap-space-xs">
<div className="flex items-center gap-space-xs flex-wrap">
<span className="font-numerical-data text-body-sm text-outline font-semibold tracking-wider">PROP-2065</span>
<span className="text-outline-variant">•</span>
<span className="px-2 py-0.5 rounded-full bg-[#FEF7E8] text-[#B87708] font-label-sm text-label-sm font-bold flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">tune</span>
<span>{t("pages.developer.txt_partial_match")}</span>
</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-[11px]">{t("pages.developer.txt_48")}</span>
</div>
<div className="font-label-sm text-[11px] text-outline">{t("pages.developer.txt_49")}</div>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                  {t("pages.developer.txt_50")}</h3>
<div className="font-label-sm text-label-sm text-secondary bg-surface-container-low p-space-xs rounded mt-1 flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">info</span>
<span>{t("pages.developer.txt_51")}</span>
</div>
</div>
{/* CARD ACTIONS */}
<div className="flex items-center justify-between pt-space-xs flex-wrap gap-space-sm">
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developer.txt_52")}</span>
<div className="flex items-center gap-space-xs">
<button className="h-8 px-space-md rounded bg-surface-container-high hover:bg-surface-variant text-on-surface font-label-sm text-label-sm font-semibold transition-colors">
                    {t("pages.developer.txt_53")}</button>
</div>
</div>
</div>
</div>
</div>
</div>
{/* SECTION: ACTIVE JV PIPELINE & LEGAL SCREENING */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between pb-space-md mb-space-md">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[22px]">account_tree</span>
<h2 className="font-headline-md text-headline-md text-primary font-bold">
              {t("pages.developer.txt_active_jv_negotiations_amp_leg")}</h2>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm font-semibold">
            {t("pages.developer.txt_55")}</span>
</div>
<div className="space-y-space-md">
{/* PIPELINE ITEM 1 */}
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-space-sm">
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-xs">
<div>
<div className="flex items-center gap-space-xs">
<span className="font-headline-sm text-label-lg font-bold text-primary">{t("pages.developer.txt_prop-1088")}</span>
<span className="px-2 py-0.5 rounded-full bg-[#EBF3FD] text-[#2F6FDE] font-label-sm text-[11px] font-bold">Stage 3: CDA &amp; Title Audit Desk</span>
</div>
<div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {t("dashboard_extra.extra_168")}</div>
</div>
<div className="text-right">
<span className="font-label-sm text-label-sm text-on-surface-variant block">{t("pages.developer.txt_57")}</span>
<span className="font-numerical-data text-label-lg text-primary font-bold">{t("pages.developer.txt_58")}</span>
</div>
</div>
{/* Custom Clean Progress Track */}
<div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
<div className="bg-primary h-full rounded-full" style={{"width":"65%"}}></div>
</div>
<div className="flex items-center justify-between font-label-sm text-[11px] text-outline flex-wrap gap-1">
<span>{t("pages.developer.txt_59")}</span>
<span className="text-secondary font-semibold">{t("pages.developer.txt_60")}</span>
</div>
</div>
{/* PIPELINE ITEM 2 */}
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-space-sm">
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-xs">
<div>
<div className="flex items-center gap-space-xs">
<span className="font-headline-sm text-label-lg font-bold text-primary">{t("pages.developer.txt_prop-2045")}</span>
<span className="px-2 py-0.5 rounded-full bg-[#F3EDFD] text-[#7E3AF2] font-label-sm text-[11px] font-bold">Stage 4: LOI &amp; Signing Protocol Draft</span>
</div>
<div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  {t("pages.developer.txt_-")}</div>
</div>
<div className="text-right">
<span className="font-label-sm text-label-sm text-on-surface-variant block">{t("pages.developer.txt_57")}</span>
<span className="font-numerical-data text-label-lg text-primary font-bold">{t("pages.developer.txt_62")}</span>
</div>
</div>
{/* Custom Clean Progress Track */}
<div className="w-full bg-surface-container-highest h-2 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full" style={{"width":"85%"}}></div>
</div>
<div className="flex items-center justify-between font-label-sm text-[11px] text-outline flex-wrap gap-1">
<span>{t("pages.developer.txt_63")}</span>
<span className="text-secondary font-semibold">{t("pages.developer.txt_64")}</span>
</div>
</div>
</div>
</div>
</div>
{/* RIGHT COLUMN (30% = 4 cols) */}
<div className="lg:col-span-4 flex flex-col gap-space-lg">
{/* INSTITUTIONAL VERIFICATION SHIELD */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center gap-space-xs mb-space-md">
<span className="material-symbols-outlined text-secondary text-[24px]">verified_user</span>
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">
            {t("pages.developer.txt_65")}</h2>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low mb-space-md">
<div className="flex items-center gap-space-sm mb-space-xs">
<div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-bold text-headline-sm shrink-0">
              {t("pages.developer.txt_66")}</div>
<div>
<div className="font-label-lg text-label-lg font-bold text-primary">{t("pages.developer.txt_2")}</div>
<div className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developer.txt_67")}</div>
</div>
</div>
<div className="mt-space-sm pt-space-xs space-y-1.5 font-label-sm text-label-sm">
<div className="flex items-center justify-between">
<span className="text-on-surface-variant">{t("pages.developer.txt_rehab")}</span>
<span className="text-primary font-bold">{t("pages.developer.txt_ctg-782_-")}</span>
</div>
<div className="flex items-center justify-between">
<span className="text-on-surface-variant">{t("pages.developer.txt_cda")}</span>
<span className="text-[#1E8E5A] font-bold">{t("pages.developer.txt_71")}</span>
</div>
<div className="flex items-center justify-between">
<span className="text-on-surface-variant">{t("pages.developer.txt_72")}</span>
<span className="text-primary font-bold">{t("pages.developer.txt_73")}</span>
</div>
<div className="flex items-center justify-between">
<span className="text-on-surface-variant">{t("pages.developer.txt_74")}</span>
<span className="text-primary font-bold">{t("pages.developer.txt_75")}</span>
</div>
</div>
</div>
<div className="p-space-sm rounded bg-surface-container-highest/40 flex items-center gap-space-xs text-on-surface-variant font-label-sm text-[11px]">
<span className="material-symbols-outlined text-secondary text-[18px]">security</span>
<span>{t("pages.developer.txt_76")}</span>
</div>
</div>
{/* RECENT ACTIVITY FEED */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[20px]">notifications_active</span>
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">
              {t("pages.developer.txt_77")}</h2>
</div>
<span className="w-2 h-2 rounded-full bg-error"></span>
</div>
<div className="space-y-space-md">
{/* ALERT 1 */}
<div className="flex items-start gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary shrink-0 mt-0.5">
<span className="material-symbols-outlined text-[16px]">file_open</span>
</div>
<div>
<p className="font-body-sm text-body-sm text-on-surface leading-snug">
<strong>PROP-1088</strong> {t("pages.developer.txt_78")}</p>
<span className="font-label-sm text-[11px] text-outline mt-1 block">{t("pages.developer.txt_79")}</span>
</div>
</div>
{/* ALERT 2 */}
<div className="flex items-start gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-secondary shrink-0 mt-0.5">
<span className="material-symbols-outlined text-[16px]">bolt</span>
</div>
<div>
<p className="font-body-sm text-body-sm text-on-surface leading-snug">
                {t("pages.developer.txt_80")}<strong>DREQ-31</strong> {t("pages.developer.txt_81")}</p>
<span className="font-label-sm text-[11px] text-outline mt-1 block">{t("pages.developer.txt_82")}</span>
</div>
</div>
{/* ALERT 3 */}
<div className="flex items-start gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-tertiary-container shrink-0 mt-0.5">
<span className="material-symbols-outlined text-[16px]">local_gas_station</span>
</div>
<div>
<p className="font-body-sm text-body-sm text-on-surface leading-snug">
                {t("pages.developer.txt_83")}</p>
<span className="font-label-sm text-[11px] text-outline mt-1 block">{t("pages.developer.txt_bst")}</span>
</div>
</div>
</div>
</div>
{/* CHATTOGRAM ADVISORY DESK SUPPORT */}
<div className="bg-primary-container text-surface-bright rounded-xl p-space-lg shadow-sm relative overflow-hidden">
<div className="relative z-10 space-y-space-sm">
<div className="flex items-center gap-space-xs text-secondary-fixed">
<span className="material-symbols-outlined text-[20px]">support_agent</span>
<span className="font-label-lg text-label-lg font-bold">{t("pages.developer.txt_84")}</span>
</div>
<p className="font-body-sm text-body-sm text-surface-variant">
            {t("pages.developer.txt_85")}</p>
<div className="p-space-sm bg-primary/60 rounded-lg">
<div className="font-label-sm text-[11px] text-outline-variant uppercase">{t("pages.developer.txt_86")}</div>
<div className="mt-0.5">
  <ContactItem
    type="phone"
    value={contact.phone}
    iconClassName="text-[18px] text-surface-bright"
    textClassName="font-numerical-data text-headline-sm font-bold text-surface-bright"
  />
</div>
<div className="font-label-sm text-[11px] text-secondary-fixed mt-0.5">
              {t("pages.developer.txt_87")}</div>
</div>
<button className="w-full h-9 rounded bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold transition-colors">
            {t("pages.developer.txt_request_callback")}</button>
</div>
</div>
</div>
</div>
{/* INSTITUTIONAL COMPLIANCE FOOTER NOTE */}
<div className="p-space-md rounded-xl bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm flex flex-col md:flex-row items-center justify-between gap-space-sm shadow-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">info</span>
<span><strong>{t("pages.developer.txt_89")}</strong> {t("pages.developer.txt_suggested_match_-_not_a_guaran")}</span>
</div>
<div className="shrink-0 flex items-center gap-space-xs font-numerical-data text-[12px] text-outline">
<span>{t("pages.developer.txt_ctg-dev-5501-audit-24")}</span>
</div>
</div>
</div></div>
      </div>
    </DashboardShell>
  );
}
