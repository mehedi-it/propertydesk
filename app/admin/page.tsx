import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { SmsGatewayWarningBanner } from "@/components/admin/sms-gateway-warning";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="admin" title="Admin Overview">
      <div className="w-full  bg-surface px-space-md py-space-md">
        <div className="flex flex-col w-full space-y-space-lg">
          {/* SMS Gateway Warning if unconfigured */}
          <SmsGatewayWarningBanner />

{/* Executive Master Header */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col xl:flex-row xl:items-center xl:justify-between gap-space-md">
<div className="space-y-1">
<div className="flex items-center gap-space-sm flex-wrap">
<span className="px-2.5 py-0.5 rounded-full bg-primary-container text-surface-container-lowest font-label-sm text-label-sm uppercase tracking-wide">Command Center</span>
<span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary font-label-sm text-label-sm flex items-center gap-1 font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
          {t("pages.admin.txt_fiduciary_active")}</span>
<span className="text-on-surface-variant font-label-sm text-label-sm font-numerical-data">ID: ADM-CTG-001</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight">
        {t("pages.admin.txt_2")}<span className="text-on-surface-variant font-normal font-headline-lg text-headline-lg">(Administrative Master Console)</span>
</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-4xl">
        {t("pages.admin.txt_3")}</p>
</div>
{/* Header Operations / Action Suite */}
<div className="flex items-center gap-space-sm flex-wrap self-start xl:self-center">
<button className="h-10 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md flex items-center gap-2 transition-colors" type="button">
<span className="material-symbols-outlined text-[18px]">download_for_offline</span>
<span>{t("pages.admin.txt_4")}</span>
</button>
<button className="h-10 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md flex items-center gap-2 transition-colors" type="button">
<span className="material-symbols-outlined text-[18px]">cell_tower</span>
<span>{t("pages.admin.txt_5")}</span>
</button>
<button className="h-10 px-space-md rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md flex items-center gap-2 transition-colors shadow-sm" type="button">
<span className="material-symbols-outlined text-secondary-container text-[18px]">chevron_forward</span>
<span>{t("pages.admin.txt_execute_engine")}</span>
</button>
</div>
</section>
{/* 16 Key Performance Indicators Grid: 4 Defined Clusters */}
<section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md">
{/* Cluster A: প্রপার্টি পরিসংখ্যান (Properties) */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm flex flex-col justify-between">
<div className="flex items-center justify-between pb-1 border-b border-surface-container">
<div className="flex items-center gap-1.5">
<span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
<span className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider">{t("pages.admin.txt_7")}</span>
</div>
<span className="material-symbols-outlined text-primary text-[18px]">domain</span>
</div>
<div className="grid grid-cols-2 gap-space-sm pt-1">
<div className="p-2.5 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block">{t("pages.admin.txt_8")}</span>
<div className="flex items-baseline justify-between mt-1">
<span className="font-headline-lg text-headline-lg font-numerical-data text-on-surface">{t("pages.admin.txt_9")}<span className="text-body-sm font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span></span>
<span className="font-label-sm text-[10px] text-primary font-bold">ALL</span>
</div>
</div>
<div className="p-2.5 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block">{t("pages.admin.txt_10")}</span>
<div className="flex items-baseline justify-between mt-1">
<span className="font-headline-lg text-headline-lg font-numerical-data text-on-surface">{t("pages.admin.txt_11")}<span className="text-body-sm font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span></span>
<span className="font-label-sm text-[10px] text-on-secondary-container font-bold">{t("pages.admin.txt_12")}</span>
</div>
</div>
<div className="p-2.5 rounded-lg bg-secondary-fixed/30">
<span className="font-label-sm text-label-sm text-on-secondary-fixed-variant block">{t("pages.admin.txt_13")}</span>
<div className="flex items-baseline justify-between mt-1">
<span className="font-headline-lg text-headline-lg font-numerical-data text-secondary">{t("pages.admin.txt_14")}<span className="text-body-sm font-normal text-secondary">{t("pages.admin_approvals.txt_9")}</span></span>
<span className="px-1.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-[10px] font-bold">AMBER</span>
</div>
</div>
<div className="p-2.5 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block">{t("pages.admin.txt_15")}</span>
<div className="flex items-baseline justify-between mt-1">
<span className="font-headline-lg text-headline-lg font-numerical-data text-on-surface">{t("pages.admin.txt_16")}<span className="text-body-sm font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span></span>
<span className="font-label-sm text-[10px] text-on-surface-variant font-bold">CLOSED</span>
</div>
</div>
</div>
</div>
{/* Cluster B: ব্যবহারকারী ও স্টেকহোল্ডার (Users & Registrations) */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm flex flex-col justify-between">
<div className="flex items-center justify-between pb-1 border-b border-surface-container">
<div className="flex items-center gap-1.5">
<span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
<span className="font-label-md text-label-md text-secondary font-bold uppercase tracking-wider">{t("pages.admin.txt_17")}</span>
</div>
<span className="material-symbols-outlined text-secondary text-[18px]">badge</span>
</div>
<div className="grid grid-cols-3 gap-2 pt-1">
<div className="p-2 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block truncate">{t("pages.admin.txt_18")}</span>
<span className="font-headline-sm text-headline-sm font-numerical-data text-on-surface mt-1 block">{t("pages.admin.txt_19")}<span className="text-body-sm font-normal">{t("pages.admin_agents.txt_6")}</span></span>
</div>
<div className="p-2 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block truncate">{t("pages.admin.txt_20")}</span>
<span className="font-headline-sm text-headline-sm font-numerical-data text-on-surface mt-1 block">{t("pages.admin.txt_21")}<span className="text-body-sm font-normal">{t("pages.admin_agents.txt_6")}</span></span>
</div>
<div className="p-2 rounded-lg bg-error-container/40">
<span className="font-label-sm text-label-sm text-on-error-container block truncate">{t("pages.admin.txt_22")}</span>
<span className="font-headline-sm text-headline-sm font-numerical-data text-error mt-1 block">{t("pages.admin_approvals.txt_41")}<span className="text-body-sm font-normal">{t("pages.admin_agents.txt_6")}</span></span>
</div>
</div>
<div className="grid grid-cols-2 gap-2 pt-1 border-t border-surface-container-low">
<div className="flex items-center justify-between px-2 py-1.5 rounded bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin.txt_23")}</span>
<span className="font-label-md text-label-md font-numerical-data font-bold text-primary">{t("pages.admin.txt_24")}</span>
</div>
<div className="flex items-center justify-between px-2 py-1.5 rounded bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin.txt_25")}</span>
<span className="font-label-md text-label-md font-numerical-data font-bold text-primary">{t("pages.admin.txt_26")}</span>
</div>
</div>
</div>
{/* Cluster C: চাহিদা ও ম্যাচিং মেট্রিক্স (Requirements & Matching) */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm flex flex-col justify-between">
<div className="flex items-center justify-between pb-1 border-b border-surface-container">
<div className="flex items-center gap-1.5">
<span className="w-2.5 h-2.5 rounded-full bg-on-tertiary-container"></span>
<span className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider">{t("pages.admin.txt_27")}</span>
</div>
<span className="material-symbols-outlined text-primary text-[18px]">hub</span>
</div>
<div className="grid grid-cols-2 gap-space-sm pt-1">
<div className="p-2.5 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block">{t("pages.admin.txt_28")}</span>
<div className="flex items-baseline justify-between mt-1">
<span className="font-headline-lg text-headline-lg font-numerical-data text-on-surface">{t("pages.admin.txt_29")}<span className="text-body-sm font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span></span>
<span className="font-label-sm text-[10px] text-on-surface-variant font-bold">BUYERS</span>
</div>
</div>
<div className="p-2.5 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block">{t("pages.admin.txt_30")}</span>
<div className="flex items-baseline justify-between mt-1">
<span className="font-headline-lg text-headline-lg font-numerical-data text-on-surface">{t("pages.admin.txt_31")}<span className="text-body-sm font-normal text-on-surface-variant">{t("pages.admin_approvals.txt_9")}</span></span>
<span className="font-label-sm text-[10px] text-on-surface-variant font-bold">JV LAND</span>
</div>
</div>
</div>
<div className="p-2.5 rounded-lg bg-primary text-on-primary flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
<span className="font-label-md text-label-md text-surface-container">{t("pages.admin.txt_32")}</span>
</div>
<div className="flex items-center gap-1.5 font-numerical-data">
<span className="font-headline-sm text-headline-sm text-secondary-container font-bold">{t("pages.admin.txt_26")}</span>
<span className="text-[10px] uppercase tracking-wider bg-primary-container px-1 rounded">Engine Synced</span>
</div>
</div>
</div>
{/* Cluster D: ফিল্ড অপারেশন ও ডিল পাইপলাইন (Operations, Deals & SMS) */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-sm flex flex-col justify-between">
<div className="flex items-center justify-between pb-1 border-b border-surface-container">
<div className="flex items-center gap-1.5">
<span className="w-2.5 h-2.5 rounded-full bg-error"></span>
<span className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider">{t("pages.admin.txt_33")}</span>
</div>
<span className="material-symbols-outlined text-primary text-[18px]">verified</span>
</div>
<div className="grid grid-cols-3 gap-2 pt-1">
<div className="p-2 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block truncate">{t("pages.admin.txt_34")}</span>
<span className="font-headline-sm text-headline-sm font-numerical-data text-on-surface mt-1 block">{t("pages.admin.txt_35")}<span className="text-body-sm font-normal">{t("pages.admin_approvals.txt_9")}</span></span>
</div>
<div className="p-2 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block truncate">{t("pages.admin.txt_36")}</span>
<span className="font-headline-sm text-headline-sm font-numerical-data text-on-surface mt-1 block">{t("pages.admin.txt_37")}<span className="text-body-sm font-normal">{t("pages.admin_approvals.txt_9")}</span></span>
</div>
<div className="p-2 rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block truncate">{t("pages.admin.txt_38")}</span>
<span className="font-headline-sm text-headline-sm font-numerical-data text-primary mt-1 block">{t("pages.admin.txt_39")}<span className="text-body-sm font-normal">{t("pages.admin_approvals.txt_9")}</span></span>
</div>
</div>
<div className="p-2 rounded-lg bg-error-container/30 flex items-center justify-between">
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-error text-[18px]">sms_failed</span>
<span className="font-label-sm text-label-sm text-on-error-container font-semibold">{t("pages.admin.txt_40")}</span>
</div>
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm text-error font-numerical-data font-bold">{t("pages.admin.txt_41")}</span>
<button className="font-label-sm text-[11px] underline text-error hover:text-on-error-container font-bold" type="button">{t("pages.admin.txt_42")}</button>
</div>
</div>
</div>
</section>
{/* Main Split Section 1: Live Algorithmic Matching Alerts Queue */}
<section className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
{/* Queue Header Banner */}
<div className="bg-primary p-space-md text-surface-container-lowest flex flex-col md:flex-row md:items-center md:justify-between gap-space-sm">
<div className="flex items-center gap-space-sm">
<div className="w-9 h-9 rounded-lg bg-secondary-container flex items-center justify-center text-on-secondary-fixed">
<span className="material-symbols-outlined text-[22px]">smart_toy</span>
</div>
<div>
<div className="flex items-center gap-2">
<h2 className="font-headline-sm text-headline-sm font-bold text-surface-container-lowest">{t("pages.admin.txt_43")}</h2>
<span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-[11px] font-bold uppercase tracking-wider">{t("pages.admin.txt_ai")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-primary-container">
            {t("pages.admin.txt_45")}</p>
</div>
</div>
<div className="flex items-center gap-space-xs self-start md:self-auto">
<button className="h-8 px-space-sm rounded bg-primary-container text-surface-container hover:bg-primary-container/80 font-label-sm text-label-sm flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">tune</span>
<span>{t("pages.admin.txt_46")}</span>
</button>
<button className="h-8 px-space-sm rounded bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-bold flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">done_all</span>
<span>{t("pages.admin.txt_47")}</span>
</button>
</div>
</div>
{/* Structured Data Matching Rows */}
<div className="overflow-x-auto">
<table className="w-full text-left font-body-sm text-body-sm">
<thead className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
<tr>
<th className="py-3 px-space-md">{t("pages.admin.txt_48")}</th>
<th className="py-3 px-space-md">{t("pages.admin.txt_49")}</th>
<th className="py-3 px-space-md">{t("pages.admin.txt_50")}</th>
<th className="py-3 px-space-md">{t("pages.admin.txt_51")}</th>
<th className="py-3 px-space-md">{t("pages.admin.txt_52")}</th>
<th className="py-3 px-space-md text-right">{t("pages.admin.txt_action")}</th>
</tr>
</thead>
<tbody className="divide-y divide-surface-container">
{/* Matching Item 1: Exact Match Commercial */}
<tr className="hover:bg-surface-container-low/50 transition-colors">
<td className="py-space-md px-space-md">
<div className="flex items-start gap-space-sm">
<span className="w-1.5 h-12 rounded-full bg-primary flex-shrink-0"></span>
<div>
<div className="flex items-center gap-1.5">
<span className="font-label-md text-label-md font-bold text-primary font-numerical-data">PROP-1024</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container font-label-sm text-[10px] text-on-surface font-semibold">{t("home.search.comPlot")}</span>
</div>
<div className="font-headline-sm text-[15px] font-semibold text-on-surface mt-0.5">{t("pages.admin.txt_54")}</div>
<div className="font-label-sm text-[11px] text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">pin_drop</span>
<span>{t("dashboard_extra.extra_192")}</span>
</div>
</div>
</div>
</td>
<td className="py-space-md px-space-md">
<div>
<div className="flex items-center gap-1.5">
<span className="font-label-md text-label-md font-bold text-on-surface">{t("pages.admin.txt_56")}</span>
<span className="font-numerical-data text-label-sm text-on-surface-variant">#BUY-208</span>
</div>
<div className="font-body-sm text-on-surface-variant mt-0.5">{t("pages.admin.txt_57")}</div>
<div className="font-label-sm text-[11px] text-on-surface-variant">{t("dashboard_extra.extra_193")}</div>
</div>
</td>
<td className="py-space-md px-space-md">
<div className="space-y-1">
<div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8F8F0] text-[#1E8E5A] font-label-sm text-[11px] font-bold">
<span className="material-symbols-outlined text-[14px]">verified</span>
<span>{t("dashboard_extra.extra_194")}</span>
</div>
<div className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.admin.txt_60")}</div>
</div>
</td>
<td className="py-space-md px-space-md">
<div className="font-numerical-data">
<div className="font-headline-sm text-[15px] text-primary font-bold">{t("pages.admin.txt_61")}<span className="font-normal text-body-sm text-on-surface-variant">{t("pages.admin.txt_62")}</span></div>
<div className="font-body-sm text-on-surface-variant">{t("pages.admin.txt_63")}<span className="text-on-surface font-semibold">{t("pages.admin.txt_64")}</span> <span className="text-[#1E8E5A] font-semibold">{t("pages.admin.txt_65")}</span></div>
<div className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.admin.txt_66")}</div>
</div>
</td>
<td className="py-space-md px-space-md">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed/40 text-secondary font-label-sm text-label-sm font-bold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                {t("pages.admin.txt_admin_review")}</span>
</td>
<td className="py-space-md px-space-md text-right">
<div className="flex items-center justify-end gap-1.5">
<button className="h-8 px-3 rounded bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-bold transition-colors" type="button">
                  {t("pages.admin.txt_68")}</button>
<button className="h-8 w-8 rounded bg-surface-container-low hover:bg-error-container hover:text-error text-on-surface-variant flex items-center justify-center transition-colors" title={t("pages.admin.title_69")} type="button">
<span className="material-symbols-outlined text-[18px]">close</span>
</button>
</div>
</td>
</tr>
{/* Matching Item 2: Joint Venture Developer Match */}
<tr className="hover:bg-surface-container-low/50 transition-colors">
<td className="py-space-md px-space-md">
<div className="flex items-start gap-space-sm">
<span className="w-1.5 h-12 rounded-full bg-secondary-container flex-shrink-0"></span>
<div>
<div className="flex items-center gap-1.5">
<span className="font-label-md text-label-md font-bold text-primary font-numerical-data">PROP-1088</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container font-label-sm text-[10px] text-on-surface font-semibold">{t("pages.admin.txt_jv")}</span>
</div>
<div className="font-headline-sm text-[15px] font-semibold text-on-surface mt-0.5">{t("pages.admin.txt_71")}</div>
<div className="font-label-sm text-[11px] text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">pin_drop</span>
<span>{t("pages.admin.txt_nasirabad_hs")}</span>
</div>
</div>
</div>
</td>
<td className="py-space-md px-space-md">
<div>
<div className="flex items-center gap-1.5">
<span className="font-label-md text-label-md font-bold text-on-surface">{t("pages.admin.txt_73")}</span>
<span className="font-numerical-data text-label-sm text-on-surface-variant">#DREQ-31</span>
</div>
<div className="font-body-sm text-on-surface-variant mt-0.5">{t("pages.admin.txt_-_g14")}</div>
<div className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.admin.txt_75")}</div>
</div>
</td>
<td className="py-space-md px-space-md">
<div className="space-y-1">
<div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E8F8F0] text-[#1E8E5A] font-label-sm text-[11px] font-bold">
<span className="material-symbols-outlined text-[14px]">handshake</span>
<span>{t("pages.admin.txt_exact_match")}</span>
</div>
<div className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.admin.txt_76")}</div>
</div>
</td>
<td className="py-space-md px-space-md">
<div className="font-numerical-data">
<div className="font-headline-sm text-[15px] text-primary font-bold">{t("pages.admin.txt_77")}<span className="font-normal text-body-sm text-on-surface-variant">{t("pages.admin.txt_78")}</span></div>
<div className="font-body-sm text-on-surface-variant">{t("dashboard_extra.extra_195")}<span className="text-on-surface font-semibold">{t("pages.admin.txt_79")}</span></div>
<div className="font-label-sm text-[11px] text-[#1E8E5A] font-semibold">{t("pages.admin.txt_80")}</div>
</div>
</td>
<td className="py-space-md px-space-md">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                {t("pages.admin.txt_draft_notice")}</span>
</td>
<td className="py-space-md px-space-md text-right">
<div className="flex items-center justify-end gap-1.5">
<button className="h-8 px-3 rounded bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm font-bold transition-colors" type="button">
                  {t("pages.admin.txt_82")}</button>
<button className="h-8 px-2.5 rounded bg-surface-container-low hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors" type="button">
                  {t("pages.admin_matching.txt_23")}</button>
</div>
</td>
</tr>
{/* Matching Item 3: Partial Match Luxury Flat */}
<tr className="hover:bg-surface-container-low/50 transition-colors">
<td className="py-space-md px-space-md">
<div className="flex items-start gap-space-sm">
<span className="w-1.5 h-12 rounded-full bg-on-tertiary-container flex-shrink-0"></span>
<div>
<div className="flex items-center gap-1.5">
<span className="font-label-md text-label-md font-bold text-primary font-numerical-data">PROP-2088</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container font-label-sm text-[10px] text-on-surface font-semibold">{t("pages.admin.txt_83")}</span>
</div>
<div className="font-headline-sm text-[15px] font-semibold text-on-surface mt-0.5">{t("pages.admin.txt_84")}</div>
<div className="font-label-sm text-[11px] text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">pin_drop</span>
<span>{t("pages.admin.txt_khulshi")}</span>
</div>
</div>
</div>
</td>
<td className="py-space-md px-space-md">
<div>
<div className="flex items-center gap-1.5">
<span className="font-label-md text-label-md font-bold text-on-surface">{t("pages.admin.txt_86")}</span>
<span className="font-numerical-data text-label-sm text-on-surface-variant">#BUY-194</span>
</div>
<div className="font-body-sm text-on-surface-variant mt-0.5">{t("pages.admin.txt_-")}</div>
<div className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.admin.txt_87")}</div>
</div>
</td>
<td className="py-space-md px-space-md">
<div className="space-y-1">
<div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF7E8] text-[#B87708] font-label-sm text-[11px] font-bold">
<span className="material-symbols-outlined text-[14px]">tune</span>
<span>{t("pages.admin.txt_partial_match")}</span>
</div>
<div className="font-label-sm text-[11px] text-error font-medium">{t("pages.admin.txt_89")}</div>
</div>
</td>
<td className="py-space-md px-space-md">
<div className="font-numerical-data">
<div className="font-headline-sm text-[15px] text-primary font-bold">{t("pages.admin.txt_90")}<span className="font-normal text-body-sm text-on-surface-variant">{t("pages.admin.txt_62")}</span></div>
<div className="font-body-sm text-on-surface-variant">{t("pages.admin.txt_63")}<span className="text-on-surface font-semibold">{t("pages.admin.txt_91")}</span></div>
<div className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.admin.txt_92")}</div>
</div>
</td>
<td className="py-space-md px-space-md">
<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-secondary-fixed/40 text-secondary font-label-sm text-label-sm font-bold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                {t("pages.admin.txt_admin_review")}</span>
</td>
<td className="py-space-md px-space-md text-right">
<div className="flex items-center justify-end gap-1.5">
<button className="h-8 px-3 rounded bg-surface-container hover:bg-surface-container-high text-primary font-label-sm text-label-sm font-bold transition-colors" type="button">
                  {t("pages.admin.txt_93")}</button>
<button className="h-8 px-2.5 rounded bg-surface-container-low hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors" type="button">
                  {t("pages.admin.txt_94")}</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
</section>
{/* Split Section 2: Two-column Operational Workstation */}
<section className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
{/* Column Left: অনুমোদন অপেক্ষমান কিউ (Urgent Approvals Queue) */}
<div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-md">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-sm border-b border-surface-container">
<div>
<div className="flex items-center gap-2">
<h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">{t("pages.admin.txt_95")}</h3>
<span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-numerical-data text-label-sm font-bold">{t("pages.admin.txt_96")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin.txt_97")}</p>
</div>
{/* Filter Sub-tabs */}
<div className="inline-flex items-center p-0.5 rounded-lg bg-surface-container-low font-label-sm text-label-sm">
<button className="px-2.5 py-1 rounded bg-primary text-on-primary font-bold" type="button">{t("pages.admin.txt_98")}</button>
<button className="px-2.5 py-1 text-on-surface-variant hover:text-on-surface" type="button">{t("pages.admin.txt_99")}</button>
<button className="px-2.5 py-1 text-on-surface-variant hover:text-on-surface" type="button">{t("pages.admin.txt_100")}</button>
</div>
</div>
{/* Compact Urgent Action Review Rows */}
<div className="space-y-space-sm">
{/* Row 1: High Profile Institutional Agent */}
<div className="p-space-sm rounded-lg bg-surface-container-low/70 hover:bg-surface-container-low transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div className="flex items-start gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-primary-container text-surface-container-lowest flex items-center justify-center font-bold font-numerical-data">
              EPIC
            </div>
