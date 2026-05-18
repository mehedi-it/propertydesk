import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";

async function postCategoryRedirectAction(formData: FormData) {
  "use server";
  const purpose = String(formData.get("listing_purpose") || "");
  const cat = String(formData.get("property_category") || "");

  if (purpose === "joint_venture" || cat === "land_development" || cat === "developer_project") {
    redirect("/seller/post/development");
  }

  if (cat === "flat_apartment") {
    redirect("/seller/post/apartment");
  }

  if (cat === "residential_building" || cat === "commercial_building") {
    redirect("/seller/post/building");
  }

  redirect("/seller/post/land");
}

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="seller" title="Post Property Category & Purpose">
      <div className="w-full  px-space-lg bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-16">
{/* Top Breadcrumb & Status Bar */}
<div className="flex flex-wrap items-center justify-between gap-4 py-4 mb-2">
<div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md">
<span className="text-on-surface-variant/70">{t("pages.admin_agents.txt_1")}</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-on-surface-variant/70">{t("pages.seller_post.txt_1")}</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-primary font-bold">{t("pages.seller_post.txt_2")}</span>
</div>
<div className="flex items-center gap-2 bg-surface-container-low px-3 py-1.5 rounded-full">
<span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
<span className="text-on-surface font-label-sm text-label-sm font-semibold tracking-wide uppercase">{t("pages.seller_post.txt_ctg-pl-pending")}</span>
</div>
</div>
{/* Header Section with Distinct Asymmetric Layout */}
<div className="relative bg-surface-container-lowest p-6 md:p-8 rounded-xl shadow-sm mb-6 overflow-hidden">
<div className="absolute -right-16 -top-16 w-64 h-64 bg-secondary-container/10 rounded-full pointer-events-none blur-2xl"></div>
<div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
<div className="max-w-3xl">
<div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-primary/10 text-primary text-label-sm font-label-sm mb-2">
<span className="material-symbols-outlined text-[14px]">verified_user</span>
<span>{t("pages.seller_post.txt_4")}</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary tracking-tight mb-2">
          {t("pages.seller_post.txt_5")}<span className="font-headline-md text-headline-md text-outline font-normal">(Post New Property)</span>
</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl leading-relaxed">
          {t("pages.seller_post.txt_cda_-")}</p>
