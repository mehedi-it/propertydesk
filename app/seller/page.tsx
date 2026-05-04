import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/dashboard-shell";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="seller" title="Seller Overview">
      <div className="w-full  px-space-lg bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-space-xl">
{/* Top Utility Context & Sub-Header */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md py-space-lg">
<div className="flex flex-col">
<div className="flex items-center gap-2">
<span className="px-2 py-0.5 rounded text-label-sm font-label-sm bg-primary/10 text-primary">CTG-SLR-3021</span>
<span className="flex items-center gap-1 px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container-high text-on-surface-variant">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
          {t("pages.seller.txt_1")}</span>
</div>
<h1 className="text-headline-lg font-headline-lg text-primary mt-1">{t("pages.seller.txt_2")}<span className="text-outline text-headline-sm font-headline-sm">| Seller Overview</span></h1>
<p className="text-body-md font-body-md text-on-surface-variant mt-0.5">{t("pages.seller.txt_3")}</p>
</div>
<div className="flex items-center gap-space-sm self-start md:self-auto">
<button className="flex items-center gap-1.5 px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-primary shadow-sm hover:bg-surface-container-low transition-colors text-label-lg font-label-lg" type="button">
<span className="material-symbols-outlined text-[18px]">file_download</span>
<span>{t("pages.seller.txt_4")}</span>
</button>
<Link href="/post-property" className="flex items-center gap-2 px-space-md py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container shadow-md transition-all text-label-lg font-label-lg">
<span className="material-symbols-outlined text-[20px] text-secondary-fixed">add_circle</span>
<span>{t("pages.seller.txt_5")}</span>
</Link></div>
</div>
{/* Executive Stat Cards (4-Up Grid) */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/* Stat 1: Total Posts */}
<div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<span className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller.txt_6")}<span className="text-outline block text-label-sm font-label-sm">Total Properties</span></span>
<div className="w-9 h-9 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">inventory_2</span>
</div>
</div>
<div className="mt-4 flex items-baseline justify-between">
<div className="text-headline-xl font-headline-xl text-primary font-numerical-data">{t("pages.admin.txt_37")}<span className="text-body-md font-body-md text-outline">{t("pages.admin_approvals.txt_9")}</span></div>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant">{t("pages.seller.txt_7")}</span>
</div>
<div className="mt-3 pt-2 text-label-sm font-label-sm text-outline-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-primary">analytics</span>
<span>{t("pages.seller.txt_8")}</span>
</div>
</div>
{/* Stat 2: Pending Approval */}
<div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<span className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller.txt_9")}<span className="text-outline block text-label-sm font-label-sm">Pending Verification</span></span>
<div className="w-9 h-9 rounded-lg bg-secondary-container/20 flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[20px]">pending_actions</span>
</div>
</div>
<div className="mt-4 flex items-baseline justify-between">
<div className="text-headline-xl font-headline-xl text-secondary font-numerical-data">{t("pages.buyer.txt_13")}<span className="text-body-md font-body-md text-outline">{t("pages.admin_approvals.txt_9")}</span></div>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded-full bg-secondary-container/20 text-on-secondary-container">{t("pages.seller.txt_10")}</span>
</div>
<div className="mt-3 pt-2 text-label-sm font-label-sm text-on-surface-variant truncate">
<span className="font-bold text-primary">PROP-2055</span> {t("pages.seller.txt_11")}</div>
</div>
{/* Stat 3: Active Listings */}
<div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<span className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller.txt_12")}<span className="text-outline block text-label-sm font-label-sm">Live in Aggregation</span></span>
<div className="w-9 h-9 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">verified</span>
</div>
</div>
<div className="mt-4 flex items-baseline justify-between">
<div className="text-headline-xl font-headline-xl text-primary font-numerical-data">{t("pages.admin.txt_39")}<span className="text-body-md font-body-md text-outline">{t("pages.admin_approvals.txt_9")}</span></div>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-primary">{t("dashboard_extra.extra_67")}</span>
</div>
<div className="mt-3 pt-2 text-label-sm font-label-sm text-outline flex items-center justify-between">
<span>{t("pages.seller.txt_14")}</span>
<span className="text-primary font-bold">{t("pages.seller.txt_15")}</span>
</div>
</div>
{/* Stat 4: Correction Requested */}
<div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
<div className="flex items-start justify-between">
<span className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller.txt_16")}<span className="text-outline block text-label-sm font-label-sm">Correction Requested</span></span>
<div className="w-9 h-9 rounded-lg bg-error-container flex items-center justify-center text-error">
<span className="material-symbols-outlined text-[20px]">assignment_late</span>
</div>
</div>
<div className="mt-4 flex items-baseline justify-between">
<div className="text-headline-xl font-headline-xl text-error font-numerical-data">{t("pages.buyer.txt_13")}<span className="text-body-md font-body-md text-outline">{t("pages.admin_approvals.txt_9")}</span></div>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded-full bg-error-container text-on-error-container">{t("pages.seller.txt_17")}</span>
</div>
<div className="mt-3 pt-2 text-label-sm font-label-sm text-error truncate">
<span className="font-bold">PROP-2041</span> {t("dashboard_extra.extra_68")}</div>
</div>
</div>
{/* Main Content Mosaic Layout: 8 cols (Recent Updates) / 4 cols (Compliance & Audit + Feed) */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mt-space-lg">
{/* Left Column: Recent Property Status Updates (8 Cols) */}
<div className="lg:col-span-8 flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller.txt_18")}</h2>
</div>
<a className="text-label-md font-label-lg text-primary hover:underline flex items-center gap-1" href="#">
          {t("pages.seller.txt_19")}<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</a></div>
{/* Action Required Banner (Sticky alert style for PROP-2041) */}
<div className="p-space-md rounded-xl bg-error-container/20 text-on-surface flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md shadow-sm">
<div className="flex items-start gap-3">
<div className="w-10 h-10 rounded-lg bg-error text-on-error flex-shrink-0 flex items-center justify-center mt-0.5">
<span className="material-symbols-outlined text-[22px]">warning</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-2">
<span className="text-label-lg font-label-lg text-error">{t("pages.seller.txt_20")}</span>
<span className="text-label-sm font-label-sm px-2 py-0.2 rounded bg-surface-container-lowest text-primary font-bold">PROP-2041</span>
</div>
<p className="text-body-sm font-body-sm text-on-surface-variant mt-0.5">
              {t("pages.seller.txt_21")}<span className="italic text-on-surface">{t("pages.seller.txt_22")}</span>
