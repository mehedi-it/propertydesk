import { getLang, getT } from "@/lib/i18n/server";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  return (
    <DashboardShell role="developer" title="Developer Progress Tracker">
      <div className="w-full  bg-surface-bright min-h-screen">
        <div className="w-full px-space-lg py-space-md"><div className="flex flex-col w-full space-y-space-md">
{/* Breadcrumb & Status Pill Bar */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm bg-surface-container-low px-space-md py-space-sm rounded-lg">
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
<span className="hover:text-primary cursor-pointer transition-colors">{t("pages.admin_agents.txt_1")}</span>
<span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
<span className="text-primary font-semibold">{t("pages.developer_progress.txt_progress_pipeline")}</span>
<span className="text-outline-variant mx-1">/</span>
<span className="font-numerical-data text-label-sm text-secondary uppercase bg-secondary-fixed/40 px-1.5 py-0.5 rounded">JV Pipeline Active</span>
</div>
<div className="flex items-center gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
<span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
<span className="font-medium text-on-surface">{t("pages.developer_progress.txt_2")}</span>
<span className="text-outline-variant">•</span>
<span className="font-numerical-data text-outline">{t("pages.developer_progress.txt_rehab-ctg-782-jv")}</span>
</div>
</div>
{/* Header & KPI Executive Ribbon */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm space-y-space-md">
<div className="flex flex-col lg:flex-row lg:items-start justify-between gap-space-md">
<div className="space-y-space-xs max-w-3xl">
<div className="inline-flex items-center gap-space-xs px-2.5 py-1 rounded bg-primary-container text-on-primary font-label-sm text-label-sm uppercase tracking-wider">
<span className="material-symbols-outlined text-[16px] text-secondary-container">domain_verification</span>
<span>{t("pages.developer_progress.txt_institutional_jv_protocol")}</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-primary font-bold">
          {t("pages.developer_progress.txt_jv_deal_progress_amp_milestone")}</h1>
<p className="font-body-md text-body-md text-on-surface-variant">
          {t("pages.developer_progress.txt_6")}</p>
</div>
{/* Action Button Group */}
<div className="flex flex-wrap items-center gap-space-xs self-start lg:self-center">
<button className="h-9 px-space-md rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center gap-space-xs transition-colors">
<span className="material-symbols-outlined text-[18px] text-secondary">visibility</span>
<span>{t("pages.developer_progress.txt_7")}</span>
</button>
<button className="h-9 px-space-md rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md flex items-center gap-space-xs transition-colors">
<span className="material-symbols-outlined text-[18px] text-on-tertiary-container">draw</span>
<span>{t("dashboard_extra.extra_175")}</span>
</button>
<button className="h-9 px-space-md rounded bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md flex items-center gap-space-xs transition-colors shadow-sm">
<span className="material-symbols-outlined text-[18px] text-secondary-fixed">download</span>
<span>{t("pages.developer_progress.txt_9")}</span>
</button>
</div>
</div>
{/* Active Deals Summary Ribbon */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm pt-space-xs">
<div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wide">{t("pages.developer_progress.txt_10")}</div>
<div className="font-headline-md text-headline-md text-primary font-bold">{t("pages.agent.txt_25")}<span className="font-label-md text-label-md text-outline font-normal">{t("pages.developer_progress.txt_11")}</span></div>
</div>
<span className="material-symbols-outlined text-[28px] text-secondary">sync_alt</span>
</div>
<div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wide">{t("pages.developer_progress.txt_12")}</div>
<div className="font-headline-md text-headline-md text-primary font-bold">{t("pages.developer_progress.txt_13")}<span className="font-label-md text-label-md text-outline font-normal">{t("pages.developer_progress.txt_14")}</span></div>
</div>
<span className="material-symbols-outlined text-[28px] text-on-tertiary-container">fact_check</span>
</div>
<div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wide">{t("pages.developer_progress.txt_15")}</div>
<div className="font-headline-md text-headline-md text-primary font-bold">{t("pages.buyer.txt_13")}<span className="font-label-md text-label-md text-outline font-normal">{t("pages.developer_progress.txt_16")}</span></div>
</div>
<span className="material-symbols-outlined text-[28px] text-secondary-container">workspace_premium</span>
</div>
</div>
</div>
{/* Deal Selection Segmented Selector */}
<div className="bg-surface-container-lowest p-space-xs rounded-xl shadow-sm">
<div className="grid grid-cols-1 lg:grid-cols-3 gap-space-xs" role="tablist">
{/* Tab 1: Active */}
<button aria-selected="true" className="relative text-left p-space-sm rounded-lg bg-surface-container text-primary transition-all shadow-sm flex flex-col gap-0.5" role="tab">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm font-bold text-secondary uppercase tracking-wider">{t("pages.developer_progress.txt_prop-1088")}</span>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[10px] font-bold">{t("pages.developer_progress.txt_18")}</span>
</div>
<div className="font-label-lg text-label-lg font-bold text-on-surface truncate">{t("pages.developer_progress.txt_19")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-secondary">location_on</span>
<span>{t("pages.developer_progress.txt_20")}</span>
</div>
<div className="absolute left-0 top-2 bottom-2 w-1 bg-secondary rounded-r"></div>
</button>
{/* Tab 2: Secondary Review */}
<button aria-selected="false" className="text-left p-space-sm rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-on-surface-variant transition-all flex flex-col gap-0.5" role="tab">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm font-semibold text-outline uppercase tracking-wider">{t("pages.developer_progress.txt_prop-2058")}</span>
<span className="px-2 py-0.5 rounded-full bg-surface-variant text-on-surface-variant font-label-sm text-[10px] font-semibold">{t("pages.developer_progress.txt_22")}</span>
</div>
<div className="font-label-lg text-label-lg font-bold text-on-surface truncate">{t("pages.developer_progress.txt_23")}</div>
<div className="font-body-sm text-body-sm text-outline flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">location_on</span>
<span>{t("pages.developer.txt_38")}</span>
</div>
</button>
{/* Tab 3: Completed Deal */}
<button aria-selected="false" className="text-left p-space-sm rounded-lg bg-surface-container-lowest hover:bg-surface-container-low text-on-surface-variant transition-all flex flex-col gap-0.5" role="tab">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm font-semibold text-outline uppercase tracking-wider">{t("pages.developer_progress.txt_prop-1018")}</span>
<span className="px-2 py-0.5 rounded-full bg-secondary-container/30 text-on-secondary-container font-label-sm text-[10px] font-semibold">{t("pages.developer_progress.txt_25")}</span>
</div>
<div className="font-label-lg text-label-lg font-bold text-on-surface truncate">{t("pages.developer_progress.txt_26")}</div>
<div className="font-body-sm text-body-sm text-outline flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">location_on</span>
<span>{t("pages.developer_progress.txt_27")}</span>
</div>
</button>
</div>
</div>
{/* Mandatory 5-Stage Stepper & Lifecycle Tracker */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm space-y-space-md">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs pb-space-xs">
<div>
<div className="flex items-center gap-space-xs">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developer_progress.txt_28")}</span>
<span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant">{t("pages.developer_progress.txt_-_dreq-31")}</span>
</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_176")}</div>
</div>
<div className="flex items-center gap-2 text-on-surface font-label-sm text-label-sm">
<span className="px-2 py-1 rounded bg-secondary-fixed/50 text-on-secondary-fixed font-semibold">{t("pages.developer_progress.txt_31")}</span>
</div>
</div>
{/* Stepper Graphic Cards (5 Stages) */}
<div className="grid grid-cols-1 md:grid-cols-5 gap-space-sm relative">
{/* Stage 1: Completed */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col justify-between space-y-space-xs">
<div>
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary font-bold">{t("pages.developer_progress.txt_32")}</span>
<span className="material-symbols-outlined text-[20px] text-secondary">check_circle</span>
</div>
<h2 className="font-label-lg text-label-lg font-bold text-primary mt-1">{t("pages.developer_progress.txt_matched")}</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-snug">{t("pages.developer_progress.txt_dreq-31")}</p>
</div>
<div className="pt-space-xs">
<span className="font-numerical-data text-label-sm text-on-surface font-semibold bg-surface-container-lowest px-2 py-0.5 rounded inline-block">{t("pages.developer_progress.txt_35")}</span>
</div>
</div>
{/* Stage 2: Completed */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col justify-between space-y-space-xs">
<div>
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary font-bold">{t("pages.developer_progress.txt_36")}</span>
<span className="material-symbols-outlined text-[20px] text-secondary">check_circle</span>
</div>
<h2 className="font-label-lg text-label-lg font-bold text-primary mt-1">{t("pages.developer_progress.txt_37")}</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1 leading-snug">{t("pages.developer_progress.txt_38")}</p>
</div>
<div className="pt-space-xs">
<span className="font-numerical-data text-label-sm text-on-surface font-semibold bg-surface-container-lowest px-2 py-0.5 rounded inline-block">{t("pages.developer_progress.txt_39")}</span>
</div>
</div>
{/* Stage 3: In Progress (Active) */}
<div className="p-space-sm rounded-lg bg-primary-container text-surface-bright flex flex-col justify-between space-y-space-xs shadow-md">
<div>
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary-container font-bold uppercase tracking-wider">{t("pages.developer_progress.txt_40")}</span>
<span className="material-symbols-outlined text-[20px] text-secondary-container">pending</span>
</div>
<h2 className="font-label-lg text-label-lg font-bold text-surface-bright mt-1">{t("pages.developer_progress.txt_41")}</h2>
<p className="font-body-sm text-body-sm text-surface-variant mt-1 leading-snug">{t("pages.developer_progress.txt_42")}</p>
</div>
<div className="pt-space-xs">
<span className="font-numerical-data text-label-sm text-on-secondary-fixed font-bold bg-secondary-container px-2 py-0.5 rounded inline-block">{t("pages.developer_progress.txt_43")}</span>
</div>
</div>
{/* Stage 4: Pending */}
<div className="p-space-sm rounded-lg bg-surface-container-lowest text-on-surface-variant flex flex-col justify-between space-y-space-xs opacity-75">
<div>
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-outline font-semibold">{t("pages.developer_progress.txt_44")}</span>
<span className="material-symbols-outlined text-[20px] text-outline">schedule</span>
</div>
<h2 className="font-label-lg text-label-lg font-semibold text-on-surface mt-1">{t("pages.developer_progress.txt_loi")}</h2>
<p className="font-body-sm text-body-sm text-outline mt-1 leading-snug">{t("pages.developer_progress.txt_45")}</p>
</div>
<div className="pt-space-xs">
<span className="font-numerical-data text-label-sm text-outline bg-surface-container px-2 py-0.5 rounded inline-block">{t("pages.developer_progress.txt_pending")}</span>
</div>
</div>
{/* Stage 5: Pending Final */}
<div className="p-space-sm rounded-lg bg-surface-container-lowest text-on-surface-variant flex flex-col justify-between space-y-space-xs opacity-75">
<div>
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-outline font-semibold">{t("pages.developer_progress.txt_47")}</span>
<span className="material-symbols-outlined text-[20px] text-outline">verified</span>
</div>
<h2 className="font-label-lg text-label-lg font-semibold text-on-surface mt-1">{t("pages.developer_progress.txt_48")}</h2>
<p className="font-body-sm text-body-sm text-outline mt-1 leading-snug">{t("pages.developer_progress.txt_-_-")}</p>
</div>
<div className="pt-space-xs">
<span className="font-numerical-data text-label-sm text-outline bg-surface-container px-2 py-0.5 rounded inline-block">{t("pages.developer_progress.txt_50")}</span>
</div>
</div>
</div>
{/* Active Stage Context Bar */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
<div className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[24px] mt-0.5 shrink-0">engineering</span>
<div>
<div className="font-label-md text-label-md font-bold text-primary">{t("pages.developer_progress.txt_stage_3_execution_protocol")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">
            {t("pages.developer_progress.txt_52")}<span className="font-semibold text-on-surface">{t("pages.developer_progress.txt_53")}</span> {t("pages.developer_progress.txt_54")}<span className="font-semibold text-on-surface">{t("dashboard_extra.extra_177")}</span>{t("pages.developer_progress.txt_56")}</div>
</div>
</div>
<div className="flex items-center gap-space-xs shrink-0">
<span className="font-label-sm text-label-sm text-secondary font-bold bg-secondary-fixed/30 px-2.5 py-1 rounded">{t("pages.developer_progress.txt_57")}</span>
</div>
</div>
</div>
{/* Detailed Milestone & Audit Activity Log Split */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-md items-start">
{/* Left Sub-panel (65% -> col-span-8 approx) */}
<div className="lg:col-span-8 space-y-space-md">
{/* Legal & Admin Compliance Dossier */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm space-y-space-md">
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[22px] text-primary">gavel</span>
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">
              {t("pages.developer_progress.txt_compliance_dossier")}</h2>
</div>
<span className="px-2 py-0.5 rounded bg-surface-container-high font-label-sm text-label-sm text-on-surface font-semibold">{t("pages.developer_progress.txt_59")}</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
{/* Record 1 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-start gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-lowest flex items-center justify-center text-secondary shrink-0 shadow-xs">
<span className="material-symbols-outlined text-[18px]">verified</span>
</div>
<div className="min-w-0 flex-1">
<div className="font-label-md text-label-md font-bold text-primary truncate">{t("pages.developer_progress.txt_60")}</div>
<div className="font-body-sm text-body-sm text-secondary font-semibold">{t("pages.developer_progress.txt_clear_title")}</div>
<div className="font-label-sm text-[11px] text-outline mt-0.5">{t("dashboard_extra.extra_178")}</div>
</div>
</div>
{/* Record 2 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-start gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-lowest flex items-center justify-center text-secondary shrink-0 shadow-xs">
<span className="material-symbols-outlined text-[18px]">verified</span>
</div>
<div className="min-w-0 flex-1">
<div className="font-label-md text-label-md font-bold text-primary truncate">{t("pages.developer_progress.txt_62")}</div>
<div className="font-body-sm text-body-sm text-secondary font-semibold">{t("pages.developer_progress.txt_63")}</div>
<div className="font-label-sm text-[11px] text-outline mt-0.5">{t("pages.developer_progress.txt_64")}</div>
</div>
</div>
{/* Record 3 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-start gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-lowest flex items-center justify-center text-secondary shrink-0 shadow-xs">
<span className="material-symbols-outlined text-[18px]">verified</span>
</div>
<div className="min-w-0 flex-1">
<div className="font-label-md text-label-md font-bold text-primary truncate">{t("pages.developer_progress.txt_65")}</div>
<div className="font-body-sm text-body-sm text-secondary font-semibold">{t("pages.developer_progress.txt_cda_residential_zone")}</div>
<div className="font-label-sm text-[11px] text-outline mt-0.5">{t("pages.developer_progress.txt_67")}</div>
</div>
</div>
{/* Record 4 */}
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-start gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container-lowest flex items-center justify-center text-secondary shrink-0 shadow-xs">
<span className="material-symbols-outlined text-[18px]">verified</span>
</div>
<div className="min-w-0 flex-1">
<div className="font-label-md text-label-md font-bold text-primary truncate">{t("pages.developer_progress.txt_68")}</div>
<div className="font-body-sm text-body-sm text-secondary font-semibold">{t("pages.developer_progress.txt_69")}</div>
<div className="font-label-sm text-[11px] text-outline mt-0.5">{t("pages.developer_progress.txt_70")}</div>
</div>
</div>
</div>
</div>
{/* Commercial & JV Deal Summary Matrix */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm space-y-space-md">
<div className="flex items-center justify-between pb-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[22px] text-primary">handshake</span>
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">
              {t("pages.developer_progress.txt_71")}</h2>
</div>
<span className="font-label-sm text-label-sm text-secondary font-bold bg-secondary-fixed/40 px-2 py-0.5 rounded">{t("pages.developer_progress.txt_72")}</span>
</div>
{/* Metrics Spec Table Layout */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-space-sm">
<div className="p-space-sm rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.developer_progress.txt_73")}</span>
<span className="font-numerical-data text-headline-sm text-primary font-bold block mt-1">{t("pages.developer_progress.txt_74")}</span>
<span className="font-body-sm text-body-sm text-outline">{t("pages.developer_progress.txt_75")}</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.developer_progress.txt_far")}</span>
<span className="font-numerical-data text-headline-sm text-primary font-bold block mt-1">{t("pages.developer_progress.txt_77")}</span>
<span className="font-body-sm text-body-sm text-outline">{t("pages.developer_progress.txt_78")}</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.developer_progress.txt_79")}</span>
<span className="font-numerical-data text-headline-sm text-primary font-bold block mt-1">{t("pages.developer_progress.txt_80")}</span>
<span className="font-body-sm text-body-sm text-outline">{t("pages.developer_progress.txt_81")}</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.developer_progress.txt_82")}</span>
<span className="font-numerical-data text-headline-sm text-primary font-bold block mt-1">{t("pages.developer_progress.txt_80")}</span>
<span className="font-body-sm text-body-sm text-outline">{t("pages.developer_progress.txt_83")}</span>
</div>
</div>
{/* Structural Property Metadata Grid (No Consumer Imagery) */}
<div className="bg-surface-container-low p-space-md rounded-lg space-y-space-xs">
<div className="flex items-center justify-between">
<div className="font-label-md text-label-md font-bold text-on-surface">{t("pages.developer_progress.txt_84")}</div>
<span className="font-label-sm text-label-sm text-outline font-numerical-data">{t("pages.developer_progress.txt_85")}</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm text-on-surface-variant font-body-sm text-body-sm pt-1">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">alt_route</span>
<span>{t("pages.developer_progress.txt_86")}<b>{t("pages.developer_progress.txt_87")}</b></span>
</div>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">straighten</span>
<span>{t("pages.developer_progress.txt_88")}<b>{t("pages.developer_progress.txt_89")}</b></span>
</div>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">terrain</span>
<span>{t("pages.developer_progress.txt_90")}<b>{t("pages.developer_progress.txt_91")}</b></span>
</div>
</div>
</div>
{/* Inline SVG Visualization: Space Allocation Chart */}
<div className="bg-surface-container-low p-space-md rounded-lg space-y-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-bold text-on-surface">{t("pages.developer_progress.txt_allocation_ratio")}</span>
<span className="font-label-sm text-label-sm text-secondary font-bold">{t("dashboard_extra.extra_179")}</span>
</div>
{/* Bar distribution chart */}
<div className="w-full bg-surface-container-highest h-4 rounded-full overflow-hidden flex">
<div className="bg-primary-container h-full" style={{"width":"50%"}}></div>
<div className="bg-secondary-container h-full" style={{"width":"50%"}}></div>
</div>
<div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
<div className="flex items-center gap-1.5">
<div className="w-3 h-3 rounded-full bg-primary-container"></div>
<span>{t("dashboard_extra.extra_180")}</span>
</div>
<div className="flex items-center gap-1.5">
<div className="w-3 h-3 rounded-full bg-secondary-container"></div>
<span>{t("pages.developer_progress.txt_-")}</span>
</div>
</div>
</div>
</div>
</div>
{/* Right Sub-panel (35% -> col-span-4 approx) */}
<div className="lg:col-span-4 space-y-space-md">
{/* Assigned Liaison Officer */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm space-y-space-md">
<div className="flex items-center justify-between pb-space-xs">
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">
            {t("pages.developer_progress.txt_93")}</h2>
<span className="material-symbols-outlined text-[20px] text-secondary">support_agent</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-start gap-space-sm">
<div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center font-headline-sm text-on-primary font-bold shrink-0">
            {t("pages.agent.txt_114")}</div>
<div className="min-w-0 flex-1">
<div className="flex items-center gap-1">
<div className="font-label-lg text-label-lg font-bold text-primary truncate">{t("pages.agent.txt_115")}</div>
<span className="material-symbols-outlined text-[16px] text-secondary shrink-0">verified</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Senior Land Verification Officer</p>
<p className="font-label-sm text-[11px] text-outline">PropertyDesk Institutional Exchange</p>
</div>
</div>
<div className="space-y-space-xs font-body-sm text-body-sm text-on-surface">
<div className="flex items-center justify-between p-2 rounded bg-surface-container-low">
<span className="text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">call</span>
<span>{t("pages.developer_progress.txt_94")}</span>
</span>
<span className="font-numerical-data font-semibold text-primary">+880 1819-987654</span>
</div>
<div className="flex items-center justify-between p-2 rounded bg-surface-container-low">
<span className="text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">badge</span>
<span>{t("pages.developer_progress.txt_95")}</span>
</span>
<span className="font-numerical-data font-semibold text-primary">{t("pages.developer_progress.txt_96")}</span>
</div>
<div className="flex items-center justify-between p-2 rounded bg-surface-container-low">
<span className="text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">mail</span>
<span>{t("pages.developer_progress.txt_97")}</span>
</span>
<span className="font-numerical-data font-semibold text-primary text-label-sm">audit.ctg@propertydesk.mehediit.com</span>
</div>
</div>
</div>
{/* Next Action Required */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm space-y-space-md">
<div className="flex items-center gap-space-xs text-primary pb-space-xs">
<span className="material-symbols-outlined text-secondary text-[22px]">notification_important</span>
<h2 className="font-headline-sm text-headline-sm font-bold">{t("pages.developer_progress.txt_next_action")}</h2>
</div>
<div className="p-space-sm rounded-lg bg-secondary-fixed/30 text-on-secondary-fixed space-y-space-xs">
<div className="flex items-center gap-1.5 font-label-md text-label-md font-bold">
<span className="material-symbols-outlined text-[18px]">event</span>
<span>{t("pages.developer_progress.txt_99")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-secondary-fixed/90 leading-snug">
            {t("pages.developer_progress.txt_100")}</p>
</div>
<button className="w-full h-11 rounded-lg bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-xs shadow-sm transition-colors">
<span className="material-symbols-outlined text-[20px]">calendar_month</span>
<span>{t("pages.developer_progress.txt_101")}</span>
</button>
</div>
{/* Fiduciary Non-Disclosure & Security Box */}
<div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm space-y-space-xs">
<div className="flex items-center gap-space-xs text-on-surface font-label-md text-label-md font-bold">
<span className="material-symbols-outlined text-[18px] text-secondary">lock</span>
<span>{t("pages.developer_progress.txt_fiduciary_non-disclosure")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
          {t("pages.developer_progress.txt_propertydesk")}</p>
<div className="pt-space-xs flex items-center gap-1 font-label-sm text-[11px] text-outline">
<span className="material-symbols-outlined text-[14px]">encrypted</span>
<span>{t("pages.developer_progress.txt_-_--")}</span>
</div>
</div>
</div>
</div>
</div>
</div>
      </div>
    </DashboardShell>
  );
}