</div>
<div className="flex items-center gap-3 bg-surface-container px-4 py-2.5 rounded-lg shrink-0">
<span className="material-symbols-outlined text-secondary text-[24px]">timer</span>
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.seller_post.txt_7")}</div>
<div className="font-numerical-data text-numerical-data text-on-surface font-bold">{t("dashboard_extra.extra_130")}</div>
</div>
</div>
</div>
</div>
{/* Stepper Bar (6 Structural Administrative Steps) */}
<div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm mb-8 overflow-x-auto">
<div className="min-w-[760px] grid grid-cols-6 gap-2 relative">
{/* Step 1 (Active) */}
<div className="flex flex-col gap-2 relative">
<div className="h-1.5 w-full bg-secondary-container rounded-full"></div>
<div className="flex items-start gap-2">
<div className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center justify-center font-bold shrink-0">{t("pages.about.txt_20")}</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-primary font-bold truncate">{t("pages.seller_post.txt_9")}</span>
<span className="font-label-sm text-label-sm text-secondary font-semibold">Category &amp; Purpose</span>
</div>
</div>
</div>
{/* Step 2 */}
<div className="flex flex-col gap-2 relative opacity-60">
<div className="h-1.5 w-full bg-surface-container-highest rounded-full"></div>
<div className="flex items-start gap-2">
<div className="w-6 h-6 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm flex items-center justify-center font-semibold shrink-0">{t("pages.about.txt_23")}</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-on-surface font-semibold truncate">{t("pages.seller_post.txt_10")}</span>
<span className="font-label-sm text-label-sm text-outline truncate">Location</span>
</div>
</div>
</div>
{/* Step 3 */}
<div className="flex flex-col gap-2 relative opacity-60">
<div className="h-1.5 w-full bg-surface-container-highest rounded-full"></div>
<div className="flex items-start gap-2">
<div className="w-6 h-6 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm flex items-center justify-center font-semibold shrink-0">{t("pages.agent_submit.txt_10")}</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-on-surface font-semibold truncate">{t("pages.seller_post.txt_11")}</span>
<span className="font-label-sm text-label-sm text-outline truncate">Property Details</span>
</div>
</div>
</div>
{/* Step 4 */}
<div className="flex flex-col gap-2 relative opacity-60">
<div className="h-1.5 w-full bg-surface-container-highest rounded-full"></div>
<div className="flex items-start gap-2">
<div className="w-6 h-6 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm flex items-center justify-center font-semibold shrink-0">{t("pages.agent_submit.txt_12")}</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-on-surface font-semibold truncate">{t("pages.seller_post.txt_12")}</span>
<span className="font-label-sm text-label-sm text-outline truncate">Price &amp; Size</span>
</div>
</div>
</div>
{/* Step 5 */}
<div className="flex flex-col gap-2 relative opacity-60">
<div className="h-1.5 w-full bg-surface-container-highest rounded-full"></div>
<div className="flex items-start gap-2">
<div className="w-6 h-6 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm flex items-center justify-center font-semibold shrink-0">{t("pages.agent_submit.txt_14")}</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-on-surface font-semibold truncate">{t("pages.seller_post.txt_13")}</span>
<span className="font-label-sm text-label-sm text-outline truncate">Photos &amp; Dees</span>
</div>
</div>
</div>
{/* Step 6 */}
<div className="flex flex-col gap-2 relative opacity-60">
<div className="h-1.5 w-full bg-surface-container-highest rounded-full"></div>
<div className="flex items-start gap-2">
<div className="w-6 h-6 rounded-full bg-surface-container-high text-outline font-label-sm text-label-sm flex items-center justify-center font-semibold shrink-0">{t("pages.agent_submit.txt_16")}</div>
<div className="flex flex-col min-w-0">
<span className="font-label-md text-label-md text-on-surface font-semibold truncate">{t("pages.seller_post.txt_14")}</span>
<span className="font-label-sm text-label-sm text-outline truncate">Consent &amp; Submit</span>
</div>
</div>
</div>
</div>
</div>
<form action={postCategoryRedirectAction} className="flex flex-col gap-8" id="postPropertyForm">
{/* SECTION 1: Listing Purpose */}
<div className="flex flex-col gap-4">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
<div>
<div className="text-secondary font-label-sm text-label-sm uppercase tracking-wider font-bold">{t("pages.seller_post.txt_section_1")}</div>
<h2 className="font-headline-md text-headline-md text-primary font-bold">{t("pages.seller_post.txt_16")}<span className="font-body-md text-body-md text-outline font-normal">/ Select Listing Purpose</span></h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container-low px-2 py-1 rounded">{t("pages.seller_post.txt_17")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
{/* Radio Card 1: Direct Sale (Default Selected) */}
<label className="purpose-card relative cursor-pointer bg-surface-container-lowest p-5 rounded-xl shadow-sm transition-all duration-200 flex flex-col justify-between group overflow-hidden">
<input defaultChecked={true} className="sr-only" name="listing_purpose" type="radio" defaultValue="direct_sale" />
{/* Category Stripe */}
<div className="purpose-indicator absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-container"></div>
<div>
<div className="flex items-start justify-between gap-3 mb-3 pl-2">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[24px]">real_estate_agent</span>
</div>
<div>
<div className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.seller_post.txt_18")}</div>
<div className="font-label-sm text-label-sm text-outline font-medium tracking-wide">Direct Outright Sale</div>
</div>
</div>
<div className="purpose-radio-icon w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[16px] font-bold">check</span>
</div>
</div>
<p className="font-body-md text-body-md text-on-surface-variant pl-2 mb-4 leading-relaxed">
              {t("pages.seller_post.txt_19")}</p>