<div>
<div className="flex items-center gap-2 flex-wrap">
<span className="font-label-md text-label-md font-bold text-on-surface">{t("pages.admin.txt_101")}</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container font-label-sm text-[10px] text-primary font-bold">{t("pages.admin.txt_102")}</span>
<span className="font-label-sm text-[10px] text-on-surface-variant font-numerical-data">#REG-8841</span>
</div>
<div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {t("pages.admin.txt_103")}<span className="font-semibold text-on-surface">EPIC Properties Ltd.</span> {t("pages.admin.txt_104")}</div>
<div className="flex items-center gap-2 mt-1 text-[11px] font-numerical-data text-on-surface-variant">
<span>{t("pages.admin.txt_105")}</span>
<span>•</span>
<span className="text-[#1E8E5A] font-semibold flex items-center gap-0.5">
<span className="material-symbols-outlined text-[13px]">check_circle</span> {t("pages.admin.txt_nid")}</span>
</div>
</div>
</div>
<div className="flex items-center gap-1.5 self-end sm:self-center">
<button className="h-8 px-3 rounded bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-bold transition-colors" type="button">
              {t("pages.admin.txt_approve")}</button>
<button className="h-8 px-2.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-colors" type="button">
              {t("pages.admin_matching.txt_23")}</button>
