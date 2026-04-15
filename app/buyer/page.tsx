import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="buyer" title="Buyer Overview">
      <div className="bg-surface min-h-screen">
        <div className="w-full max-w-[1440px] mx-auto p-space-xl"><div className="flex flex-col w-full">
{/* Interactive Feedback Toast (Hidden by default) */}
<div className="fixed bottom-6 right-8 bg-primary text-on-primary px-space-md py-space-sm rounded-xl shadow-xl flex items-center gap-space-sm transform translate-y-20 opacity-0 pointer-events-none transition-all duration-300 z-50" id="action-toast">
<span className="material-symbols-outlined text-secondary-container text-body-lg">verified</span>
<span className="font-label-md text-label-md" id="toast-message">{t("pages.buyer.txt_1")}</span>
</div>
{/* Institutional Welcome & Credentials Banner */}
<section className="relative overflow-hidden rounded-xl bg-primary text-on-primary shadow-sm mb-space-lg">
{/* Subtle architectural background vector motif */}
<div className="absolute inset-0 opacity-5 pointer-events-none">
<svg className="w-full h-full" fill="none" viewBox="0 0 800 240" xmlns="http://www.w3.org/2000/svg">
<pattern height="40" id="grid-pattern" patternUnits="userSpaceOnUse" width="40">
<path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
</pattern>
<rect fill="url(#grid-pattern)" height="100%" width="100%" />
</svg>
</div>
<div className="relative p-space-lg lg:p-space-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-space-lg">
<div className="flex flex-col space-y-space-xs max-w-2xl">
<div className="flex flex-wrap items-center gap-space-xs">
<span className="bg-secondary-container text-on-secondary-container font-label-sm text-label-sm px-space-sm py-0.5 rounded-full flex items-center gap-1 font-semibold">
<span className="material-symbols-outlined text-[14px]">verified</span>
            {t("pages.buyer.txt_approved")}</span>
<span className="text-on-primary-container font-label-sm text-label-sm">|</span>
<span className="font-numerical-data text-label-sm text-on-primary-container">ID: CTG-BYR-4091</span>
<span className="text-on-primary-container font-label-sm text-label-sm">|</span>
<span className="font-label-sm text-label-sm text-surface-variant/80">{t("pages.buyer.txt_3")}</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-on-primary tracking-tight">
          {t("pages.buyer.txt_4")}</h1>
<p className="font-body-md text-body-md text-on-primary-container leading-relaxed">
          {t("pages.buyer.txt_5")}</p>