</div>
<div className="pt-3 bg-surface-container-low/50 px-3 py-2 rounded-lg flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant">
<span className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-secondary text-[16px]">verified</span>
<span>{t("pages.seller_post.txt_20")}</span>
</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">{t("pages.seller_post.txt_21")}</span>
</div>
</label>
{/* Radio Card 2: Joint Venture Development Proposal */}
<label className="purpose-card relative cursor-pointer bg-surface-container-lowest p-5 rounded-xl shadow-sm transition-all duration-200 flex flex-col justify-between group overflow-hidden opacity-90">
<input className="sr-only" name="listing_purpose" type="radio" defaultValue="joint_venture" />
{/* Category Stripe */}
<div className="purpose-indicator absolute left-0 top-0 bottom-0 w-1.5 bg-transparent"></div>
<div>
<div className="flex items-start justify-between gap-3 mb-3 pl-2">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[24px]">corporate_fare</span>
</div>
<div>
<div className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.seller_post.txt_22")}</div>
<div className="font-label-sm text-label-sm text-outline font-medium tracking-wide">Joint Venture (JV) Proposal</div>
</div>
</div>
<div className="purpose-radio-icon w-6 h-6 rounded-full bg-surface-container-high text-outline flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[16px] hidden">check</span>
</div>
</div>
<p className="font-body-md text-body-md text-on-surface-variant pl-2 mb-4 leading-relaxed">
              {t("pages.seller_post.txt_epic_bti_cpdl_equity_-")}</p>
</div>
<div className="pt-3 bg-surface-container-low/50 px-3 py-2 rounded-lg flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant">
<span className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-secondary text-[16px]">handshake</span>
<span>{t("pages.seller_post.txt_24")}</span>
</span>
<span className="font-label-sm text-label-sm text-primary font-semibold">{t("pages.seller_post.txt_25")}</span>
</div>
</label>
</div>
</div>
{/* SECTION 2: Property Category */}
<div className="flex flex-col gap-4">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
<div>
<div className="text-secondary font-label-sm text-label-sm uppercase tracking-wider font-bold">{t("pages.seller_post.txt_section_2")}</div>
<h2 className="font-headline-md text-headline-md text-primary font-bold">{t("pages.seller_post.txt_27")}<span className="font-body-md text-body-md text-outline font-normal">/ Select Property Category</span></h2>
</div>
<span className="text-label-sm font-label-sm text-outline-variant font-medium">{t("pages.seller_post.txt_28")}</span>
</div>
{/* 8 Categorical Strict Administrative Cards Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="categoryGrid">
{/* Category 1: Open Land */}
<label className="category-card relative cursor-pointer bg-surface-container-lowest p-4 rounded-xl shadow-sm transition-all duration-150 flex flex-col justify-between overflow-hidden group">
<input className="sr-only" name="property_category" type="radio" defaultValue="open_land" />
<div className="cat-stripe absolute left-0 top-0 bottom-0 w-1.25 bg-outline-variant"></div>
<div className="pl-2">
<div className="flex items-center justify-between mb-3">
<div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[20px]">landscape</span>
</div>
<span className="cat-radio w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
<span className="w-2 h-2 rounded-full bg-transparent cat-dot"></span>
</span>
</div>
<div className="font-label-lg text-label-lg text-primary font-bold mb-1">{t("pages.seller_post.txt_29")}</div>
<div className="font-label-sm text-label-sm text-outline mb-2">Open Land / Vacant Plot</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
              {t("pages.seller_post.txt_30")}</p>