</div>
</div>
{/* Row 2: Landowner with Plot CS/RS Verification */}
<div className="p-space-sm rounded-lg bg-surface-container-low/70 hover:bg-surface-container-low transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div className="flex items-start gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-bold">
<span className="material-symbols-outlined text-[22px]">real_estate_agent</span>
</div>
<div>
<div className="flex items-center gap-2 flex-wrap">
<span className="font-label-md text-label-md font-bold text-on-surface">{t("pages.admin.txt_108")}</span>
<span className="px-1.5 py-0.5 rounded bg-secondary-fixed/50 font-label-sm text-[10px] text-secondary font-bold">{t("pages.admin.txt_seller")}</span>
<span className="font-label-sm text-[10px] text-on-surface-variant font-numerical-data">#REG-8839</span>
</div>
<div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {t("pages.admin.txt_110")}</div>
<div className="flex items-center gap-2 mt-1 text-[11px] font-numerical-data text-on-surface-variant">
<span>{t("pages.admin.txt_111")}</span>
<span>•</span>
<span className="text-secondary font-semibold flex items-center gap-0.5">
<span className="material-symbols-outlined text-[13px]">pending</span> {t("pages.admin.txt_112")}</span>
</div>
</div>
</div>
<div className="flex items-center gap-1.5 self-end sm:self-center">
<button className="h-8 px-3 rounded bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-bold transition-colors" type="button">
              {t("nav.approvals")}</button>