</div>
{/* Quick Action CTA Cluster */}
<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-sm shrink-0">
<button className="bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors font-label-lg text-label-lg px-space-lg py-space-sm rounded-lg shadow-sm flex items-center justify-center gap-space-xs" type="button">
<span className="material-symbols-outlined text-body-lg">post_add</span>
<span>{t("pages.buyer.txt_6")}</span>
</button>
<button className="bg-surface-container-lowest/10 text-on-primary hover:bg-surface-container-lowest/20 transition-colors font-label-lg text-label-lg px-space-lg py-space-sm rounded-lg shadow-sm flex items-center justify-center gap-space-xs" type="button">
<span className="material-symbols-outlined text-body-lg">travel_explore</span>
<span>{t("pages.buyer.txt_7")}</span>
</button>
</div>
</div>
</section>
{/* 4 Primary Metric Stat Cards */}
<section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-xl">
{/* Stat 1: Active Requirements */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between transition-all hover:bg-surface-container-low">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface-variant">{t("pages.buyer.txt_active_requirements")}</span>
<span className="font-headline-xl text-headline-xl text-on-surface mt-space-xs">{t("pages.agent.txt_25")}<span className="font-headline-sm text-headline-sm text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span></span>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-primary flex items-center justify-center">
<span className="material-symbols-outlined text-body-lg">assignment</span>
</div>
</div>
<div className="mt-space-md pt-space-xs flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-secondary-container inline-block"></span>
<span>{t("pages.buyer.txt_9")}</span>
</div>
</div>
{/* Stat 2: New Matches */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between transition-all hover:bg-surface-container-low">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface-variant">{t("pages.buyer.txt_new_matches")}</span>
<span className="font-headline-xl text-headline-xl text-on-surface mt-space-xs">{t("pages.admin.txt_37")}<span className="font-headline-sm text-headline-sm text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span></span>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-primary flex items-center justify-center">
<span className="material-symbols-outlined text-body-lg">tune</span>
</div>
</div>
<div className="mt-space-md pt-space-xs flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="w-2 h-2 rounded-full bg-primary-container inline-block"></span>
<span>{t("pages.buyer.txt_exact_partial")}</span>
</div>
</div>
{/* Stat 3: Upcoming Site Visits */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between transition-all hover:bg-surface-container-low">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface-variant">{t("pages.buyer.txt_upcoming_visits")}</span>
<span className="font-headline-xl text-headline-xl text-on-surface mt-space-xs">{t("pages.buyer.txt_13")}<span className="font-headline-sm text-headline-sm text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span></span>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-primary flex items-center justify-center">
<span className="material-symbols-outlined text-body-lg">calendar_month</span>
</div>
</div>
<div className="mt-space-md pt-space-xs flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[14px] text-secondary">schedule</span>
<span className="text-secondary font-semibold">{t("pages.buyer.txt_14")}</span>
</div>
</div>
{/* Stat 4: Saved Properties / Wishlist */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between transition-all hover:bg-surface-container-low">
<div className="flex items-start justify-between">
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface-variant">{t("pages.buyer.txt_wishlist")}</span>
<span className="font-headline-xl text-headline-xl text-on-surface mt-space-xs">{t("pages.buyer.txt_16")}<span className="font-headline-sm text-headline-sm text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span></span>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-high text-primary flex items-center justify-center">
<span className="material-symbols-outlined text-body-lg">bookmark</span>
</div>
</div>
<div className="mt-space-md pt-space-xs flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[14px] text-on-surface-variant">verified_user</span>
<span>{t("pages.buyer.txt_17")}</span>
</div>
</div>
</section>
{/* Section 1: Recent Matched Properties (STRICTLY TEXT-ONLY, NO LISTING IMAGES) */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-space-xl">
{/* Header with Mandatory Institutional Guarantee Notice */}
<div className="p-space-lg bg-surface-container-low flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-headline-sm">match_word</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">{t("pages.buyer.txt_recent_matched_properties")}</h2>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">{t("pages.buyer.txt_buy-208_buy-214")}</span>
</div>
<div className="flex items-center gap-space-xs bg-surface-container text-on-surface-variant font-label-sm text-label-sm px-space-md py-1.5 rounded-lg max-w-xl">
<span className="material-symbols-outlined text-secondary text-[18px] shrink-0">info</span>
<span>{t("pages.buyer.txt_suggested_match_-_not_a_guaran")}</span>
</div>
</div>
{/* Matched Properties Rows Container */}
<div className="flex flex-col divide-none">
{/* Property Row 1: Exact Match (PROP-1024) */}
<article className="relative flex flex-col lg:flex-row lg:items-center justify-between p-space-lg bg-surface-container-lowest hover:bg-surface-container-low/60 transition-colors gap-space-md">
{/* 5px Category Accent Stripe (Commercial Blue/Navy) */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-container"></div>
<div className="flex flex-col lg:flex-row lg:items-center gap-space-md flex-1 pl-space-xs">
{/* Score & Badges */}
<div className="flex items-center lg:flex-col lg:items-start gap-space-xs shrink-0 w-36">
<span className="bg-[#E8F8F0] text-[#1E8E5A] font-label-sm text-label-sm px-space-sm py-0.5 rounded-full font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[13px]">check_circle</span> Exact Match
            </span>
<span className="font-numerical-data text-label-sm text-on-surface-variant font-semibold">{t("pages.buyer.txt_21")}</span>
</div>
{/* Structured Property Core Details */}
<div className="flex flex-col space-y-1">
<div className="flex flex-wrap items-center gap-space-xs">
<span className="font-numerical-data text-label-md text-primary font-bold">PROP-1024</span>
<span className="text-outline-variant font-label-sm text-label-sm">•</span>
<span className="font-label-lg text-label-lg text-on-surface">{t("pages.buyer.txt_22")}</span>
</div>
{/* Matched Criteria pills */}
<div className="flex flex-wrap items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
<span className="bg-surface-container px-space-xs py-0.5 rounded text-on-surface font-label-sm text-label-sm">{t("pages.buyer.txt_23")}</span>
<span className="bg-surface-container px-space-xs py-0.5 rounded text-on-surface font-label-sm text-label-sm">{t("pages.buyer.txt_24")}</span>
<span className="bg-surface-container px-space-xs py-0.5 rounded text-on-surface font-label-sm text-label-sm">{t("pages.buyer.txt_25")}</span>
<span className="text-on-surface-variant font-label-sm text-label-sm">{t("pages.buyer.txt_26")}</span>
</div>
</div>
</div>
{/* Pricing & Action Module */}
<div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-space-lg shrink-0 lg:border-l-0">
<div className="flex flex-col lg:text-right">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{t("pages.buyer.txt_asking_price")}</span>
<span className="font-headline-sm text-headline-sm text-on-surface font-bold">{t("pages.admin.txt_61")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer.txt_28")}</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md px-space-md py-space-sm rounded-lg flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">visibility</span>
              {t("common.viewDetails")}</button>
<button className="bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-md text-label-md px-space-md py-space-sm rounded-lg flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">event_available</span>
              {t("pages.buyer.txt_29")}</button>
</div>
</div>
</article>
{/* Property Row 2: Exact Match (PROP-1044) */}
<article className="relative flex flex-col lg:flex-row lg:items-center justify-between p-space-lg bg-surface-container-low/20 hover:bg-surface-container-low/60 transition-colors gap-space-md">
{/* 5px Category Accent Stripe (Residential Gold/Amber) */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-container"></div>
<div className="flex flex-col lg:flex-row lg:items-center gap-space-md flex-1 pl-space-xs">
{/* Score & Badges */}
<div className="flex items-center lg:flex-col lg:items-start gap-space-xs shrink-0 w-36">
<span className="bg-[#E8F8F0] text-[#1E8E5A] font-label-sm text-label-sm px-space-sm py-0.5 rounded-full font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[13px]">check_circle</span> Exact Match
            </span>
<span className="font-numerical-data text-label-sm text-on-surface-variant font-semibold">{t("pages.buyer.txt_30")}</span>
</div>
{/* Structured Property Core Details */}
<div className="flex flex-col space-y-1">
<div className="flex flex-wrap items-center gap-space-xs">
<span className="font-numerical-data text-label-md text-primary font-bold">PROP-1044</span>
<span className="text-outline-variant font-label-sm text-label-sm">•</span>
<span className="font-label-lg text-label-lg text-on-surface">{t("pages.buyer.txt_31")}</span>
</div>
<div className="flex flex-wrap items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
<span className="bg-surface-container px-space-xs py-0.5 rounded text-on-surface font-label-sm text-label-sm">{t("pages.buyer.txt_32")}</span>
<span className="bg-surface-container px-space-xs py-0.5 rounded text-on-surface font-label-sm text-label-sm">{t("pages.buyer.txt_33")}</span>
<span className="bg-surface-container px-space-xs py-0.5 rounded text-on-surface font-label-sm text-label-sm">{t("pages.buyer.txt_34")}</span>
<span className="text-on-surface-variant font-label-sm text-label-sm">{t("pages.buyer.txt_35")}</span>
</div>
</div>
</div>
{/* Pricing & Action Module */}
<div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-space-lg shrink-0">
<div className="flex flex-col lg:text-right">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{t("pages.buyer.txt_asking_price")}</span>
<span className="font-headline-sm text-headline-sm text-on-surface font-bold">{t("pages.admin.txt_91")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer.txt_36")}</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md px-space-md py-space-sm rounded-lg flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">visibility</span>
              {t("common.viewDetails")}</button>
<button className="bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-md text-label-md px-space-md py-space-sm rounded-lg flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">event_available</span>
              {t("pages.buyer.txt_29")}</button>
</div>
</div>
</article>
{/* Property Row 3: Partial Match (PROP-1033) */}
<article className="relative flex flex-col lg:flex-row lg:items-center justify-between p-space-lg bg-surface-container-lowest hover:bg-surface-container-low/60 transition-colors gap-space-md">
{/* 5px Category Accent Stripe (Neutral/Developer Land Info) */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#B87708]"></div>
<div className="flex flex-col lg:flex-row lg:items-center gap-space-md flex-1 pl-space-xs">
{/* Score & Badges */}
<div className="flex items-center lg:flex-col lg:items-start gap-space-xs shrink-0 w-36">
<span className="bg-[#FEF7E8] text-[#B87708] font-label-sm text-label-sm px-space-sm py-0.5 rounded-full font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[13px]">adjust</span> Partial Match
            </span>
<span className="font-numerical-data text-label-sm text-on-surface-variant font-semibold">{t("pages.buyer.txt_37")}</span>
</div>
{/* Structured Property Core Details */}
<div className="flex flex-col space-y-1">
<div className="flex flex-wrap items-center gap-space-xs">
<span className="font-numerical-data text-label-md text-primary font-bold">PROP-1033</span>
<span className="text-outline-variant font-label-sm text-label-sm">•</span>
<span className="font-label-lg text-label-lg text-on-surface">{t("pages.buyer.txt_38")}</span>
</div>
<div className="flex flex-wrap items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
<span className="bg-surface-container px-space-xs py-0.5 rounded text-on-surface font-label-sm text-label-sm">{t("pages.buyer.txt_39")}</span>
<span className="bg-surface-container-high text-secondary px-space-xs py-0.5 rounded font-label-sm text-label-sm font-semibold">{t("pages.buyer.txt_40")}</span>
</div>
</div>
</div>
{/* Pricing & Action Module */}
<div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-space-lg shrink-0">
<div className="flex flex-col lg:text-right">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{t("pages.buyer.txt_asking_price")}</span>
<span className="font-headline-sm text-headline-sm text-on-surface font-bold">{t("pages.buyer.txt_41")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.agent.txt_48")}</span>
</div>
<div className="flex items-center gap-space-xs">
<button className="bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md px-space-md py-space-sm rounded-lg flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">visibility</span>
              {t("common.viewDetails")}</button>
<button className="bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-md text-label-md px-space-md py-space-sm rounded-lg flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">event_available</span>
              {t("pages.buyer.txt_29")}</button>
</div>
</div>
</article>
</div>
{/* Table Footer Link */}
<div className="p-space-md bg-surface-container-low flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer.txt_42")}</span>
<a className="font-label-md text-label-md text-primary font-bold hover:text-primary-container flex items-center gap-1" href="#">
        {t("pages.buyer.txt_43")}<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a></div>
</section>
{/* Section 2: Two Columns Layout (Upcoming Visits & Recent Notifications) */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl">
{/* Left Col (7 cols): Upcoming Site Visits (STRICT RULE: NO Visit ID) */}
<div className="lg:col-span-7 flex flex-col space-y-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-headline-sm">event_upcoming</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">{t("pages.buyer.txt_upcoming_site_visits")}</h2>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer.txt_45")}</span>
</div>
{/* Confirmed Scheduled Visit Card */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col justify-between">
<div>
{/* Top Row: Date & Status */}
<div className="flex flex-wrap items-center justify-between gap-space-xs pb-space-sm bg-surface-container-low/40 p-space-sm rounded-lg mb-space-md">
<div className="flex items-center gap-space-xs text-on-surface font-headline-sm text-headline-sm">
<span className="material-symbols-outlined text-secondary text-body-lg">calendar_today</span>
<span>{t("pages.buyer.txt_46")}</span>
<span className="text-on-surface-variant font-label-md text-label-md font-normal">{t("pages.buyer.txt_47")}</span>
</div>
<span className="bg-[#E8F8F0] text-[#1E8E5A] font-label-sm text-label-sm px-space-sm py-1 rounded-full font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">check_circle</span>
              {t("pages.buyer.txt_confirmed")}</span>
</div>
{/* Property Subject and Location Details */}
<div className="space-y-space-xs mb-space-md">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{t("pages.buyer.txt_49")}</span>
<div className="flex items-center gap-space-xs">
<span className="font-numerical-data text-label-lg text-primary font-bold">PROP-1024</span>
<span className="font-label-lg text-label-lg text-on-surface">{t("pages.buyer.txt_commercial_plot")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.buyer.txt_51")}</p>
</div>
{/* Assigned Official Escort / Representative */}
<div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between gap-space-sm mb-space-md">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-label-lg">
                {t("pages.buyer.txt_52")}</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.buyer.txt_53")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer.txt_propertydesk")}</span>
</div>
</div>
<div className="flex flex-col items-end">
<span className="bg-surface-container text-on-surface-variant font-label-sm text-label-sm px-space-xs py-0.5 rounded">{t("pages.buyer.txt_55")}</span>
<span className="font-numerical-data text-label-sm text-primary font-semibold mt-0.5">+880 1819-890123</span>
</div>
</div>
</div>
{/* Action / Management Trigger */}
<div className="flex items-center justify-between pt-space-xs">
<span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[15px]">info</span>
            {t("pages.buyer.txt_56")}</span>
<button className="bg-surface-container text-error hover:bg-error-container transition-colors font-label-md text-label-md px-space-md py-space-sm rounded-lg flex items-center gap-1 font-semibold" type="button">
<span className="material-symbols-outlined text-[16px]">edit_calendar</span>
            {t("pages.buyer.txt_57")}</button>
</div>
</div>
</div>
{/* Right Col (5 cols): Recent Notifications */}
<div className="lg:col-span-5 flex flex-col space-y-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-headline-sm">notifications</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface">{t("pages.buyer.txt_58")}</h2>
</div>
<button className="font-label-sm text-label-sm text-primary hover:text-primary-container font-semibold" type="button">{t("pages.buyer.txt_59")}</button>
</div>
{/* Notifications List */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col divide-none space-y-space-xs">
{/* Notification 1 (Unread) */}
<div className="p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-start gap-space-sm cursor-pointer">
<div className="w-2.5 h-2.5 rounded-full bg-secondary-container mt-1.5 shrink-0"></div>
<div className="flex flex-col flex-1">
<p className="font-label-md text-label-md text-on-surface font-semibold leading-snug">
              {t("pages.buyer.txt_buy-208")}</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {t("pages.buyer.txt_61")}</p>
<span className="font-label-sm text-label-sm text-on-surface-variant mt-1">{t("pages.buyer.txt_62")}</span>
</div>
</div>
{/* Notification 2 (Unread) */}
<div className="p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container transition-colors flex items-start gap-space-sm cursor-pointer">
<div className="w-2.5 h-2.5 rounded-full bg-secondary-container mt-1.5 shrink-0"></div>
<div className="flex flex-col flex-1">
<p className="font-label-md text-label-md text-on-surface font-semibold leading-snug">
              {t("pages.buyer.txt_63")}</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {t("pages.buyer.txt_prop-1024")}</p>
<span className="font-label-sm text-label-sm text-on-surface-variant mt-1">{t("pages.buyer.txt_65")}</span>
</div>
</div>
{/* Notification 3 (Read) */}
<div className="p-space-sm rounded-lg hover:bg-surface-container-low transition-colors flex items-start gap-space-sm cursor-pointer">
<div className="w-2.5 h-2.5 rounded-full bg-outline-variant/40 mt-1.5 shrink-0"></div>
<div className="flex flex-col flex-1">
<p className="font-label-md text-label-md text-on-surface leading-snug">
              {t("pages.buyer.txt_prop-1019")}</p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {t("pages.buyer.txt_67")}</p>
<span className="font-label-sm text-label-sm text-on-surface-variant mt-1">{t("pages.buyer.txt_68")}</span>
</div>
</div>
</div>
{/* Audit Transparency Micro-Card */}
<div className="bg-surface-container-high/60 rounded-xl p-space-md flex items-center justify-between text-on-surface">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-body-lg">policy</span>
<div className="flex flex-col leading-tight">
<span className="font-label-md text-label-md font-semibold">{t("pages.buyer.txt_69")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer.txt_-")}</span>
</div>
</div>
<span className="font-label-sm text-label-sm text-primary font-bold">100% Verified</span>
</div>
</div>
</section>
</div>
{/* Interactive feedback handler script */}
</div>
      </div>
    </DashboardShell>
  );
}