</div>
<div className="mt-4 pt-2.5 pl-2 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant/80 bg-surface-container-low px-2 py-1 rounded">
<span>{t("pages.seller_post.txt_31")}</span>
<span className="font-numerical-data text-numerical-data text-primary">LAND-01</span>
</div>
</label>
{/* Category 2: Residential Plot (Selected Default) */}
<label className="category-card relative cursor-pointer bg-surface-container-lowest p-4 rounded-xl shadow-sm transition-all duration-150 flex flex-col justify-between overflow-hidden group">
<input defaultChecked={true} className="sr-only" name="property_category" type="radio" defaultValue="residential_plot" />
<div className="cat-stripe absolute left-0 top-0 bottom-0 w-1.25 bg-secondary-container"></div>
<div className="pl-2">
<div className="flex items-center justify-between mb-3">
<div className="w-9 h-9 rounded-lg bg-secondary-container/20 flex items-center justify-center text-secondary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[20px]">holiday_village</span>
</div>
<span className="cat-radio w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
<span className="w-2 h-2 rounded-full bg-on-secondary-container cat-dot"></span>
</span>
</div>
<div className="font-label-lg text-label-lg text-primary font-bold mb-1 flex items-center gap-1.5">
<span>{t("home.search.resPlot")}</span>
<span className="bg-secondary-container/30 text-on-secondary-container font-label-sm text-[10px] px-1 rounded uppercase">{t("pages.seller_post.txt_32")}</span>
</div>
<div className="font-label-sm text-label-sm text-secondary font-semibold mb-2">Residential Plot</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
              {t("pages.seller_post.txt_cda")}</p>
</div>
<div className="mt-4 pt-2.5 pl-2 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant/80 bg-surface-container-low px-2 py-1 rounded">
<span>{t("pages.seller_post.txt_31")}</span>
<span className="font-numerical-data text-numerical-data text-primary">RES-PLT</span>
</div>
</label>
{/* Category 3: Commercial Plot */}
<label className="category-card relative cursor-pointer bg-surface-container-lowest p-4 rounded-xl shadow-sm transition-all duration-150 flex flex-col justify-between overflow-hidden group">
<input className="sr-only" name="property_category" type="radio" defaultValue="commercial_plot" />
<div className="cat-stripe absolute left-0 top-0 bottom-0 w-1.25 bg-outline-variant"></div>
<div className="pl-2">
<div className="flex items-center justify-between mb-3">
<div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[20px]">domain</span>
</div>
<span className="cat-radio w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
<span className="w-2 h-2 rounded-full bg-transparent cat-dot"></span>
</span>
</div>
<div className="font-label-lg text-label-lg text-primary font-bold mb-1">{t("home.search.comPlot")}</div>
<div className="font-label-sm text-label-sm text-outline mb-2">Commercial Plot</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
              {t("dashboard_extra.extra_131")}</p>
</div>
<div className="mt-4 pt-2.5 pl-2 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant/80 bg-surface-container-low px-2 py-1 rounded">
<span>{t("pages.seller_post.txt_31")}</span>
<span className="font-numerical-data text-numerical-data text-primary">COM-PLT</span>
</div>
</label>
{/* Category 4: Flat / Apartment */}
<label className="category-card relative cursor-pointer bg-surface-container-lowest p-4 rounded-xl shadow-sm transition-all duration-150 flex flex-col justify-between overflow-hidden group">
<input className="sr-only" name="property_category" type="radio" defaultValue="flat_apartment" />
<div className="cat-stripe absolute left-0 top-0 bottom-0 w-1.25 bg-outline-variant"></div>
<div className="pl-2">
<div className="flex items-center justify-between mb-3">
<div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[20px]">apartment</span>
</div>
<span className="cat-radio w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
<span className="w-2 h-2 rounded-full bg-transparent cat-dot"></span>
</span>
</div>
<div className="font-label-lg text-label-lg text-primary font-bold mb-1">{t("home.search.apartment")}</div>
<div className="font-label-sm text-label-sm text-outline mb-2">Flat / Apartment Unit</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
              {t("dashboard_extra.extra_132")}</p>