<button className="h-8 px-2.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-colors" type="button">
              {t("pages.admin.txt_113")}</button>
</div>
</div>
{/* Row 3: Corporate Developer Org Approval */}
<div className="p-space-sm rounded-lg bg-surface-container-low/70 hover:bg-surface-container-low transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div className="flex items-start gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container text-primary flex items-center justify-center font-bold font-numerical-data">
              BTI
            </div>
<div>
<div className="flex items-center gap-2 flex-wrap">
<span className="font-label-md text-label-md font-bold text-on-surface">{t("pages.admin.txt_bti")}</span>
<span className="px-1.5 py-0.5 rounded bg-primary-container text-surface-container-lowest font-label-sm text-[10px] font-bold">{t("dashboard_extra.extra_196")}</span>
</div>
<div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {t("pages.admin.txt_tradctg2023892")}</div>
<div className="flex items-center gap-2 mt-1 text-[11px] font-numerical-data text-on-surface-variant">
<span>{t("pages.admin.txt_117")}</span>
<span>•</span>
<span className="text-[#1E8E5A] font-semibold flex items-center gap-0.5">
<span className="material-symbols-outlined text-[13px]">verified</span> {t("pages.admin.txt_rehab")}</span>
</div>
</div>
</div>
<div className="flex items-center gap-1.5 self-end sm:self-center">
<button className="h-8 px-3 rounded bg-primary hover:bg-primary-container text-on-primary font-label-sm text-label-sm font-bold transition-colors" type="button">
              {t("nav.approvals")}</button>