</p>
</div>
</div>
<button className="px-space-md py-2 rounded-lg bg-error text-on-error hover:bg-error/90 text-label-md font-label-lg flex items-center gap-1.5 flex-shrink-0 shadow-sm transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">edit_document</span>
<span>{t("pages.seller.txt_23")}</span>
</button>
</div>
{/* Verified Structured Data Cards List (Strictly Text-Only, NO Listing Photos) */}
<div className="flex flex-col gap-space-md">
{/* Card 1: PROP-2041 (Correction Requested) */}
<div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden flex flex-col">
<div className="flex">
{/* Structural Accent Stripe */}
<div className="w-1.5 bg-error flex-shrink-0"></div>
<div className="p-space-md flex-1 flex flex-col gap-3">
<div className="flex flex-wrap items-center justify-between gap-2">
<div className="flex items-center gap-2">
<span className="text-numerical-data font-numerical-data text-primary font-bold">PROP-2041</span>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-semibold">{t("pages.agent.txt_correction_requested")}</span>
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller.txt_24")}</span>
</div>
<div className="flex items-center gap-1">
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant">{t("home.search.resPlot")}</span>
</div>
</div>
{/* Metadata Grid */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm bg-surface-container-low/50 p-space-sm rounded-lg">
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_location")}</span>
<span className="text-body-md font-label-lg text-primary">{t("pages.seller.txt_26")}</span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_land_area")}</span>
<span className="text-body-md font-numerical-data text-primary">{t("pages.seller.txt_28")}<span className="text-outline text-label-sm font-label-sm">{t("pages.seller.txt_29")}</span></span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_expected_total")}</span>
<span className="text-body-md font-numerical-data text-primary">{t("pages.seller.txt_31")}</span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_per_katha")}</span>
<span className="text-body-md font-numerical-data text-on-surface-variant">{t("pages.seller.txt_33")}</span>
</div>
</div>
{/* Footer with audit logs */}
<div className="flex flex-wrap items-center justify-between gap-2 pt-1">
<div className="flex items-center gap-2 text-body-sm font-body-sm text-outline">
<span className="material-symbols-outlined text-[16px] text-error">info</span>
<span>{t("pages.seller.txt_34")}</span>
</div>
<div className="flex items-center gap-2">
<button className="px-space-sm py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-primary text-label-sm font-label-lg transition-colors" type="button">
                    {t("pages.seller.txt_35")}</button>
<button className="px-space-md py-1.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container text-label-sm font-label-lg flex items-center gap-1 transition-colors" type="button">
<span className="material-symbols-outlined text-[14px]">edit</span>
<span>{t("pages.seller.txt_edit_listing")}</span>
</button>
</div>
</div>
</div>
</div>
</div>
{/* Card 2: PROP-2055 (Pending Approval) */}
<div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden flex flex-col">
<div className="flex">
{/* Structural Accent Stripe (Amber) */}
<div className="w-1.5 bg-secondary-container flex-shrink-0"></div>
<div className="p-space-md flex-1 flex flex-col gap-3">
<div className="flex flex-wrap items-center justify-between gap-2">
<div className="flex items-center gap-2">
<span className="text-numerical-data font-numerical-data text-primary font-bold">PROP-2055</span>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded-full bg-secondary-container/20 text-on-secondary-container font-semibold">{t("pages.seller.txt_pending_verification")}</span>
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller.txt_bst")}</span>
</div>
<div className="flex items-center gap-1">
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant">{t("pages.seller.txt_39")}</span>
</div>
</div>
{/* Metadata Grid */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm bg-surface-container-low/50 p-space-sm rounded-lg">
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_location")}</span>
<span className="text-body-md font-label-lg text-primary">{t("pages.seller.txt_40")}</span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_land_area")}</span>
<span className="text-body-md font-numerical-data text-primary">{t("pages.seller.txt_41")}<span className="text-outline text-label-sm font-label-sm">{t("pages.seller.txt_42")}</span></span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_expected_total")}</span>
<span className="text-body-md font-numerical-data text-primary">{t("pages.seller.txt_43")}</span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_per_katha")}</span>
<span className="text-body-md font-numerical-data text-on-surface-variant">{t("pages.seller.txt_44")}</span>
</div>
</div>
{/* Admin Verification Stepper Inline */}
<div className="flex flex-wrap items-center justify-between gap-2 pt-1">
<div className="flex items-center gap-3 text-label-sm font-label-sm text-on-surface-variant">
<span className="flex items-center gap-1 text-primary font-bold">
<span className="material-symbols-outlined text-[16px] text-secondary">hourglass_top</span>
<span>{t("pages.seller.txt_45")}</span>
</span>
<span className="text-outline">{t("dashboard_extra.extra_69")}</span>
</div>
<div className="flex items-center gap-2">
<button className="px-space-sm py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-primary text-label-sm font-label-lg transition-colors" type="button">
                    {t("pages.seller.txt_46")}</button>
</div>
</div>
</div>
</div>
</div>
{/* Card 3: PROP-1024 (Active & Live) */}
<div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden flex flex-col">
<div className="flex">
{/* Structural Accent Stripe (Deep Navy / Live Verified) */}
<div className="w-1.5 bg-primary flex-shrink-0"></div>
<div className="p-space-md flex-1 flex flex-col gap-3">
<div className="flex flex-wrap items-center justify-between gap-2">
<div className="flex items-center gap-2">
<span className="text-numerical-data font-numerical-data text-primary font-bold">PROP-1024</span>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-primary font-semibold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                    {t("pages.admin_properties_new.txt_active")}</span>
<span className="text-label-sm font-label-sm px-1.5 py-0.5 rounded bg-surface-container-high text-primary font-bold">{t("pages.buyer_wishlist.txt_verified")}</span>
</div>
<div className="flex items-center gap-1">
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant">{t("pages.seller.txt_47")}</span>
</div>
</div>
{/* Metadata Grid */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm bg-surface-container-low/50 p-space-sm rounded-lg">
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_location")}</span>
<span className="text-body-md font-label-lg text-primary">{t("pages.agent_submit.txt_ca")}</span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_land_area")}</span>
<span className="text-body-md font-numerical-data text-primary">{t("pages.seller.txt_48")}<span className="text-outline text-label-sm font-label-sm">{t("pages.seller.txt_49")}</span></span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_total_ask")}</span>
<span className="text-body-md font-numerical-data text-primary">{t("pages.seller.txt_51")}</span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_per_katha")}</span>
<span className="text-body-md font-numerical-data text-on-surface-variant">{t("pages.seller.txt_52")}</span>
</div>
</div>
{/* Buyer Matching & Site Visit Metrics */}
<div className="flex flex-wrap items-center justify-between gap-2 pt-1">
<div className="flex items-center gap-4 text-label-sm font-label-sm">
<span className="flex items-center gap-1.5 text-primary font-bold bg-surface-container-high/60 px-2 py-1 rounded">
<span className="material-symbols-outlined text-[16px] text-secondary">handshake</span>
<span>{t("pages.seller.txt_53")}</span>
</span>
<span className="flex items-center gap-1.5 text-on-surface-variant bg-surface-container-low px-2 py-1 rounded">
<span className="material-symbols-outlined text-[16px] text-primary">location_on</span>
<span>{t("pages.seller.txt_54")}</span>
</span>
</div>
<div className="flex items-center gap-2">
<button className="px-space-sm py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-primary text-label-sm font-label-lg transition-colors" type="button">
                    {t("pages.seller.txt_55")}</button>
<button className="px-space-md py-1.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container text-label-sm font-label-lg transition-colors" type="button">
                    {t("pages.agent.txt_51")}</button>
</div>
</div>
</div>
</div>
</div>
{/* Card 4: PROP-1088 (Under Negotiation) */}
<div className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden flex flex-col">
<div className="flex">
{/* Structural Accent Stripe (Developer JV / Purple-ish Tinted with Secondary) */}
<div className="w-1.5 bg-secondary flex-shrink-0"></div>
<div className="p-space-md flex-1 flex flex-col gap-3">
<div className="flex flex-wrap items-center justify-between gap-2">
<div className="flex items-center gap-2">
<span className="text-numerical-data font-numerical-data text-primary font-bold">PROP-1088</span>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded-full bg-secondary-container/30 text-secondary font-semibold">{t("pages.seller.txt_under_negotiation")}</span>
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller.txt_jv")}</span>
</div>
<div className="flex items-center gap-1">
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded bg-surface-container-low text-on-surface-variant">{t("pages.seller.txt_58")}</span>
</div>
</div>
{/* Metadata Grid */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm bg-surface-container-low/50 p-space-sm rounded-lg">
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_location")}</span>
<span className="text-body-md font-label-lg text-primary">{t("pages.seller.txt_59")}</span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_land_area")}</span>
<span className="text-body-md font-numerical-data text-primary">{t("pages.seller.txt_60")}<span className="text-outline text-label-sm font-label-sm">{t("pages.seller.txt_61")}</span></span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_model")}</span>
<span className="text-body-md font-label-lg text-primary">{t("pages.seller.txt_63")}</span>
</div>
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller.txt_stage")}</span>
<span className="text-body-md font-label-lg text-secondary">{t("pages.seller.txt_loi")}</span>
</div>
</div>
{/* Footer with JV Developer pipeline */}
<div className="flex flex-wrap items-center justify-between gap-2 pt-1">
<div className="flex items-center gap-2 text-label-sm font-label-sm text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-secondary">apartment</span>
<span className="font-bold text-primary">{t("pages.seller.txt_-_propertydesk")}</span>
</div>
<div className="flex items-center gap-2">
<button className="px-space-md py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-primary text-label-sm font-label-lg transition-colors" type="button">
                    {t("pages.seller.txt_67")}</button>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
{/* Right Column: Compliance Guarantee & Activity Feed (4 Cols) */}
<div className="lg:col-span-4 flex flex-col gap-space-md">
{/* Strict Business Rules Compliance Card (ড্যাশবোর্ড নিরাপত্তা ও অডিট গ্যারান্টি) */}
<div className="rounded-xl bg-primary text-on-primary p-space-md shadow-md flex flex-col gap-4 relative overflow-hidden">
<div className="flex items-start justify-between">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary-fixed text-[24px]">verified_user</span>
<div>
<h3 className="text-label-lg font-label-lg text-on-primary">{t("pages.seller.txt_68")}</h3>
<span className="text-label-sm font-label-sm text-primary-fixed-dim">Strict Aggregation Protocol</span>
</div>
</div>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded bg-surface-container-highest/20 text-secondary-fixed">{t("pages.seller.txt_69")}</span>
</div>
{/* Rule 1: Photo & Document Confidentiality */}
<div className="bg-primary-container p-space-sm rounded-lg flex flex-col gap-1.5">
<div className="flex items-center gap-2 text-label-md font-label-lg text-secondary-fixed">
<span className="material-symbols-outlined text-[18px]">no_photography</span>
<span>{t("pages.seller.txt_70")}</span>
</div>
<p className="text-body-sm font-body-sm text-surface-container-high leading-relaxed">
            {t("pages.seller.txt_propertydesk")}</p>
</div>
{/* Rule 2: Zero Spam & Broker Intermediary Block */}
<div className="bg-primary-container p-space-sm rounded-lg flex flex-col gap-1.5">
<div className="flex items-center gap-2 text-label-md font-label-lg text-secondary-fixed">
<span className="material-symbols-outlined text-[18px]">phone_disabled</span>
<span>{t("pages.seller.txt_72")}</span>
</div>
<p className="text-body-sm font-body-sm text-surface-container-high leading-relaxed">
            {t("pages.seller.txt_73")}</p>
</div>
{/* Direct Admin Desk helpline link */}
<div className="flex items-center justify-between pt-1 text-label-sm font-label-sm text-primary-fixed-dim">
<span>{t("pages.seller.txt_ctg")}</span>
<span className="text-secondary-fixed font-numerical-data">{t("dashboard_extra.extra_70")}</span>
</div>
</div>
{/* Notifications & Activity Feed (নোটিফিকেশন ও অ্যাক্টিভিটি) */}
<div className="p-space-md rounded-xl bg-surface-container-lowest shadow-sm flex flex-col gap-space-sm">
<div className="flex items-center justify-between pb-2">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-[20px]">notifications_active</span>
<h3 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller.txt_75")}</h3>
</div>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant">{t("pages.seller.txt_76")}</span>
</div>
<div className="flex flex-col gap-3">
{/* Feed Item 1: Site visit applied */}
<div className="p-space-sm rounded-lg bg-surface-container-low/60 flex items-start gap-3">
<div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex-shrink-0 flex items-center justify-center mt-0.5">
<span className="material-symbols-outlined text-[18px]">person_pin_circle</span>
</div>
<div className="flex flex-col gap-1 min-w-0">
<p className="text-body-sm font-body-sm text-on-surface leading-snug">
                {t("pages.developer.txt_80")}<span className="font-bold text-primary">PROP-1024</span> {t("pages.seller.txt_77")}</p>
<div className="flex items-center gap-2 text-label-sm font-label-sm text-outline">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]">schedule</span>
<span>{t("pages.buyer.txt_65")}</span>
</span>
<span>{t("pages.seller.txt_78")}</span>
</div>
</div>
</div>
{/* Feed Item 2: Correction notice */}
<div className="p-space-sm rounded-lg bg-error-container/15 flex items-start gap-3">
<div className="w-8 h-8 rounded-full bg-error-container text-error flex-shrink-0 flex items-center justify-center mt-0.5">
<span className="material-symbols-outlined text-[18px]">rule_folder</span>
</div>
<div className="flex flex-col gap-1 min-w-0">
<p className="text-body-sm font-body-sm text-on-surface leading-snug">
<span className="font-bold text-error">PROP-2041</span> {t("pages.seller.txt_79")}</p>
<div className="flex items-center gap-2 text-label-sm font-label-sm text-outline">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]">schedule</span>
<span>{t("pages.seller.txt_80")}</span>
</span>
<span>{t("pages.seller.txt_81")}</span>
</div>
</div>
</div>
{/* Feed Item 3: PIN update notice */}
<div className="p-space-sm rounded-lg bg-surface-container-low/60 flex items-start gap-3">
<div className="w-8 h-8 rounded-full bg-secondary-container/30 text-secondary flex-shrink-0 flex items-center justify-center mt-0.5">
<span className="material-symbols-outlined text-[18px]">lock_reset</span>
</div>
<div className="flex flex-col gap-1 min-w-0">
<p className="text-body-sm font-body-sm text-on-surface leading-snug">
                {t("pages.seller.txt_-")}</p>
<div className="flex items-center gap-2 text-label-sm font-label-sm text-outline">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]">schedule</span>
<span>{t("pages.seller.txt_82")}</span>
</span>
<span>{t("pages.seller.txt_83")}</span>
</div>
</div>
</div>
</div>
<a className="text-center py-2 mt-1 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-primary text-label-sm font-label-lg transition-colors" href="#">
          {t("pages.seller.txt_84")}</a></div>
{/* Land Metric Quick Reference Helper */}
<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-2">
<div className="flex items-center justify-between">
<span className="text-label-md font-label-lg text-primary">{t("pages.seller.txt_85")}</span>
<span className="material-symbols-outlined text-outline text-[18px]">straighten</span>
</div>
<div className="grid grid-cols-2 gap-2 text-label-sm font-label-sm">
<div className="p-2 rounded bg-surface-container-lowest flex justify-between items-center">
<span className="text-outline">{t("pages.seller.txt_86")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.seller.txt_87")}</span>
</div>
<div className="p-2 rounded bg-surface-container-lowest flex justify-between items-center">
<span className="text-outline">{t("pages.seller.txt_86")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.seller.txt_88")}</span>
</div>
<div className="p-2 rounded bg-surface-container-lowest flex justify-between items-center">
<span className="text-outline">{t("pages.seller.txt_89")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.admin_settings_settings_client_tsx.txt_42")}</span>
</div>
<div className="p-2 rounded bg-surface-container-lowest flex justify-between items-center">
<span className="text-outline">{t("pages.seller.txt_90")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.seller.txt_91")}</span>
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
