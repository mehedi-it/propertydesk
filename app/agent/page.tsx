import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { ContactItem } from "@/components/ui/contact-item";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="agent" title="Agent Overview">
      <div className="w-full  bg-background px-gutter min-h-screen">
        <div className="flex flex-col w-full">
{/* Top Operational Alert / Notice Bar */}
<div className="bg-primary text-on-primary px-space-md py-space-xs rounded-lg flex items-center justify-between shadow-sm mb-space-md">
<div className="flex items-center gap-space-sm min-w-0">
<span className="material-symbols-outlined text-secondary-container text-[20px] shrink-0">verified_user</span>
<p className="font-body-sm text-surface-container-highest truncate">
<span className="font-label-md text-on-primary">{t("pages.agent.txt_1")}</span> 
        {t("pages.agent.txt_cda")}</p>
</div>
<div className="flex items-center gap-space-xs shrink-0 text-surface-variant font-label-sm">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span>
<span>{t("pages.agent.txt_live")}</span>
</div>
</div>
{/* Executive Header Section */}
<header className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md pb-space-lg">
<div className="flex flex-col gap-1 min-w-0">
{/* Breadcrumb */}
<nav className="flex items-center gap-space-xs text-on-surface-variant font-label-sm">
<a className="hover:text-primary transition-colors" href="#">{t("pages.agent.txt_dashboard")}</a><span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-primary font-semibold">{t("pages.agent.txt_agent_overview")}</span>
</nav>
{/* Welcome Lockup */}
<div className="flex flex-wrap items-baseline gap-x-space-sm gap-y-1 mt-1">
<h1 className="font-headline-lg text-primary tracking-tight">
          {t("pages.agent.txt_6")}</h1>
<span className="font-body-md text-on-surface-variant">
          {t("pages.agent.txt_epic_properties_ltd")}</span>
</div>
{/* Institutional Badges */}
<div className="flex flex-wrap items-center gap-space-xs pt-1">
<span className="inline-flex items-center gap-1 bg-surface-container-lowest text-primary px-2.5 py-0.5 rounded-full font-label-sm shadow-sm">
<span className="material-symbols-outlined text-secondary-container text-[15px]">verified</span>
          {t("pages.agent.txt_approved_agent")}</span>
<span className="inline-flex items-center gap-1 bg-surface-container-lowest text-on-surface-variant px-2.5 py-0.5 rounded-full font-label-sm shadow-sm">
<span className="font-numerical-data text-primary">UID: CTG-AGT-7709</span>
</span>
<span className="inline-flex items-center gap-1 bg-primary text-on-primary px-2.5 py-0.5 rounded-full font-label-sm">
<span className="material-symbols-outlined text-[14px] text-secondary-fixed">share_location</span>
          {t("pages.agent.txt_9")}</span>