<button className="h-8 px-2.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-sm text-label-sm transition-colors" type="button">
              {t("pages.admin.txt_118")}</button>
</div>
</div>
</div>
<div className="pt-1 flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>{t("pages.admin.txt_119")}</span>
<a className="text-primary font-bold hover:underline flex items-center gap-0.5" href="#">
<span>{t("pages.admin.txt_120")}</span>
<span className="material-symbols-outlined text-[16px]">chevron_right</span>
</a></div>
</div>
{/* Column Right: আজকের ও আসন্ন সাইট পরিদর্শন সূচি (Site Inspections) */}
<div className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-space-md shadow-sm space-y-space-md flex flex-col justify-between">
<div className="space-y-1 pb-space-sm border-b border-surface-container">
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">{t("pages.admin.txt_121")}</h3>
<span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-[11px] font-bold">{t("pages.admin.txt_122")}</span>
</div>
<span className="material-symbols-outlined text-primary text-[20px]">calendar_today</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin.txt_123")}</p>
</div>
{/* Schedule Timeline Cards */}
<div className="space-y-space-sm flex-1">
{/* Inspection Item 1: Today */}
<div className="p-space-sm rounded-lg bg-surface-container-low border-l-4 border-secondary-container space-y-2">
<div className="flex items-center justify-between">
<span className="px-2 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[11px] font-bold">
              {t("pages.admin.txt_bst")}</span>