</div>
<div className="mt-4 pt-2.5 pl-2 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant/80 bg-surface-container-low px-2 py-1 rounded">
<span>{t("pages.seller_post.txt_31")}</span>
<span className="font-numerical-data text-numerical-data text-primary">APT-UNT</span>
</div>
</label>
{/* Category 5: Residential Building */}
<label className="category-card relative cursor-pointer bg-surface-container-lowest p-4 rounded-xl shadow-sm transition-all duration-150 flex flex-col justify-between overflow-hidden group">
<input className="sr-only" name="property_category" type="radio" defaultValue="residential_building" />
<div className="cat-stripe absolute left-0 top-0 bottom-0 w-1.25 bg-outline-variant"></div>
<div className="pl-2">
<div className="flex items-center justify-between mb-3">
<div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[20px]">home_work</span>
</div>
<span className="cat-radio w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
<span className="w-2 h-2 rounded-full bg-transparent cat-dot"></span>
</span>
</div>
<div className="font-label-lg text-label-lg text-primary font-bold mb-1">{t("pages.seller_post.txt_34")}</div>
<div className="font-label-sm text-label-sm text-outline mb-2">Residential Building</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
              {t("pages.seller_post.txt_35")}</p>
</div>
<div className="mt-4 pt-2.5 pl-2 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant/80 bg-surface-container-low px-2 py-1 rounded">
<span>{t("pages.seller_post.txt_31")}</span>
<span className="font-numerical-data text-numerical-data text-primary">BLD-RES</span>
</div>
</label>
{/* Category 6: Commercial Building */}
<label className="category-card relative cursor-pointer bg-surface-container-lowest p-4 rounded-xl shadow-sm transition-all duration-150 flex flex-col justify-between overflow-hidden group">
<input className="sr-only" name="property_category" type="radio" defaultValue="commercial_building" />
<div className="cat-stripe absolute left-0 top-0 bottom-0 w-1.25 bg-outline-variant"></div>
<div className="pl-2">
<div className="flex items-center justify-between mb-3">
<div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[20px]">store</span>
</div>
<span className="cat-radio w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
<span className="w-2 h-2 rounded-full bg-transparent cat-dot"></span>
</span>
</div>
<div className="font-label-lg text-label-lg text-primary font-bold mb-1">{t("home.quickMetrics.comBuildings")}</div>
<div className="font-label-sm text-label-sm text-outline mb-2">Commercial Building</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
              {t("pages.seller_post.txt_36")}</p>
</div>
<div className="mt-4 pt-2.5 pl-2 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant/80 bg-surface-container-low px-2 py-1 rounded">
<span>{t("pages.seller_post.txt_31")}</span>
<span className="font-numerical-data text-numerical-data text-primary">BLD-COM</span>
</div>
</label>
{/* Category 7: Land for Development */}
<label className="category-card relative cursor-pointer bg-surface-container-lowest p-4 rounded-xl shadow-sm transition-all duration-150 flex flex-col justify-between overflow-hidden group">
<input className="sr-only" name="property_category" type="radio" defaultValue="land_development" />
<div className="cat-stripe absolute left-0 top-0 bottom-0 w-1.25 bg-outline-variant"></div>
<div className="pl-2">
<div className="flex items-center justify-between mb-3">
<div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[20px]">architecture</span>
</div>
<span className="cat-radio w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
<span className="w-2 h-2 rounded-full bg-transparent cat-dot"></span>
</span>
</div>
<div className="font-label-lg text-label-lg text-primary font-bold mb-1">{t("pages.seller_post.txt_37")}</div>
<div className="font-label-sm text-label-sm text-outline mb-2">Land for Development</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
              {t("pages.seller_post.txt_38")}</p>