</div>
</div>
{/* Quick Action Controls */}
<div className="flex items-center gap-space-sm shrink-0 self-start lg:self-auto">
<button className="inline-flex items-center gap-1.5 px-space-md py-2 bg-surface-container-lowest hover:bg-surface-container text-primary font-label-md rounded-lg shadow-sm transition-colors" type="button">
<span className="material-symbols-outlined text-[18px]">file_download</span>
<span>{t("pages.agent.txt_export")}</span>
</button>
<a className="inline-flex items-center gap-2 px-space-lg py-2 bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-container font-label-md rounded-lg shadow-sm transition-all transform active:scale-95 font-bold" href="#">
<span className="material-symbols-outlined text-[20px]">add_circle</span>
<span>{t("pages.agent.txt_11")}</span>
</a></div>
</header>
{/* 6 Core KPI Metric Cards */}
<section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-space-sm mb-space-xl">
{/* Card 1: Total Posts */}
<div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
<span className="font-label-sm uppercase tracking-wider">{t("pages.admin.txt_8")}</span>
<span className="material-symbols-outlined text-[20px] text-outline">real_estate_agent</span>
</div>
<div>
<div className="font-headline-xl text-primary font-numerical-data leading-none">{t("pages.agent.txt_12")}</div>
<p className="font-body-sm text-on-surface-variant mt-1">{t("pages.agent.txt_13")}</p>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between font-label-sm text-outline">
<span>{t("pages.agent.txt_14")}</span>
<span className="text-primary font-semibold">{t("pages.agent.txt_15")}</span>
</div>
</div>
{/* Card 2: Approved & Live */}
<div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
<span className="font-label-sm uppercase tracking-wider">{t("pages.agent.txt_16")}</span>
<span className="material-symbols-outlined text-[20px] text-secondary-container">check_circle</span>
</div>
<div>
<div className="font-headline-xl text-primary font-numerical-data leading-none">{t("pages.admin.txt_14")}</div>
<p className="font-body-sm text-on-surface-variant mt-1">{t("pages.agent.txt_17")}</p>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between font-label-sm text-outline">
<span>{t("pages.agent.txt_18")}</span>
<span className="text-primary font-semibold">{t("pages.agent.txt_19")}</span>
</div>
</div>
{/* Card 3: Pending Approval */}
<div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
<span className="font-label-sm uppercase tracking-wider">{t("pages.agent.txt_20")}</span>
<span className="material-symbols-outlined text-[20px] text-secondary">pending_actions</span>
</div>
<div>
<div className="font-headline-xl text-secondary font-numerical-data leading-none">{t("pages.admin.txt_39")}</div>
<p className="font-body-sm text-on-surface-variant mt-1">{t("pages.agent.txt_21")}</p>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between font-label-sm text-outline">
<span>{t("pages.agent.txt_22")}</span>
<span className="text-secondary font-semibold">{t("pages.agent.txt_23")}</span>
</div>
</div>
{/* Card 4: Sold / Closed */}
<div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
<span className="font-label-sm uppercase tracking-wider">{t("pages.agent.txt_24")}</span>
<span className="material-symbols-outlined text-[20px] text-primary">handshake</span>
</div>
<div>
<div className="font-headline-xl text-primary font-numerical-data leading-none">{t("pages.agent.txt_25")}</div>
<p className="font-body-sm text-on-surface-variant mt-1">{t("pages.agent.txt_26")}</p>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between font-label-sm text-outline">
<span>{t("pages.agent.txt_27")}</span>
<span className="text-primary font-semibold">{t("pages.agent.txt_28")}</span>
</div>
</div>
{/* Card 5: Matches on My Listings */}
<div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
<span className="font-label-sm uppercase tracking-wider">{t("pages.agent.txt_29")}</span>
<span className="material-symbols-outlined text-[20px] text-primary">hub</span>
</div>
<div>
<div className="font-headline-xl text-primary font-numerical-data leading-none">{t("pages.admin.txt_37")}</div>
<p className="font-body-sm text-on-surface-variant mt-1">{t("pages.agent.txt_30")}</p>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between font-label-sm text-outline">
<span>{t("pages.agent.txt_31")}</span>
<span className="bg-secondary-container text-on-secondary-container px-1 rounded font-bold">{t("pages.agent.txt_32")}</span>
</div>
</div>
{/* Card 6: Upcoming Site Visits */}
<div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col justify-between relative overflow-hidden group hover:shadow-md transition-shadow">
<div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
<span className="font-label-sm uppercase tracking-wider">{t("pages.agent.txt_33")}</span>
<span className="material-symbols-outlined text-[20px] text-primary">pin_drop</span>
</div>
<div>
<div className="font-headline-xl text-primary font-numerical-data leading-none">{t("pages.agent.txt_25")}</div>
<p className="font-body-sm text-on-surface-variant mt-1">{t("pages.agent.txt_34")}</p>
</div>
<div className="mt-space-sm pt-space-xs flex items-center justify-between font-label-sm text-outline">
<span>{t("pages.agent.txt_35")}</span>
<span className="text-primary font-semibold">{t("pages.agent.txt_am")}</span>
</div>
</div>
</section>
{/* Two-Column Main Operations Feed */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter mb-space-xl">
{/* LEFT COLUMN (Main Data Ledger & Actions ~65%) */}
<div className="lg:col-span-8 flex flex-col gap-space-lg min-w-0">
{/* Section: Recent Listing Activity & Audit Table */}
<section className="bg-surface-container-lowest rounded-lg shadow-sm p-space-md flex flex-col">
<div className="flex flex-col sm:flex-row sm:items-center justify-between pb-space-md gap-space-xs">
<div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[20px]">assignment_turned_in</span>
<h2 className="font-headline-md text-primary tracking-tight">
                {t("pages.agent.txt_37")}</h2>
</div>
<p className="font-body-sm text-on-surface-variant mt-0.5">
              Recent Listing Activity &amp; Audit Updates across Chattogram Port and Urban Hubs
            </p>
</div>
<div className="flex items-center gap-space-xs">
<span className="bg-surface-container-low px-2 py-1 rounded text-primary font-label-sm font-numerical-data">
              {t("pages.agent.txt_38")}</span>
<a className="text-primary hover:underline font-label-sm flex items-center" href="#">
              {t("pages.agent.txt_39")}<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a></div>
</div>
{/* Property Text-Only Cards (NO Images Policy) */}
<div className="flex flex-col gap-space-sm">
{/* Property 1: PROP-1024 */}
<article className="relative bg-surface-container-low/60 hover:bg-surface-container-low rounded-DEFAULT p-space-md transition-colors overflow-hidden flex flex-col gap-space-sm">
{/* Institutional Vertical Stripe (Deep Navy: Industrial/Port/Commercial) */}
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-primary"></div>
<div className="flex flex-wrap items-start justify-between gap-space-xs pl-space-xs">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-numerical-data text-primary font-bold">PROP-1024</span>
<span className="text-outline-variant">•</span>
<span className="font-label-sm text-on-surface-variant">{t("pages.agent.txt_40")}</span>
<span className="text-outline-variant">•</span>
<span className="bg-surface-container-lowest text-primary px-2 py-0.2 rounded font-label-sm font-semibold">{t("pages.agent.txt_commercial_land")}</span>
</div>
<h3 className="font-headline-sm text-primary mt-1">
                  {t("pages.agent.txt_agrabad_commercial_area")}</h3>
<span className="font-body-sm text-on-surface-variant mt-0.5">
                  {t("pages.agent.txt_43")}<strong className="text-on-surface font-semibold">EPIC Properties Ltd.</strong> {t("pages.agent.txt_44")}</span>
</div>
<div className="flex flex-col items-end gap-1">
<span className="inline-flex items-center gap-1 bg-[#E8F8F0] text-[#1E8E5A] px-2.5 py-0.5 rounded-full font-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-[#1E8E5A]"></span>
                  {t("pages.admin_properties_new.txt_active")}</span>
<span className="font-label-sm text-primary bg-secondary-container/30 px-2 py-0.5 rounded font-numerical-data">
                  {t("pages.agent.txt_45")}</span>
</div>
</div>
{/* Metrics and Pricing Row */}
<div className="bg-surface-container-lowest p-space-sm rounded flex flex-wrap items-center justify-between gap-space-md ml-space-xs">
<div className="flex items-center gap-space-lg">
<div>
<span className="font-label-sm text-on-surface-variant block">{t("pages.agent.txt_46")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.admin.txt_54")}</span>
</div>
<div>
<span className="font-label-sm text-on-surface-variant block">{t("pages.agent.txt_47")}</span>
<span className="font-numerical-data text-on-surface font-semibold">{t("pages.agent.txt_48")}</span>
</div>
<div>
<span className="font-label-sm text-on-surface-variant block">{t("pages.agent.txt_49")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.admin.txt_64")}</span>
</div>
</div>
<div className="flex items-center gap-space-xs">
<a className="inline-flex items-center gap-1 bg-primary text-on-primary hover:bg-primary-container px-space-sm py-1.5 rounded-DEFAULT font-label-sm transition-colors" href="#">
<span className="material-symbols-outlined text-[16px]">compare_arrows</span>
<span>{t("pages.agent.txt_50")}</span>
</a><button className="inline-flex items-center gap-1 bg-surface-container hover:bg-surface-container-high text-primary px-space-sm py-1.5 rounded-DEFAULT font-label-sm transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">visibility</span>
<span>{t("pages.agent.txt_51")}</span>
</button>
</div>
</div>
</article>
{/* Property 2: PROP-2088 */}
<article className="relative bg-surface-container-low/60 hover:bg-surface-container-low rounded-DEFAULT p-space-md transition-colors overflow-hidden flex flex-col gap-space-sm">
{/* Institutional Vertical Stripe (Amber: Developer Residential) */}
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-secondary-container"></div>
<div className="flex flex-wrap items-start justify-between gap-space-xs pl-space-xs">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-numerical-data text-primary font-bold">PROP-2088</span>
<span className="text-outline-variant">•</span>
<span className="font-label-sm text-on-surface-variant">{t("pages.agent.txt_52")}</span>
<span className="text-outline-variant">•</span>
<span className="bg-surface-container-lowest text-primary px-2 py-0.2 rounded font-label-sm font-semibold">{t("pages.agent.txt_luxury_apartment")}</span>
</div>
<h3 className="font-headline-sm text-primary mt-1">
                  {t("pages.agent.txt_khulshi_ra")}</h3>
<span className="font-body-sm text-on-surface-variant mt-0.5">
                  {t("pages.agent.txt_43")}<strong className="text-on-surface font-semibold">EPIC Properties Ltd.</strong> {t("dashboard_extra.extra_135")}</span>
</div>
<div className="flex flex-col items-end gap-1">
<span className="inline-flex items-center gap-1 bg-[#FEF7E8] text-[#B87708] px-2.5 py-0.5 rounded-full font-label-sm font-semibold">
<span className="material-symbols-outlined text-[14px]">hourglass_top</span>
                  {t("pages.agent.txt_pending_approval")}</span>
<span className="font-label-sm text-on-surface-variant">
                  {t("pages.agent.txt_57")}</span>
</div>
</div>
{/* Metrics and Pricing Row */}
<div className="bg-surface-container-lowest p-space-sm rounded flex flex-wrap items-center justify-between gap-space-md ml-space-xs">
<div className="flex items-center gap-space-lg">
<div>
<span className="font-label-sm text-on-surface-variant block">{t("pages.agent.txt_58")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.agent.txt_59")}</span>
</div>
<div>
<span className="font-label-sm text-on-surface-variant block">{t("pages.agent.txt_60")}</span>
<span className="font-numerical-data text-on-surface font-semibold">{t("pages.agent.txt_61")}</span>
</div>
<div>
<span className="font-label-sm text-on-surface-variant block">{t("pages.agent.txt_62")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.agent.txt_63")}</span>
</div>
</div>
<div className="flex items-center gap-space-xs">
<span className="font-body-sm text-on-surface-variant italic">
                  {t("pages.agent.txt_64")}</span>
<button className="inline-flex items-center gap-1 bg-surface-container hover:bg-surface-container-high text-primary px-space-sm py-1.5 rounded-DEFAULT font-label-sm transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">file_open</span>
<span>{t("pages.agent.txt_65")}</span>
</button>
</div>
</div>
</article>
{/* Property 3: PROP-2049 */}
<article className="relative bg-surface-container-low/60 hover:bg-surface-container-low rounded-DEFAULT p-space-md transition-colors overflow-hidden flex flex-col gap-space-sm">
{/* Institutional Vertical Stripe (Error Red: Correction Needed) */}
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-error"></div>
<div className="flex flex-wrap items-start justify-between gap-space-xs pl-space-xs">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-numerical-data text-primary font-bold">PROP-2049</span>
<span className="text-outline-variant">•</span>
<span className="font-label-sm text-on-surface-variant">{t("pages.agent.txt_66")}</span>
<span className="text-outline-variant">•</span>
<span className="bg-surface-container-lowest text-primary px-2 py-0.2 rounded font-label-sm font-semibold">{t("pages.agent.txt_commercial_space")}</span>
</div>
<h3 className="font-headline-sm text-primary mt-1">
                  {t("pages.agent.txt_gec_circle")}</h3>
<span className="font-body-sm text-on-surface-variant mt-0.5">
                  {t("dashboard_extra.extra_136")}<strong className="text-on-surface font-semibold">CPDL</strong> {t("pages.agent.txt_69")}</span>
</div>
<div className="flex flex-col items-end gap-1">
<span className="inline-flex items-center gap-1 bg-[#FCE8E8] text-[#9B1C1C] px-2.5 py-0.5 rounded-full font-label-sm font-semibold">
<span className="material-symbols-outlined text-[14px]">error</span>
                  {t("pages.agent.txt_correction_requested")}</span>
<span className="font-label-sm text-error font-medium">{t("pages.agent.txt_71")}</span>
</div>
</div>
{/* Admin Scrutiny Audit Flag */}
<div className="bg-error-container/30 rounded p-space-sm ml-space-xs flex items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-error text-[18px]">announcement</span>
<p className="font-body-sm text-on-surface">
<strong className="font-semibold text-error">{t("pages.agent.txt_72")}</strong> {t("dashboard_extra.extra_137")}</p>
</div>
<button className="shrink-0 inline-flex items-center gap-1 bg-error text-on-error hover:bg-[#9B1C1C] px-space-sm py-1 rounded font-label-sm transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">edit_document</span>
<span>{t("pages.agent.txt_73")}</span>
</button>
</div>
</article>
{/* Property 4: PROP-1018 */}
<article className="relative bg-surface-container-low/40 rounded-DEFAULT p-space-md overflow-hidden flex flex-col gap-space-sm opacity-90">
{/* Institutional Vertical Stripe (Purple: Closed Deal) */}
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-[#7E3AF2]"></div>
<div className="flex flex-wrap items-start justify-between gap-space-xs pl-space-xs">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-numerical-data text-primary font-bold">PROP-1018</span>
<span className="text-outline-variant">•</span>
<span className="font-label-sm text-on-surface-variant">{t("pages.agent.txt_74")}</span>
<span className="text-outline-variant">•</span>
<span className="bg-surface-container-lowest text-primary px-2 py-0.2 rounded font-label-sm font-semibold">{t("pages.agent.txt_residential_land")}</span>
</div>
<h3 className="font-headline-sm text-primary mt-1">
                  {t("pages.agent.txt_panchlaish_ra")}</h3>
<span className="font-body-sm text-on-surface-variant mt-0.5">
                  {t("dashboard_extra.extra_136")}<strong className="text-on-surface font-semibold">BTI (Building Technology &amp; Ideas)</strong> {t("pages.agent.txt_77")}</span>
</div>
<div className="flex flex-col items-end gap-1">
<span className="inline-flex items-center gap-1 bg-[#F3EDFD] text-[#7E3AF2] px-2.5 py-0.5 rounded-full font-label-sm font-semibold">
<span className="material-symbols-outlined text-[14px]">done_all</span>
                  {t("pages.agent.txt_soldclosed")}</span>
<span className="font-label-sm text-on-surface-variant font-numerical-data">{t("pages.agent.txt_79")}</span>
</div>
</div>
{/* Settlement Row */}
<div className="bg-surface-container-lowest p-space-sm rounded flex flex-wrap items-center justify-between gap-space-md ml-space-xs">
<div className="flex items-center gap-space-lg">
<div>
<span className="font-label-sm text-on-surface-variant block">{t("pages.agent.txt_80")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.agent.txt_81")}</span>
</div>
<div>
<span className="font-label-sm text-on-surface-variant block">{t("pages.agent.txt_82")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.admin.txt_90")}</span>
</div>
<div>
<span className="font-label-sm text-on-surface-variant block">{t("pages.agent.txt_83")}</span>
<span className="font-label-sm text-[#1E8E5A] font-semibold">{t("pages.agent.txt_-_closed_won")}</span>
</div>
</div>
<button className="inline-flex items-center gap-1 bg-surface-container-low hover:bg-surface-container text-on-surface-variant px-space-sm py-1.5 rounded-DEFAULT font-label-sm transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">receipt_long</span>
<span>{t("pages.agent.txt_85")}</span>
</button>
</div>
</article>
</div>
</section>
{/* Section: Upcoming Assigned Site Inspection preview */}
<section className="bg-surface-container-lowest rounded-lg shadow-sm p-space-md">
<div className="flex items-center justify-between pb-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[20px]">calendar_month</span>
<h2 className="font-headline-md text-primary tracking-tight">
              {t("pages.agent.txt_upcoming_representative_inspec")}</h2>
</div>
<a className="text-primary hover:underline font-label-sm flex items-center" href="#">
            {t("pages.agent.txt_87")}<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a></div>
{/* Inspection Dispatch Card */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
<div className="flex items-start gap-space-md min-w-0">
<div className="w-12 h-12 rounded-lg bg-primary text-on-primary flex flex-col items-center justify-center shrink-0">
<span className="font-label-sm text-secondary-fixed uppercase leading-none">{t("pages.agent.txt_35")}</span>
<span className="font-headline-sm font-bold font-numerical-data leading-none mt-1">{t("pages.agent.txt_88")}</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-space-xs flex-wrap">
<span className="bg-[#EBF3FD] text-[#2F6FDE] font-label-sm px-2 py-0.5 rounded-full font-semibold">
                  {t("pages.agent.txt_89")}</span>
<span className="font-numerical-data text-on-surface-variant font-label-sm">
                  {t("dashboard_extra.extra_138")}</span>
</div>
<h4 className="font-label-lg text-primary mt-1 font-bold">
                {t("dashboard_extra.extra_139")}</h4>
<p className="font-body-sm text-on-surface-variant mt-0.5">
                {t("pages.agent.txt_91")}</p>
</div>
</div>
<div className="flex items-center gap-space-xs shrink-0 w-full md:w-auto justify-end">
<button className="inline-flex items-center gap-1 bg-surface-container-lowest hover:bg-surface-container text-on-surface font-label-sm px-space-md py-2 rounded-lg shadow-sm transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">map</span>
<span>{t("pages.agent.txt_92")}</span>
</button>
<button className="inline-flex items-center gap-1 bg-primary hover:bg-primary-container text-on-primary font-label-sm px-space-md py-2 rounded-lg shadow-sm transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">check_box</span>
<span>{t("pages.agent.txt_93")}</span>
</button>
</div>
</div>
</section>
</div>
{/* RIGHT COLUMN (Side Panels ~35%) */}
<div className="lg:col-span-4 flex flex-col gap-space-lg min-w-0">
{/* Institutional Framework & Independent Agency Policy Notice */}
<section className="bg-primary text-on-primary rounded-lg shadow-sm p-space-md flex flex-col gap-space-sm relative overflow-hidden">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary-container text-[22px]">policy</span>
<h3 className="font-label-lg text-on-primary font-bold">
            {t("pages.agent.txt_94")}</h3>
</div>
<p className="font-body-sm text-surface-container-highest leading-relaxed">
          {t("pages.agent.txt_propertydesk")}<span className="text-secondary-fixed font-semibold">EPIC Properties, BTI, CPDL</span>{t("pages.agent.txt_96")}</p>
<div className="bg-tertiary-container/50 p-space-sm rounded flex flex-col gap-space-xs">
<div className="flex items-start gap-space-xs">
<span className="material-symbols-outlined text-secondary-fixed text-[16px] shrink-0 mt-0.5">no_photography</span>
<span className="font-body-sm text-surface-container-highest">
<strong>{t("pages.agent.txt_97")}</strong> {t("pages.agent.txt_98")}</span>
</div>
<div className="flex items-start gap-space-xs">
<span className="material-symbols-outlined text-secondary-fixed text-[16px] shrink-0 mt-0.5">lock</span>
<span className="font-body-sm text-surface-container-highest">
<strong>{t("pages.agent.txt_99")}</strong> {t("pages.agent.txt_100")}</span>
</div>
</div>
<div className="flex items-center justify-between pt-space-xs text-secondary-fixed font-label-sm">
<span>{t("pages.agent.txt_ctg-re-2025-v4")}</span>
<span className="inline-flex items-center gap-0.5">
            {t("pages.agent.txt_102")}<span className="material-symbols-outlined text-[14px]">arrow_outward</span>
</span>
</div>
</section>
{/* Recent Admin-Approved Matches Feed */}
<section className="bg-surface-container-lowest rounded-lg shadow-sm p-space-md flex flex-col">
<div className="flex items-center justify-between pb-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[20px]">recommend</span>
<h3 className="font-headline-sm text-primary tracking-tight">
              {t("pages.agent.txt_matches")}</h3>
</div>
<span className="bg-secondary-container text-on-secondary-container font-label-sm px-2 py-0.5 rounded-full font-bold">
            {t("pages.agent.txt_104")}</span>
</div>
<div className="flex flex-col gap-space-sm">
{/* Match Row 1 */}
<div className="bg-surface-container-low p-space-sm rounded flex flex-col gap-1 hover:bg-surface-container transition-colors">
<div className="flex items-center justify-between">
<span className="font-numerical-data text-primary font-bold">BUY-208</span>
<span className="inline-flex items-center gap-1 bg-[#E8F8F0] text-[#1E8E5A] px-2 py-0.2 rounded-full font-label-sm font-semibold">
                {t("pages.agent.txt_105")}</span>
</div>
<p className="font-label-md text-on-surface">
              {t("pages.agent.txt_prop-1024")}</p>
<div className="flex items-center justify-between text-on-surface-variant font-label-sm pt-1">
<span>{t("dashboard_extra.extra_140")}</span>
<a className="text-primary hover:underline font-semibold flex items-center gap-0.5" href="#">
                {t("pages.agent.txt_106")}<span className="material-symbols-outlined text-[14px]">chevron_right</span>
</a></div>
</div>
{/* Match Row 2 */}
<div className="bg-surface-container-low p-space-sm rounded flex flex-col gap-1 hover:bg-surface-container transition-colors">
<div className="flex items-center justify-between">
<span className="font-numerical-data text-primary font-bold">BUY-214</span>
<span className="inline-flex items-center gap-1 bg-[#FEF7E8] text-[#B87708] px-2 py-0.2 rounded-full font-label-sm font-semibold">
                {t("pages.agent.txt_107")}</span>
</div>
<p className="font-label-md text-on-surface">
              {t("pages.agent.txt_prop-2088")}</p>
<div className="flex items-center justify-between text-on-surface-variant font-label-sm pt-1">
<span>{t("pages.agent.txt_-")}</span>
<a className="text-primary hover:underline font-semibold flex items-center gap-0.5" href="#">
                {t("pages.agent.txt_106")}<span className="material-symbols-outlined text-[14px]">chevron_right</span>
</a></div>
</div>
{/* Match Row 3 */}
<div className="bg-surface-container-low p-space-sm rounded flex flex-col gap-1 hover:bg-surface-container transition-colors">
<div className="flex items-center justify-between">
<span className="font-numerical-data text-primary font-bold">BUY-199</span>
<span className="inline-flex items-center gap-1 bg-[#E8F8F0] text-[#1E8E5A] px-2 py-0.2 rounded-full font-label-sm font-semibold">
                {t("pages.agent.txt_109")}</span>
</div>
<p className="font-label-md text-on-surface">
              {t("pages.agent.txt_110")}</p>
<div className="flex items-center justify-between text-on-surface-variant font-label-sm pt-1">
<span>{t("pages.agent.txt_111")}</span>
<a className="text-primary hover:underline font-semibold flex items-center gap-0.5" href="#">
                {t("pages.agent.txt_106")}<span className="material-symbols-outlined text-[14px]">chevron_right</span>
</a></div>
</div>
</div>
<a className="mt-space-md text-center py-2 bg-surface-container hover:bg-surface-container-high text-primary rounded font-label-sm font-semibold transition-colors flex items-center justify-center gap-1" href="#">
<span>{t("pages.agent.txt_view_all_matches")}</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a></section>
{/* Chattogram Zonal Desk & Liaison Card */}
<section className="bg-surface-container-lowest rounded-lg shadow-sm p-space-md flex flex-col gap-space-sm">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[20px]">support_agent</span>
<h3 className="font-label-lg text-primary font-bold">
            {t("pages.agent.txt_chattogram_desk")}</h3>
</div>
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm font-semibold shrink-0">
            {t("pages.agent.txt_114")}</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-primary font-bold">{t("pages.agent.txt_115")}</span>
<span className="font-body-sm text-on-surface-variant">{t("pages.agent.txt_116")}</span>
<ContactItem
  type="phone"
  value="+880 1819-987654"
  iconClassName="text-[14px] text-primary"
  textClassName="font-numerical-data text-primary hover:text-secondary font-semibold text-label-sm"
  className="mt-0.5"
/></div>
</div>
<div className="grid grid-cols-2 gap-space-xs text-center font-label-sm">
<a className="bg-surface-container-low hover:bg-surface-container p-2 rounded text-primary transition-colors flex items-center justify-center gap-1" href="#">
<span className="material-symbols-outlined text-[16px]">chat</span>
<span>{t("pages.agent.txt_117")}</span>
</a><a className="bg-surface-container-low hover:bg-surface-container p-2 rounded text-primary transition-colors flex items-center justify-center gap-1" href="#">
<span className="material-symbols-outlined text-[16px]">help_center</span>
<span>{t("pages.agent.txt_118")}</span>
</a></div>
</section>
{/* Developer Tie-up Matrix Widget */}
<section className="bg-surface-container-lowest rounded-lg shadow-sm p-space-md flex flex-col">
<span className="font-label-sm text-on-surface-variant uppercase tracking-wider block mb-space-xs">
          {t("pages.agent.txt_119")}</span>
<div className="flex items-center justify-between text-center gap-space-xs pt-1">
<div className="flex-1 bg-surface-container-low p-2 rounded">
<span className="font-label-sm text-primary font-bold block">EPIC</span>
<span className="font-body-sm text-outline-variant text-[10px]">{t("pages.agent.txt_120")}</span>
</div>
<div className="flex-1 bg-surface-container-low p-2 rounded">
<span className="font-label-sm text-primary font-bold block">BTI</span>
<span className="font-body-sm text-outline-variant text-[10px]">{t("pages.agent.txt_121")}</span>
</div>
<div className="flex-1 bg-surface-container-low p-2 rounded">
<span className="font-label-sm text-primary font-bold block">CPDL</span>
<span className="font-body-sm text-outline-variant text-[10px]">{t("pages.agent.txt_121")}</span>
</div>
</div>
</section>
</div>
</div>
{/* Footer Micro-Status Bar */}
<footer className="py-space-md flex flex-col sm:flex-row items-center justify-between text-on-surface-variant font-label-sm gap-space-sm border-t border-surface-container-high/60">
<div className="flex items-center gap-space-sm">
<span>PropertyDesk Institutional Aggregator v2.4</span>
<span>•</span>
<span>{t("pages.agent.txt_122")}</span>
</div>
<div className="flex items-center gap-space-md">
<span className="font-numerical-data">{t("pages.agent.txt_10320511242")}</span>
<span>{t("pages.agent.txt_124")}</span>
</div>
</footer>
</div>

      </div>
    </DashboardShell>
  );
}