<span className="font-numerical-data font-label-md text-label-md font-bold text-primary">PROP-1024</span>
</div>
<div>
<div className="font-headline-sm text-[15px] font-semibold text-on-surface">{t("pages.admin.txt_agrabad_ca")}</div>
<div className="text-[12px] text-on-surface-variant mt-0.5">{t("pages.admin.txt_125")}</div>
</div>
<div className="grid grid-cols-2 gap-2 pt-1 border-t border-surface-container text-[11px]">
<div>
<span className="text-on-surface-variant block">{t("pages.admin.txt_126")}</span>
<span className="font-semibold text-on-surface font-numerical-data">{t("pages.admin.txt_byr-4091")}</span>
</div>
<div>
<span className="text-on-surface-variant block">{t("pages.admin.txt_128")}</span>
<span className="font-semibold text-on-surface">{t("pages.admin.txt_epic")}</span>
</div>
</div>
<div className="flex items-center justify-between pt-1">
<span className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.admin.txt_130")}<strong className="text-on-surface">{t("pages.admin.txt_senior_ops")}</strong></span>
<span className="px-2 py-0.5 rounded-full bg-[#EBF3FD] text-[#2F6FDE] font-label-sm text-[10px] font-bold uppercase tracking-wide">{t("pages.admin.txt_132")}</span>
</div>
</div>
{/* Inspection Item 2: Tomorrow */}
<div className="p-space-sm rounded-lg bg-surface-container-low border-l-4 border-primary space-y-2">
<div className="flex items-center justify-between">
<span className="px-2 py-0.5 rounded bg-surface-container text-primary font-label-sm text-[11px] font-bold">
              {t("pages.admin.txt_133")}</span>