</div>
<div className="mt-4 pt-2.5 pl-2 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant/80 bg-surface-container-low px-2 py-1 rounded">
<span>{t("pages.seller_post.txt_31")}</span>
<span className="font-numerical-data text-numerical-data text-primary">DEV-LND</span>
</div>
</label>
{/* Category 8: Developer Project (Minimal) */}
<label className="category-card relative cursor-pointer bg-surface-container-lowest p-4 rounded-xl shadow-sm transition-all duration-150 flex flex-col justify-between overflow-hidden group">
<input className="sr-only" name="property_category" type="radio" defaultValue="developer_project" />
<div className="cat-stripe absolute left-0 top-0 bottom-0 w-1.25 bg-outline-variant"></div>
<div className="pl-2">
<div className="flex items-center justify-between mb-3">
<div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined text-[20px]">location_city</span>
</div>
<span className="cat-radio w-5 h-5 rounded-full bg-surface-container flex items-center justify-center">
<span className="w-2 h-2 rounded-full bg-transparent cat-dot"></span>
</span>
</div>
<div className="font-label-lg text-label-lg text-primary font-bold mb-1">{t("pages.seller_post.txt_39")}</div>
<div className="font-label-sm text-label-sm text-outline mb-2">Developer Project (Minimal)</div>
<p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
              {t("pages.seller_post.txt_40")}</p>
</div>
<div className="mt-4 pt-2.5 pl-2 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant/80 bg-surface-container-low px-2 py-1 rounded">
<span>{t("pages.seller_post.txt_31")}</span>
<span className="font-numerical-data text-numerical-data text-primary">DEV-PRJ</span>
</div>
</label>
</div>
</div>
{/* Administrative Security Protocol Banner */}
<div className="bg-primary text-on-primary p-5 md:p-6 rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
<div className="flex items-start gap-4">
<div className="w-10 h-10 rounded-lg bg-surface-container-lowest/10 flex items-center justify-center shrink-0 text-secondary-container">
<span className="material-symbols-outlined text-[26px]">policy</span>
</div>
<div>
<div className="flex items-center gap-2 mb-1">
<span className="font-label-lg text-label-lg text-secondary-container font-bold">{t("pages.seller_post.txt_41")}</span>
<span className="text-label-sm font-label-sm px-2 py-0.5 rounded bg-surface-container-lowest/15 text-on-primary font-mono">FIDUCIARY-SEC-09</span>
</div>
<p className="font-body-sm text-body-sm text-primary-fixed leading-relaxed max-w-4xl">
            {t("pages.seller_post.txt_-")}</p>
</div>
</div>
<div className="bg-surface-container-lowest/5 p-3 rounded-lg flex md:flex-col items-center justify-center shrink-0 w-full md:w-auto text-center">
<span className="material-symbols-outlined text-secondary text-[22px] mb-0.5">lock</span>
<span className="font-label-sm text-label-sm text-primary-fixed-dim font-bold">{t("pages.seller_post.txt_42")}</span>
</div>
</div>
{/* Form Action Bar */}
<div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-4 border-t-0">
<Link href="/seller/properties" className="w-full sm:w-auto px-6 py-3 rounded-lg bg-surface-container-low text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container hover:text-on-surface transition-colors flex items-center justify-center gap-2">
<span className="material-symbols-outlined text-[18px]">close</span>
<span>{t("pages.seller_post.txt_cancel")}</span>
</Link>
<div className="flex items-center gap-3 w-full sm:w-auto">
<div className="text-right hidden md:block">
<div className="text-label-sm font-label-sm text-outline">{t("pages.seller_post.txt_44")}</div>
<div className="text-label-md font-label-md text-primary font-bold">{t("pages.seller_post.txt_location")}</div>
</div>
<button className="w-full sm:w-auto px-8 py-3 rounded-lg bg-secondary-container text-on-secondary-container font-label-lg text-label-lg font-bold hover:brightness-105 transition-all shadow-sm flex items-center justify-center gap-2" type="submit">
<span>{t("pages.seller_post.txt_continue_to_details_form")}</span>
<span className="material-symbols-outlined text-[20px]">arrow_forward</span>
</button>
</div>
</div>
</form>
</div>

      </div>
    </DashboardShell>
  );
}
