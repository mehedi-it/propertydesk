import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { createBuyerRequirementAction } from "@/lib/actions/requirement";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="buyer" title="Create / Edit Requirement">
      <div className="bg-surface min-h-screen">
        <div className="w-full max-w-[1440px] mx-auto p-space-xl"><div className="flex flex-col w-full">
{/* Top Context Header & Breadcrumb */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm mb-space-xs">
<span>{t("pages.admin_agents.txt_1")}</span>
<span className="opacity-40">/</span>
<a className="hover:text-secondary transition-colors" href="#">{t("pages.buyer_requirements_new.txt_1")}</a><span className="opacity-40">/</span>
<span className="text-secondary font-semibold">{t("pages.buyer_requirements_new.txt_2")}</span>
</div>
<div className="flex items-center gap-space-sm">
<h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">{t("pages.buyer_requirements_new.txt_3")}</h1>
<span className="bg-secondary-container text-on-secondary-container font-label-sm text-label-sm px-space-xs py-0.5 rounded-full font-bold">REQ-CTG-2025</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">{t("pages.buyer_requirements_new.txt_post_institutional_buyer_requi")}</p>
</div>
{/* Quick Status Badge & Stepper Overview */}
<div className="flex items-center gap-space-sm bg-surface-container-low px-space-md py-space-sm rounded-xl">
<div className="flex items-center gap-2">
<span className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse"></span>
<span className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_5")}</span>
</div>
<div className="h-4 w-px bg-surface-variant"></div>
<span className="font-numerical-data text-numerical-data text-on-surface-variant">{t("pages.buyer_requirements_new.txt_6")}</span>
</div>
</div>
{/* Main Grid Layout: Form Column (Left 8 cols) & Validation/Intelligence Sidebar (Right 4 cols) */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
{/* LEFT: Main Form Column */}
<form action={createBuyerRequirementAction} className="lg:col-span-8 flex flex-col gap-space-lg">
<input type="hidden" name="preferred_areas" value={t("pages.buyer_requirements_new.value_7")} />
{/* SECTION 1: Property Category */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">{t("pages.about.txt_20")}</span>
<h2 className="font-headline-sm text-headline-sm text-primary">{t("pages.buyer_requirements_new.txt_property_category")}<span className="text-error ml-1">*</span></h2>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_9")}</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-space-sm">
{/* Card: Residential Plot */}
<label className="cursor-pointer flex flex-col p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-all">
<div className="flex items-center justify-between mb-space-xs">
<span className="material-symbols-outlined text-primary-container text-body-lg">terrain</span>
<input className="accent-secondary-container w-4 h-4" name="property_category" type="radio" defaultValue="residential-plot" />
</div>
<span className="font-label-md text-label-md text-on-surface">{t("home.search.resPlot")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Residential Land/Plot</span>
</label>
{/* Card: Commercial Plot (ACTIVE SELECTED) */}
<label className="cursor-pointer flex flex-col p-space-md rounded-lg bg-primary-container text-on-primary shadow-md relative overflow-hidden transition-all">
<div className="absolute top-0 left-0 w-1.5 h-full bg-secondary-container"></div>
<div className="flex items-center justify-between mb-space-xs">
<span className="material-symbols-outlined text-secondary-container text-body-lg">domain</span>
<input defaultChecked={true} className="accent-secondary-container w-4 h-4" name="property_category" type="radio" defaultValue="commercial-plot" />
</div>
<span className="font-label-md text-label-md text-on-primary font-bold">{t("home.search.comPlot")}</span>
<span className="font-body-sm text-body-sm text-on-primary-container">Commercial Development Plot</span>
</label>
{/* Card: Flat / Apartment */}
<label className="cursor-pointer flex flex-col p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-all">
<div className="flex items-center justify-between mb-space-xs">
<span className="material-symbols-outlined text-primary-container text-body-lg">apartment</span>
<input className="accent-secondary-container w-4 h-4" name="property_category" type="radio" defaultValue="apartment" />
</div>
<span className="font-label-md text-label-md text-on-surface">{t("home.search.apartment")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Ready &amp; Under-con Flat</span>
</label>
{/* Card: Commercial Building */}
<label className="cursor-pointer flex flex-col p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-all">
<div className="flex items-center justify-between mb-space-xs">
<span className="material-symbols-outlined text-primary-container text-body-lg">corporate_fare</span>
<input className="accent-secondary-container w-4 h-4" name="property_category" type="radio" defaultValue="commercial-building" />
</div>
<span className="font-label-md text-label-md text-on-surface">{t("home.quickMetrics.comBuildings")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Full Commercial Building</span>
</label>
{/* Card: Joint Venture Land */}
<label className="cursor-pointer flex flex-col p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container transition-all sm:col-span-2 lg:col-span-2">
<div className="flex items-center justify-between mb-space-xs">
<span className="material-symbols-outlined text-primary-container text-body-lg">handshake</span>
<input className="accent-secondary-container w-4 h-4" name="property_category" type="radio" defaultValue="joint-venture" />
</div>
<span className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_joint_venture_land")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">JV Development Partnership Land Aggregation</span>
</label>
</div>
</section>
{/* SECTION 2: Preferred Locations */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">{t("pages.about.txt_23")}</span>
<h2 className="font-headline-sm text-headline-sm text-primary">{t("pages.buyer_requirements_new.txt_preferred_locations_-_chattogr")}<span className="text-error ml-1">*</span></h2>
</div>
<span className="font-label-sm text-label-sm text-secondary font-bold">{t("pages.buyer_requirements_new.txt_12")}</span>
</div>
{/* Selected Location Chips with Remove Action */}
<div className="flex flex-wrap items-center gap-space-xs">
{/* Chip 1: Agrabad C/A */}
<div className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm">
<span className="material-symbols-outlined text-[15px] text-secondary-container">location_on</span>
<span>{t("pages.buyer_requirements_new.txt_agrabad_ca")}</span>
<button aria-label="Remove Agrabad" className="ml-1 hover:text-error transition-colors flex items-center" type="button">
<span className="material-symbols-outlined text-[16px]">close</span>
</button>
</div>
{/* Chip 2: Nasirabad Housing */}
<div className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm">
<span className="material-symbols-outlined text-[15px] text-secondary-container">location_on</span>
<span>{t("pages.buyer_requirements_new.txt_nasirabad")}</span>
<button aria-label="Remove Nasirabad" className="ml-1 hover:text-error transition-colors flex items-center" type="button">
<span className="material-symbols-outlined text-[16px]">close</span>
</button>
</div>
{/* Chip 3: Port Access Road */}
<div className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm">
<span className="material-symbols-outlined text-[15px] text-secondary-container">location_on</span>
<span>{t("pages.buyer_requirements_new.txt_port_access_road")}</span>
<button aria-label="Remove Port Access Road" className="ml-1 hover:text-error transition-colors flex items-center" type="button">
<span className="material-symbols-outlined text-[16px]">close</span>
</button>
</div>
{/* Quick Dropdown trigger chip */}
<div className="relative">
<button className="inline-flex items-center gap-1 px-space-sm py-1 rounded-full bg-surface-container text-primary font-label-md text-label-md hover:bg-surface-variant transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">add_location_alt</span>
<span>{t("pages.buyer_requirements_new.txt_16")}</span>
<span className="material-symbols-outlined text-[16px]">expand_more</span>
</button>
</div>
</div>
<div className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[16px]">info</span>
<span>{t("pages.buyer_requirements_new.txt_17")}</span>
</div>
</section>
{/* SECTION 3: Budget Specification Mode with Realistic Active Error */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">{t("pages.agent_submit.txt_10")}</span>
<h2 className="font-headline-sm text-headline-sm text-primary">{t("pages.buyer_requirements_new.txt_budget_specification_mode")}<span className="text-error ml-1">*</span></h2>
</div>
<span className="font-label-sm text-label-sm text-error font-semibold">{t("pages.buyer_requirements_new.txt_19")}</span>
</div>
{/* Mode Segmented Tabs */}
<div className="grid grid-cols-3 p-1 bg-surface-container rounded-lg">
<button className="py-2 text-center rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all" type="button">
            {t("pages.buyer_requirements_new.txt_exact")}</button>
<button className="py-2 text-center rounded-lg font-label-md text-label-md text-on-surface-variant hover:text-on-surface transition-all" type="button">
            {t("pages.buyer_requirements_new.txt_approximate")}</button>
<button className="py-2 text-center rounded-lg font-label-md text-label-md bg-surface-container-lowest text-primary font-bold shadow-sm" type="button">
            {t("dashboard_extra.extra_56")}</button>
</div>
{/* Budget Input Fields with Validation Active Error State */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md mt-space-xs">
{/* Min Budget */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-primary flex items-center justify-between">
<span>{t("pages.buyer_requirements_new.txt_min_budget_bdt")}</span>
<span className="font-numerical-data text-numerical-data text-on-surface-variant">{t("pages.buyer_requirements_new.txt_24")}</span>
</label>
<div className="relative flex items-center bg-surface-container-low rounded-lg p-1">
<span className="px-space-sm font-numerical-data text-numerical-data font-bold text-primary">{t("pages.admin_deals.txt_6")}</span>
<input name="min_budget" className="w-full bg-surface-container-lowest text-on-surface font-numerical-data text-numerical-data px-space-sm py-2 rounded-lg outline-none font-semibold shadow-inner" placeholder={t("pages.buyer_requirements_new.placeholder_25")} type="number" defaultValue="25000000" />
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_26")}</span>
</div>
{/* Max Budget */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-primary flex items-center justify-between">
<span>{t("pages.buyer_requirements_new.txt_max_budget_bdt")}</span>
<span className="font-numerical-data text-numerical-data text-on-surface-variant">{t("pages.buyer_requirements_new.txt_28")}</span>
</label>
<div className="relative flex items-center bg-surface-container-low rounded-lg p-1">
<span className="px-space-sm font-numerical-data text-numerical-data font-bold text-primary">{t("pages.admin_deals.txt_6")}</span>
<input name="max_budget" className="w-full bg-surface-container-lowest text-on-surface font-numerical-data text-numerical-data px-space-sm py-2 rounded-lg outline-none font-semibold shadow-inner" placeholder={t("pages.buyer_requirements_new.placeholder_25")} type="number" defaultValue="35000000" required />
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_29")}</span>
</div>
</div>
{/* ACTIVE REALISTIC VALIDATION ERROR BANNER IN BANGLA */}
<div className="p-space-md rounded-xl bg-error-container text-on-error-container flex items-start gap-space-sm shadow-sm">
<span className="material-symbols-outlined text-error text-[22px] mt-0.5">error</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md font-bold text-on-error-container">{t("pages.buyer_requirements_new.txt_min_budget_cannot_exceed_max_b")}</span>
<p className="font-body-sm text-body-sm text-on-error-container mt-0.5">
              {t("pages.buyer_requirements_new.txt_31")}</p>
</div>
</div>
</section>
{/* SECTION 4: Required Land Size & Unit */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">{t("pages.agent_submit.txt_12")}</span>
<h2 className="font-headline-sm text-headline-sm text-primary">{t("pages.buyer_requirements_new.txt_required_size_amp_unit")}<span className="text-error ml-1">*</span></h2>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_range")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_min_size")}</label>
<div className="flex items-center bg-surface-container-low rounded-lg p-1">
<input name="min_size" className="w-full bg-surface-container-lowest text-on-surface font-numerical-data text-numerical-data px-space-sm py-2 rounded-lg outline-none font-bold" placeholder={t("pages.buyer_requirements_new.placeholder_34")} type="number" step="any" defaultValue="10" />
</div>
</div>
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_max_size")}</label>
<div className="flex items-center bg-surface-container-low rounded-lg p-1">
<input name="max_size" className="w-full bg-surface-container-lowest text-on-surface font-numerical-data text-numerical-data px-space-sm py-2 rounded-lg outline-none font-bold" placeholder={t("pages.buyer_requirements_new.placeholder_36")} type="number" step="any" defaultValue="15" required />
</div>
</div>
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_unit")}</label>
<div className="flex items-center bg-surface-container-low rounded-lg p-1">
<select name="size_unit" defaultValue="katha" className="w-full bg-surface-container-lowest text-on-surface font-label-md text-label-md px-space-sm py-2 rounded-lg outline-none font-semibold">
<option value="katha">{t("pages.admin_properties_new.txt_katha")}</option>
<option value="shatak">{t("pages.buyer_requirements_new.txt_decimal")}</option>
<option value="sqft">{t("pages.buyer_requirements_new.txt_sq_ft")}</option>
<option value="bigha">{t("pages.admin_properties_new.txt_bigha")}</option>
</select>
</div>
</div>
</div>
<div className="flex items-center gap-space-xs text-on-surface-variant font-numerical-data text-numerical-data">
<span className="material-symbols-outlined text-[16px] text-secondary">calculate</span>
<span>{t("pages.buyer_requirements_new.txt_40")}</span>
</div>
</section>
{/* SECTION 5: Road Width Preference */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">{t("pages.agent_submit.txt_14")}</span>
<h2 className="font-headline-sm text-headline-sm text-primary">{t("pages.buyer_requirements_new.txt_road_width_preference")}</h2>
</div>
<div className="flex flex-col gap-1.5 max-w-lg">
<label className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_42")}</label>
<div className="bg-surface-container-low rounded-lg p-1">
<select name="road_width_min" defaultValue="20" className="w-full bg-surface-container-lowest text-on-surface font-label-md text-label-md px-space-md py-2.5 rounded-lg outline-none font-semibold">
<option value="0">{t("pages.buyer_requirements_new.txt_no_preference")}</option>
<option value="20">{t("pages.buyer_requirements_new.txt_minimum_20_ft")}</option>
<option value="30">{t("pages.buyer_requirements_new.txt_minimum_30_ft")}</option>
<option value="40">{t("pages.buyer_requirements_new.txt_minimum_40_ft_road_width")}</option>
<option value="60">{t("pages.buyer_requirements_new.txt_60_ft_avenue")}</option>
</select>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_48")}</span>
</div>
</section>
{/* SECTION 6: Preferred Features */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">{t("pages.agent_submit.txt_16")}</span>
<h2 className="font-headline-sm text-headline-sm text-primary">{t("pages.buyer_requirements_new.txt_preferred_features")}</h2>
</div>
<div className="flex flex-wrap gap-space-xs">
{/* Active chip 1 */}
<label className="cursor-pointer inline-flex items-center gap-2 px-space-md py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm">
<input defaultChecked={true} className="accent-secondary-container w-4 h-4" type="checkbox" />
<span>{t("pages.buyer_requirements_new.txt_south_facing")}</span>
</label>
{/* Active chip 2 */}
<label className="cursor-pointer inline-flex items-center gap-2 px-space-md py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm">
<input defaultChecked={true} className="accent-secondary-container w-4 h-4" type="checkbox" />
<span>{t("pages.buyer_requirements_new.txt_corner_plot")}</span>
</label>
{/* Active chip 3 */}
<label className="cursor-pointer inline-flex items-center gap-2 px-space-md py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm">
<input defaultChecked={true} className="accent-secondary-container w-4 h-4" type="checkbox" />
<span>{t("pages.buyer_requirements_new.txt_52")}</span>
</label>
{/* Active chip 4 */}
<label className="cursor-pointer inline-flex items-center gap-2 px-space-md py-2 rounded-full bg-primary text-on-primary font-label-md text-label-md shadow-sm">
<input defaultChecked={true} className="accent-secondary-container w-4 h-4" type="checkbox" />
<span>{t("pages.buyer_requirements_new.txt_53")}</span>
</label>
{/* Inactive chip 5 */}
<label className="cursor-pointer inline-flex items-center gap-2 px-space-md py-2 rounded-full bg-surface-container-low text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors">
<input className="accent-secondary-container w-4 h-4" type="checkbox" />
<span>{t("pages.buyer_requirements_new.txt_54")}</span>
</label>
{/* Inactive chip 6 */}
<label className="cursor-pointer inline-flex items-center gap-2 px-space-md py-2 rounded-full bg-surface-container-low text-on-surface font-label-md text-label-md hover:bg-surface-container transition-colors">
<input className="accent-secondary-container w-4 h-4" type="checkbox" />
<span>{t("pages.buyer_requirements_new.txt_55")}</span>
</label>
</div>
</section>
{/* SECTION 7: Purchase Timeline */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">{t("pages.buyer_requirements_new.txt_56")}</span>
<h2 className="font-headline-sm text-headline-sm text-primary">{t("pages.buyer_requirements_new.txt_purchase_timeline")}</h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<label className="cursor-pointer p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container flex flex-col gap-1 transition-all">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_58")}</span>
<input className="accent-secondary-container" name="purchase_timeline" type="radio" />
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_59")}</span>
</label>
<label className="cursor-pointer p-space-md rounded-lg bg-primary-container text-on-primary shadow-md flex flex-col gap-1 relative overflow-hidden">
<div className="absolute top-0 left-0 w-1.5 h-full bg-secondary-container"></div>
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-bold text-on-primary">{t("pages.buyer_requirements_new.txt_60")}</span>
<input defaultChecked={true} className="accent-secondary-container" name="purchase_timeline" type="radio" />
</div>
<span className="font-body-sm text-body-sm text-on-primary-container">Within 30-60 Days</span>
</label>
<label className="cursor-pointer p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container flex flex-col gap-1 transition-all">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_61")}</span>
<input className="accent-secondary-container" name="purchase_timeline" type="radio" />
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_62")}</span>
</label>
</div>
</section>
{/* SECTION 8: Buyer Private Contact (Admin-Only Lock) */}
<section className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center gap-space-xs">
<span className="w-6 h-6 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm flex items-center justify-center font-bold">{t("pages.buyer_requirements_new.txt_63")}</span>
<h2 className="font-headline-sm text-headline-sm text-primary">{t("pages.buyer_requirements_new.txt_buyer_private_contact_-_admin_")}</h2>
</div>
{/* Lock Warning Banner */}
<div className="p-space-md rounded-xl bg-surface-container-low text-on-surface flex items-center gap-space-md">
<div className="w-10 h-10 rounded-full bg-primary-container text-secondary-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[22px]">lock</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md font-bold text-primary">{t("pages.buyer_requirements_new.txt_admin_only")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_57")}</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
{/* Read-only Buyer Name */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface">{t("pages.admin_users.txt_full_name")}</label>
<div className="flex items-center justify-between bg-surface-container px-space-md py-2.5 rounded-lg text-on-surface">
<span className="font-label-md text-label-md font-semibold">{t("pages.buyer_profile.txt_2")}</span>
<span className="material-symbols-outlined text-secondary text-body-md">lock</span>
</div>
</div>
{/* Read-only Verified Phone */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_verified_mobile")}</label>
<div className="flex items-center justify-between bg-surface-container px-space-md py-2.5 rounded-lg text-on-surface">
<span className="font-numerical-data text-numerical-data font-semibold">+880 1819-•••429</span>
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary font-bold">
<span className="material-symbols-outlined text-[16px]">verified</span>
                {t("property.verified")}</span>
</div>
</div>
</div>
{/* Notes for Admin */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_private_notes_for_admin")}</label>
<div className="bg-surface-container-low rounded-lg p-1">
<textarea name="comments" defaultValue={t("dashboard_extra.extra_58")} className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md p-space-md rounded-lg outline-none resize-none" rows={3}></textarea>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_69")}</span>
</div>
</section>
{/* Bottom Action Bar */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col sm:flex-row items-center justify-between gap-space-md">
<Link className="font-label-md text-label-md text-on-surface-variant hover:text-error transition-colors flex items-center gap-1" href="/buyer/requirements">
<span className="material-symbols-outlined text-[18px]">close</span>
          {t("pages.admin_approvals.txt_cancel")}</Link><div className="flex items-center gap-space-md w-full sm:w-auto">
{/* Primary Submit Button */}
<button className="w-full sm:w-auto px-space-xl py-2.5 rounded-lg bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-all font-label-md text-label-md font-bold shadow-md flex items-center justify-center gap-space-xs" type="submit">
<span className="material-symbols-outlined text-[18px]">send</span>
            {t("pages.buyer_requirements_new.txt_submit_requirement")}</button>
</div>
</div>
</form>
{/* RIGHT: Guidance, Validation Preview & Privacy Rules Sidebar (Sticky) */}
<div className="lg:col-span-4 flex flex-col gap-space-lg lg:sticky lg:top-20">
{/* SMART MATCHING GUIDELINES CARD */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center gap-space-xs text-primary">
<span className="material-symbols-outlined text-secondary text-headline-sm">psychology</span>
<h3 className="font-headline-sm text-headline-sm">{t("pages.buyer_requirements_new.txt_matching_guidelines")}</h3>
</div>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
          {t("pages.buyer_requirements_new.txt_72")}</p>
{/* Match Type Explanations */}
<div className="flex flex-col gap-space-sm pt-space-xs">
{/* Exact Match Preview */}
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-1">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-bold text-primary">{t("pages.buyer_requirements_new.txt_exact_match")}</span>
<span className="font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed px-2 py-0.5 rounded-full font-bold">{t("dashboard_extra.extra_59")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.buyer_requirements_new.txt_74")}</p>
</div>
{/* Partial Match Preview */}
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-1">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md font-bold text-primary">{t("pages.buyer_requirements_new.txt_partial_match")}</span>
<span className="font-label-sm text-label-sm bg-surface-container-high text-primary px-2 py-0.5 rounded-full font-bold">{t("dashboard_extra.extra_60")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.buyer_requirements_new.txt_76")}</p>
</div>
</div>
{/* Inline SVG Visualization: Match Score Distribution */}
<div className="p-space-md rounded-xl bg-surface-container flex flex-col gap-2 mt-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm font-semibold text-primary">{t("pages.buyer_requirements_new.txt_77")}</span>
<span className="font-numerical-data text-numerical-data font-bold text-secondary">{t("pages.buyer_requirements_new.txt_78")}</span>
</div>
<svg className="w-full h-8" fill="none" viewBox="0 0 280 32">
{/* Exact Match segment */}
<rect className="fill-primary" height="16" rx="4" width="110" x="0" y="8" />
{/* Partial segment */}
<rect className="fill-secondary-container" height="16" rx="4" width="120" x="115" y="8" />
{/* Potential Outskirts */}
<rect className="fill-surface-variant" height="16" rx="4" width="40" x="240" y="8" />
</svg>
<div className="flex justify-between font-label-sm text-[10px] text-on-surface-variant">
<span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary"></span>{t("pages.buyer_requirements_new.txt_79")}</span>
<span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-secondary-container"></span>{t("pages.buyer_requirements_new.txt_80")}</span>
<span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-surface-variant"></span>{t("pages.buyer_requirements_new.txt_81")}</span>
</div>
</div>
</div>
{/* PRIVACY GUARANTEE CARD */}
<div className="bg-primary-container text-on-primary rounded-xl p-space-lg shadow-md flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-secondary-container/10 blur-xl pointer-events-none"></div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary-container text-headline-sm">security</span>
<h3 className="font-headline-sm text-headline-sm text-on-primary">{t("pages.buyer_requirements_new.txt_privacy_guarantee")}</h3>
</div>
<ul className="flex flex-col gap-space-sm font-body-sm text-body-sm text-on-primary-container">
<li className="flex items-start gap-2">
<span className="material-symbols-outlined text-secondary-container text-[18px] shrink-0 mt-0.5">verified_user</span>
<span><strong className="text-on-primary">{t("pages.buyer_requirements_new.txt_83")}</strong> {t("pages.buyer_requirements_new.txt_84")}</span>
</li>
<li className="flex items-start gap-2">
<span className="material-symbols-outlined text-secondary-container text-[18px] shrink-0 mt-0.5">shield</span>
<span><strong className="text-on-primary">{t("pages.buyer_requirements_new.txt_85")}</strong> {t("pages.buyer_requirements_new.txt_86")}</span>
</li>
<li className="flex items-start gap-2">
<span className="material-symbols-outlined text-secondary-container text-[18px] shrink-0 mt-0.5">contract_delete</span>
<span><strong className="text-on-primary">{t("pages.buyer_requirements_new.txt_87")}</strong> {t("pages.buyer_requirements_new.txt_88")}</span>
</li>
</ul>
<div className="p-space-sm rounded-lg bg-primary flex items-center justify-between text-on-primary-container">
<span className="font-label-sm text-label-sm">{t("pages.buyer_requirements_new.txt_89")}</span>
<span className="material-symbols-outlined text-[16px] text-secondary-container">enhanced_encryption</span>
</div>
</div>
{/* METROPOLITAN MARKET QUICK STATS */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm">
<span className="font-label-md text-label-md text-primary font-bold">{t("pages.buyer_requirements_new.txt_90")}</span>
<div className="flex items-center justify-between py-1 border-b border-surface-container">
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_91")}</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">{t("dashboard_extra.extra_61")}</span>
</div>
<div className="flex items-center justify-between py-1 border-b border-surface-container">
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_92")}</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">{t("dashboard_extra.extra_62")}</span>
</div>
<div className="flex items-center justify-between py-1">
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.buyer_requirements_new.txt_93")}</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">{t("pages.buyer_requirements_new.txt_-")}</span>
</div>
</div>
</div>
</div>
</div></div>
      </div>
    </DashboardShell>
  );
}