<span className="font-numerical-data font-label-md text-label-md font-bold text-primary">PROP-1044</span>
</div>
<div>
<div className="font-headline-sm text-[15px] font-semibold text-on-surface">{t("pages.admin.txt_panchlaish_ra")}</div>
<div className="text-[12px] text-on-surface-variant mt-0.5">{t("pages.admin.txt_135")}</div>
</div>
<div className="grid grid-cols-2 gap-2 pt-1 border-t border-surface-container text-[11px]">
<div>
<span className="text-on-surface-variant block">{t("pages.admin.txt_136")}</span>
<span className="font-semibold text-on-surface font-numerical-data">{t("pages.admin.txt_byr-3810")}</span>
</div>
<div>
<span className="text-on-surface-variant block">{t("pages.admin.txt_138")}</span>
<span className="font-semibold text-on-surface">{t("pages.admin.txt_propertydesk_core")}</span>
</div>
</div>
<div className="flex items-center justify-between pt-1">
<span className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.admin.txt_140")}<strong className="text-on-surface">{t("pages.admin.txt_ctg-ga-11")}</strong></span>
<span className="px-2 py-0.5 rounded-full bg-[#EBF3FD] text-[#2F6FDE] font-label-sm text-[10px] font-bold uppercase tracking-wide">{t("pages.admin.txt_142")}</span>
</div>
</div>
</div>
{/* Action Button */}
<div className="pt-2">
<button className="w-full h-9 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-label-md text-label-md font-bold flex items-center justify-center gap-1.5 transition-colors" type="button">
<span className="material-symbols-outlined text-[18px]">add_location_alt</span>
<span>{t("pages.admin.txt_143")}</span>
</button>
</div>
</div>
</section>
{/* Section 3: Visual Representation / Land Allocation Analytics Summary */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-md">
<div>
<h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">{t("pages.admin.txt_144")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin.txt_145")}</p>
</div>
<div className="flex items-center gap-2">
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin.txt_146")}</span>
<span className="font-numerical-data font-headline-sm text-headline-sm text-primary font-bold">{t("pages.admin.txt_147")}</span>
</div>
</div>
{/* Graphical Breakdown Bar & Metric Tags */}
<div className="space-y-3">
{/* Segmented Bar Chart (Inline SVG Visual under 2KB) */}
<div className="w-full h-4 rounded-full bg-surface-container overflow-hidden flex">
<div className="h-full bg-primary" style={{"width":"38%"}} title={t("pages.admin.title_148")}></div>
<div className="h-full bg-secondary-container" style={{"width":"28%"}} title={t("pages.admin.title_149")}></div>
<div className="h-full bg-on-tertiary-container" style={{"width":"22%"}} title={t("pages.admin.title_150")}></div>
<div className="h-full bg-[#1E8E5A]" style={{"width":"12%"}} title={t("pages.admin.title_151")}></div>
</div>
{/* Legend & Exact Quantities */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm pt-2">
<div className="flex items-center gap-2">
<span className="w-3 h-3 rounded bg-primary"></span>
<div>
<div className="font-label-sm text-label-sm font-bold text-on-surface">{t("pages.admin.txt_152")}</div>
<div className="font-numerical-data text-[12px] text-on-surface-variant">{t("pages.admin.txt_153")}</div>
</div>
</div>
<div className="flex items-center gap-2">
<span className="w-3 h-3 rounded bg-secondary-container"></span>
<div>
<div className="font-label-sm text-label-sm font-bold text-on-surface">{t("pages.admin.txt_154")}</div>
<div className="font-numerical-data text-[12px] text-on-surface-variant">{t("pages.admin.txt_155")}</div>
</div>
</div>
<div className="flex items-center gap-2">
<span className="w-3 h-3 rounded bg-on-tertiary-container"></span>
<div>
<div className="font-label-sm text-label-sm font-bold text-on-surface">{t("pages.admin.txt_156")}</div>
<div className="font-numerical-data text-[12px] text-on-surface-variant">{t("pages.admin.txt_157")}</div>
</div>
</div>
<div className="flex items-center gap-2">
<span className="w-3 h-3 rounded bg-[#1E8E5A]"></span>
<div>
<div className="font-label-sm text-label-sm font-bold text-on-surface">{t("pages.admin.txt_158")}</div>
<div className={t("dashboard_extra.extra_197")}>{t("pages.admin.txt_159")}</div>
</div>
</div>
</div>
</div>
</section>
{/* System Security, API & Gateway Health Bar */}
<section className="rounded-xl bg-surface-container-high p-space-md text-on-surface flex flex-col md:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md flex-wrap">
{/* Node Status */}
<div className="flex items-center gap-2">
<div className="w-2.5 h-2.5 rounded-full bg-[#1E8E5A] animate-pulse"></div>
<span className="font-label-sm text-label-sm text-on-surface-variant font-bold uppercase tracking-wide">{t("pages.admin.txt_160")}</span>
<span className="font-numerical-data font-label-md text-label-md font-bold text-on-surface">CTG-DC-PRIMARY-01</span>
</div>
<div className="h-4 w-px bg-outline-variant/60 hidden md:block"></div>
{/* SMS Gateway */}
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-[#1E8E5A]">sms</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">SMS Gateway:</span>
<span className="px-1.5 py-0.5 rounded bg-[#E8F8F0] text-[#1E8E5A] font-numerical-data text-[10px] font-bold">CONNECTED (TELETALK/GP API)</span>
</div>
<div className="h-4 w-px bg-outline-variant/60 hidden md:block"></div>
{/* Central Database Sync */}
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-primary">dns</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin.txt_161")}</span>
<span className="font-numerical-data font-label-sm text-label-sm text-on-surface font-semibold">{t("pages.admin.txt_synced_uptime")}</span>
</div>
<div className="h-4 w-px bg-outline-variant/60 hidden md:block"></div>
{/* CDA Masterplan API */}
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-primary">map</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin.txt_cda_api")}</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-numerical-data text-[10px] font-bold">ACTIVE (GIS V2.1)</span>
</div>
</div>
{/* Cryptographic Timestamp */}
<div className="flex items-center gap-1.5 text-on-surface-variant font-numerical-data text-label-sm self-start md:self-center">
<span className="material-symbols-outlined text-[16px] text-secondary">encrypted</span>
<span>{t("pages.admin.txt_164")}</span>
<span className="font-bold text-on-surface">Today 11:45 AM BST</span>
</div>
</section>
</div>

      </div>
    </DashboardShell>
  );
}
