import Link from "next/link";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { getTolerances } from "@/lib/matching";
import { adminUpdateMatchingSettingsAction } from "@/lib/actions/matching";
import { getT, getLang } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole(["admin"]);
  const db = await getDb();
  const tolerances = await getTolerances(db);
  return (
    <DashboardShell role="admin" title="Matching Settings">
      <div className="flex-1 w-full px-space-lg bg-surface">
        <div className="flex flex-col w-full">
{/* Breadcrumbs & Meta Context */}
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm pb-space-md">
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
<span className="hover:text-on-surface cursor-pointer">{t("pages.admin_agents.txt_1")}</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="hover:text-on-surface cursor-pointer">{t("nav.matching")}</span>
<span className="material-symbols-outlined text-[14px]">chevron_right</span>
<span className="text-on-surface font-bold bg-surface-container-high px-space-xs py-0.5 rounded">{t("pages.admin_matching_settings.txt_engine_parameters")}</span>
</div>
<div className="flex items-center gap-space-sm font-label-sm text-label-sm">
<span className="inline-flex items-center gap-1 text-on-surface-variant">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span>
        {t("pages.admin_matching_settings.txt_v48_active")}</span>
<span className="bg-surface-container text-on-surface-variant px-space-xs py-0.5 rounded font-numerical-data">
        SHA-256: 9e01...b84c
      </span>
</div>
</div>
{/* Page Header */}
<div className="flex flex-col gap-1 pb-space-lg">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center">
<span className="material-symbols-outlined text-[24px]">tune</span>
</div>
<div>
<h1 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
          {t("pages.admin_matching_settings.txt_3")}</h1>
<p className="font-body-md text-body-md text-on-surface-variant">
          {t("pages.admin_matching_settings.txt_algorithmic_matching_engine_se")}</p>
</div>
</div>
</div>
{/* Top Sticky Save Confirmation / Audit Status Bar */}
<form action={adminUpdateMatchingSettingsAction} className="flex flex-col gap-space-lg">
<div className="w-full bg-surface-container-lowest p-space-md rounded-xl shadow-sm mb-space-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-secondary">
<span className="material-symbols-outlined text-[18px]">verified_user</span>
</div>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_5")}{tolerances.price_tolerance_pct}{t("pages.admin_matching_settings.txt_6")}{tolerances.size_tolerance_pct}%</span>
<span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">
          {t("pages.admin_matching_settings.txt_d1_settings_ledger")}</span>
</div>
</div>
<div className="flex items-center gap-space-sm w-full md:w-auto justify-end">
<button type="submit" className="h-9 px-space-md rounded bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm flex items-center gap-1.5 font-bold">
<span className="material-symbols-outlined text-[16px]">check_circle</span>
        {t("pages.admin_matching_settings.txt_8")}</button>
</div>
</div>
{/* Layout: 2 Column Asymmetric Administrative Grid */}
<div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg">
{/* Left Master Column (8 Cols): Core Formulae & Thresholds */}
<div className="xl:col-span-8 flex flex-col gap-space-lg">
{/* Module 1: Price & Budget Tolerance */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
<div className="flex items-start justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">payments</span>
<div>
<span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">MODULE 01</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">{t("pages.admin_matching_settings.txt_price_amp_budget_tolerance")}</h2>
</div>
</div>
<span className="font-label-sm text-label-sm px-2 py-0.5 bg-surface-container text-on-surface-variant rounded-full font-bold">
            Algorithmic Cap
          </span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md pt-space-xs">
{/* Price Tolerance Slider Box */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between gap-space-sm">
<div className="flex justify-between items-center">
<label className="font-label-md text-label-md text-on-surface font-bold" htmlFor="price-tolerance">{t("pages.admin_matching_settings.txt_price_tolerance")}</label>
<div className="flex items-center bg-surface-container-lowest px-2 py-1 rounded shadow-sm">
<input name="price_tolerance_pct" className="w-12 text-right font-numerical-data text-numerical-data font-bold text-on-surface bg-transparent focus:outline-none" id="price-tolerance-val" max="100" min="0" type="number" defaultValue={tolerances.price_tolerance_pct} />
<span className="font-label-md text-label-md text-on-surface-variant font-bold ml-1">%</span>
</div>
</div>
<input className="w-full accent-primary h-2 bg-surface-container rounded-lg cursor-pointer" id="price-tolerance" max="100" min="0" type="range" defaultValue={tolerances.price_tolerance_pct} />
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.admin_matching_settings.txt_11")}</p>
</div>
{/* Approximate Mode Input Box */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between gap-space-sm">
<div className="flex justify-between items-center">
<label className="font-label-md text-label-md text-on-surface font-bold" htmlFor="approx-budget-val">{t("pages.admin_matching_settings.txt_12")}</label>
<div className="flex items-center bg-surface-container-lowest px-2 py-1 rounded shadow-sm">
<input className="w-10 text-right font-numerical-data text-numerical-data font-bold text-on-surface bg-transparent focus:outline-none" id="approx-budget-val" max="30" min="1" type="number" defaultValue="10" />
<span className="font-label-md text-label-md text-on-surface-variant font-bold ml-1">%</span>
</div>
</div>
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px] text-surface-tint">info</span>
<span>Approximate Mode Percentage Margin</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.admin_matching_settings.txt_13")}</p>
</div>
</div>
{/* Negotiation Bonus Toggle */}
<div className="bg-surface-container-low p-space-md rounded-lg flex items-center justify-between gap-space-md">
<div className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">handshake</span>
<div>
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_negotiable_listing_buffer")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">
                {t("pages.admin_matching_settings.txt_negotiable")}</div>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer shrink-0">
<input defaultChecked={true} className="sr-only peer" type="checkbox" />
<div className="w-11 h-6 bg-surface-container peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:border-surface-variant after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
</label>
</div>
</section>
{/* Module 2: Size & Land Area Tolerance */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
<div className="flex items-start justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-surface-tint text-[22px]">square_foot</span>
<div>
<span className="font-label-sm text-label-sm text-surface-tint uppercase font-bold tracking-wider">MODULE 02</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">{t("pages.admin_matching_settings.txt_size_amp_land_area_tolerance")}</h2>
</div>
</div>
<span className="font-label-sm text-label-sm px-2 py-0.5 bg-surface-container text-on-surface-variant rounded-full font-bold">
            Chattogram Land Unit Standard
          </span>
</div>
<div className="grid grid-cols-1 md:grid-cols-12 gap-space-md pt-space-xs items-center">
<div className="md:col-span-7 bg-surface-container-low p-space-md rounded-lg flex flex-col gap-space-sm">
<div className="flex justify-between items-center">
<label className="font-label-md text-label-md text-on-surface font-bold" htmlFor="size-tolerance">{t("pages.admin_matching_settings.txt_size_tolerance")}</label>
<div className="flex items-center bg-surface-container-lowest px-2 py-1 rounded shadow-sm">
<input name="size_tolerance_pct" className="w-12 text-right font-numerical-data text-numerical-data font-bold text-on-surface bg-transparent focus:outline-none" id="size-tolerance-val" max="50" min="0" type="number" defaultValue={tolerances.size_tolerance_pct} />
<span className="font-label-md text-label-md text-on-surface-variant font-bold ml-1">%</span>
</div>
</div>
<input className="w-full accent-primary h-2 bg-surface-container rounded-lg cursor-pointer" id="size-tolerance" max="50" min="0" type="range" defaultValue={tolerances.size_tolerance_pct} />
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.admin_matching_settings.txt_18")}</p>
</div>
{/* Unit Auto Conversion Locked Badge */}
<div className="md:col-span-5 bg-surface-container-low p-space-md rounded-lg flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("dashboard_extra.extra_191")}</span>
<span className="flex items-center gap-1 font-label-sm text-label-sm text-on-surface-variant font-bold bg-surface-container-lowest px-2 py-0.5 rounded shadow-sm">
<span className="material-symbols-outlined text-[13px] text-secondary">lock</span>
                {t("pages.admin_matching_settings.txt_20")}</span>
</div>
<div className="flex flex-wrap gap-1 mt-1">
<span className="font-label-sm text-label-sm bg-surface-container px-2 py-0.5 rounded text-on-surface font-numerical-data">{t("pages.admin_matching_settings.txt_21")}</span>
<span className="font-label-sm text-label-sm bg-surface-container px-2 py-0.5 rounded text-on-surface font-numerical-data">{t("pages.admin_matching_settings.txt_22")}</span>
<span className="font-label-sm text-label-sm bg-surface-container px-2 py-0.5 rounded text-on-surface font-numerical-data">{t("pages.admin_matching_settings.txt_23")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              {t("pages.admin_matching_settings.txt_24")}</p>
</div>
</div>
</section>
{/* Module 3: Geographic & Category Match Level */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
<div className="flex items-start justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[22px]">location_on</span>
<div>
<span className="font-label-sm text-label-sm text-primary uppercase font-bold tracking-wider">MODULE 03</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">{t("pages.admin_matching_settings.txt_25")}</h2>
</div>
</div>
<span className="font-label-sm text-label-sm px-2 py-0.5 bg-surface-container text-on-surface-variant rounded-full font-bold">
            Chattogram Urban GIS
          </span>
</div>
{/* Category Must Match Notice (Locked) */}
<div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm">
<div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0 mt-0.5">
<span className="material-symbols-outlined text-[16px]">lock</span>
</div>
<div className="flex-1">
<div className="flex items-center gap-2">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_category_must_match")}</span>
<span className="font-label-sm text-label-sm px-2 py-0.2 bg-primary text-on-primary rounded font-bold">LOCKED ON</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              {t("pages.admin_matching_settings.txt_27")}</p>
</div>
</div>
{/* Location Matching Level Radio Group */}
<div className="flex flex-col gap-space-xs">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_location_hierarchy_precision")}</span>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm pt-1">
{/* Option 1: Selected */}
<label className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm cursor-pointer hover:bg-surface-container transition-colors">
<input defaultChecked={true} className="mt-1 accent-primary" name="location_level" type="radio" defaultValue="same_area" />
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_29")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_matching_settings.txt_same_ward_locality_agrabad_ca_")}</span>
<span className="font-label-sm text-label-sm text-secondary font-bold mt-1">{t("pages.admin_matching_settings.txt_31")}</span>
</div>
</label>
{/* Option 2 */}
<label className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm cursor-pointer hover:bg-surface-container transition-colors">
<input className="mt-1 accent-primary" name="location_level" type="radio" defaultValue="same_thana" />
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_32")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_matching_settings.txt_same_upazila_or_thana")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant mt-1">{t("pages.admin_matching_settings.txt_34")}</span>
</div>
</label>
{/* Option 3 */}
<label className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm cursor-pointer hover:bg-surface-container transition-colors">
<input className="mt-1 accent-primary" name="location_level" type="radio" defaultValue="same_district" />
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_35")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_matching_settings.txt_greater_ctg_metro")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant mt-1">{t("pages.admin_matching_settings.txt_37")}</span>
</div>
</label>
</div>
</div>
</section>
{/* Module 5: Developer - Land Joint Venture Rules */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
<div className="flex items-start justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">domain</span>
<div>
<span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">MODULE 05</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">{t("pages.admin_matching_settings.txt_38")}</h2>
</div>
</div>
<span className="font-label-sm text-label-sm px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded-full font-bold">
            CDA Compliance
          </span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
{/* Minimum Road Width (Locked) */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_39")}</span>
<span className="font-label-sm text-label-sm bg-primary text-on-primary px-2 py-0.2 rounded font-bold">{t("pages.admin_matching_settings.txt_40")}</span>
</div>
<div className="flex items-center gap-2 text-on-surface font-numerical-data text-headline-sm font-bold">
<span>{t("pages.admin_matching_settings.txt_40_ft")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant font-normal">{t("pages.admin_matching_settings.txt_42")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.admin_matching_settings.txt_cda_far_masterplan_-")}</p>
</div>
{/* JV Ratio Tolerance */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_44")}</span>
<span className="font-label-sm text-label-sm bg-surface-container-lowest text-on-surface font-numerical-data px-2 py-0.5 rounded shadow-sm font-bold">{t("pages.admin_matching_settings.txt_45")}</span>
</div>
<div className="flex items-center gap-2 text-on-surface font-numerical-data text-headline-sm font-bold">
<span>{t("pages.admin_matching_settings.txt_46")}</span>
<span className="font-label-sm text-label-sm text-secondary font-bold">{t("pages.admin_matching_settings.txt_47")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.admin_matching_settings.txt_48")}</p>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-sm pt-space-xs">
{/* Checkbox 1 */}
<label className="bg-surface-container-low p-space-sm rounded flex items-center gap-space-sm cursor-pointer hover:bg-surface-container transition-colors">
<input defaultChecked={true} className="w-4 h-4 accent-primary rounded" type="checkbox" />
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_signing_money_threshold")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_matching_settings.txt_50")}</span>
</div>
</label>
{/* Checkbox 2 */}
<label className="bg-surface-container-low p-space-sm rounded flex items-center gap-space-sm cursor-pointer hover:bg-surface-container transition-colors">
<input defaultChecked={true} className="w-4 h-4 accent-primary rounded" type="checkbox" />
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_51")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_matching_settings.txt_52")}</span>
</div>
</label>
</div>
</section>
</div>
{/* Right Side Column (4 Cols): Weight Distribution & Security Policy */}
<div className="xl:col-span-4 flex flex-col gap-space-lg">
{/* Module 4: Scoring Weights & Metric Weights */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
<div className="flex items-start justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[22px]">analytics</span>
<div>
<span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">MODULE 04</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">{t("pages.admin_matching_settings.txt_53")}</h2>
</div>
</div>
</div>
{/* Global Score Display Toggle */}
<div className="flex items-center justify-between p-space-sm bg-surface-container-low rounded-lg">
<div>
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_score_display")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_matching_settings.txt_55")}</div>
</div>
<label className="relative inline-flex items-center cursor-pointer shrink-0">
<input defaultChecked={true} className="sr-only peer" type="checkbox" />
<div className="w-9 h-5 bg-surface-container peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-surface-container-lowest after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:border-surface-variant after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
{/* Weight Distribution Donut/Bar Chart Visual */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-space-sm">
<div className="flex justify-between items-center">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-bold">{t("pages.admin_matching_settings.txt_total_100")}</span>
<span className="font-numerical-data text-label-sm font-bold text-on-surface bg-surface-container-lowest px-2 py-0.5 rounded shadow-sm">{t("pages.admin_matching_settings.txt_57")}</span>
</div>
{/* Segmented Progress Bar Visual */}
<div className="w-full h-3 rounded-full bg-surface-container flex overflow-hidden">
<div className="bg-primary h-full" style={{"width":"35%"}} title={t("pages.admin_matching_settings.title_58")}></div>
<div className="bg-secondary h-full" style={{"width":"30%"}} title={t("pages.admin_matching_settings.title_59")}></div>
<div className="bg-surface-tint h-full" style={{"width":"20%"}} title={t("pages.admin_matching_settings.title_60")}></div>
<div className="bg-secondary-container h-full" style={{"width":"10%"}} title={t("pages.admin_matching_settings.title_61")}></div>
<div className="bg-outline h-full" style={{"width":"5%"}} title={t("pages.admin_matching_settings.title_62")}></div>
</div>
{/* Parameter Weight Sliders list */}
<div className="flex flex-col gap-space-sm pt-space-xs">
{/* Item 1: Location */}
<div className="flex flex-col gap-1">
<div className="flex justify-between items-center font-label-md text-label-md">
<span className="flex items-center gap-1.5 text-on-surface">
<span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
                  {t("pages.admin_matching_settings.txt_location")}</span>
<span className="font-numerical-data text-numerical-data font-bold text-on-surface">{t("pages.admin_matching_settings.txt_64")}</span>
</div>
<input className="w-full accent-primary h-1.5 bg-surface-container rounded cursor-pointer" max="100" min="0" type="range" defaultValue="35" />
</div>
{/* Item 2: Price */}
<div className="flex flex-col gap-1">
<div className="flex justify-between items-center font-label-md text-label-md">
<span className="flex items-center gap-1.5 text-on-surface">
<span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                  {t("pages.admin_matching_settings.txt_price_budget")}</span>
<span className="font-numerical-data text-numerical-data font-bold text-on-surface">{t("pages.admin_matching_settings.txt_66")}</span>
</div>
<input className="w-full accent-secondary h-1.5 bg-surface-container rounded cursor-pointer" max="100" min="0" type="range" defaultValue="30" />
</div>
{/* Item 3: Land Size */}
<div className="flex flex-col gap-1">
<div className="flex justify-between items-center font-label-md text-label-md">
<span className="flex items-center gap-1.5 text-on-surface">
<span className="w-2.5 h-2.5 rounded-full bg-surface-tint"></span>
                  {t("pages.admin_matching_settings.txt_land_size")}</span>
<span className="font-numerical-data text-numerical-data font-bold text-on-surface">{t("pages.admin_matching_settings.txt_68")}</span>
</div>
<input className="w-full accent-surface-tint h-1.5 bg-surface-container rounded cursor-pointer" max="100" min="0" type="range" defaultValue="20" />
</div>
{/* Item 4: Road Width */}
<div className="flex flex-col gap-1">
<div className="flex justify-between items-center font-label-md text-label-md">
<span className="flex items-center gap-1.5 text-on-surface">
<span className="w-2.5 h-2.5 rounded-full bg-secondary-container"></span>
                  {t("pages.admin_matching_settings.txt_road_width")}</span>
<span className="font-numerical-data text-numerical-data font-bold text-on-surface">{t("pages.admin_matching_settings.txt_70")}</span>
</div>
<input className="w-full accent-secondary-container h-1.5 bg-surface-container rounded cursor-pointer" max="100" min="0" type="range" defaultValue="10" />
</div>
{/* Item 5: Facing / Corner */}
<div className="flex flex-col gap-1">
<div className="flex justify-between items-center font-label-md text-label-md">
<span className="flex items-center gap-1.5 text-on-surface">
<span className="w-2.5 h-2.5 rounded-full bg-outline"></span>
                  {t("pages.admin_matching_settings.txt_facing_corner")}</span>
<span className="font-numerical-data text-numerical-data font-bold text-on-surface">{t("pages.admin_matching_settings.txt_72")}</span>
</div>
<input className="w-full accent-outline h-1.5 bg-surface-container rounded cursor-pointer" max="100" min="0" type="range" defaultValue="5" />
</div>
</div>
</div>
</section>
{/* Module 6: Excluded Statuses - Locked Security Policy */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
<div className="flex items-start justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-error text-[22px]">gavel</span>
<div>
<span className="font-label-sm text-label-sm text-error uppercase font-bold tracking-wider">MODULE 06</span>
<h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">{t("pages.admin_matching_settings.txt_73")}</h2>
</div>
</div>
<span className="font-label-sm text-label-sm bg-error-container text-on-error-container px-2 py-0.5 rounded font-bold">
            SECURITY POLICY
          </span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          {t("pages.admin_matching_settings.txt_74")}</p>
{/* Locked Exclusion Badges */}
<div className="flex flex-col gap-space-xs">
{/* Sold / Closed */}
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="w-2 h-2 rounded-full bg-error"></span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_sold_closed")}</span>
<span className="font-body-sm text-[11px] text-on-surface-variant">{t("pages.admin_matching_settings.txt_76")}</span>
</div>
</div>
<span className="font-label-sm text-label-sm bg-error-container text-on-error-container font-bold px-2 py-0.5 rounded flex items-center gap-1">
<span className="material-symbols-outlined text-[13px]">lock</span> LOCKED
            </span>
</div>
{/* Rejected */}
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="w-2 h-2 rounded-full bg-error"></span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_rejected")}</span>
<span className="font-body-sm text-[11px] text-on-surface-variant">{t("pages.admin_matching_settings.txt_78")}</span>
</div>
</div>
<span className="font-label-sm text-label-sm bg-error-container text-on-error-container font-bold px-2 py-0.5 rounded flex items-center gap-1">
<span className="material-symbols-outlined text-[13px]">lock</span> LOCKED
            </span>
</div>
{/* Inactive */}
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="w-2 h-2 rounded-full bg-outline"></span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_inactive")}</span>
<span className="font-body-sm text-[11px] text-on-surface-variant">{t("pages.admin_matching_settings.txt_80")}</span>
</div>
</div>
<span className="font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant font-bold px-2 py-0.5 rounded flex items-center gap-1">
<span className="material-symbols-outlined text-[13px]">lock</span> LOCKED
            </span>
</div>
{/* Archived / Trash */}
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="w-2 h-2 rounded-full bg-outline"></span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_archived")}</span>
<span className="font-body-sm text-[11px] text-on-surface-variant">{t("pages.admin_matching_settings.txt_82")}</span>
</div>
</div>
<span className="font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant font-bold px-2 py-0.5 rounded flex items-center gap-1">
<span className="material-symbols-outlined text-[13px]">lock</span> LOCKED
            </span>
</div>
</div>
<div className="p-space-sm bg-surface-container-low rounded text-on-surface-variant font-body-sm text-body-sm flex items-start gap-2">
<span className="material-symbols-outlined text-[16px] text-secondary mt-0.5">policy</span>
<span>{t("pages.admin_matching_settings.txt_83")}</span>
</div>
</section>
{/* Institutional Quick Audit Card */}
<div className="bg-surface-container-low p-space-md rounded-xl flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">history_edu</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_matching_settings.txt_84")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_matching_settings.txt_85")}</span>
</div>
</div>
<button className="font-label-sm text-label-sm text-primary font-bold hover:underline">
          {t("pages.admin_matching_settings.txt_86")}</button>
</div>
</div>
</div>
{/* Bottom Save Action Bar for Mobile & Quick Reach */}
<div className="mt-space-xl p-space-md bg-surface-container-lowest rounded-xl shadow-sm flex flex-col sm:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-surface-tint">info</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">
        {t("pages.admin_matching_settings.txt_87")}</span>
</div>
<div className="flex items-center gap-space-sm w-full sm:w-auto justify-end">
<button className="h-9 px-space-md rounded bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm flex items-center gap-1.5 font-bold" type="submit">
<span className="material-symbols-outlined text-[16px]">save</span>
        {t("pages.admin_matching_settings.txt_8")}</button>
</div>
</div>
</form>
{/* Confirmation Modal Dialog */}
<div className="fixed inset-0 z-50 flex items-center justify-center bg-primary-container/40 backdrop-blur-sm hidden" id="save-confirm-modal">
<div className="bg-surface-container-lowest rounded-xl p-space-lg max-w-lg w-full mx-space-md shadow-xl flex flex-col gap-space-md">
<div className="flex items-start gap-space-md">
<div className="w-12 h-12 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary shrink-0">
<span className="material-symbols-outlined text-[28px]">published_with_changes</span>
</div>
<div className="flex flex-col gap-1">
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
            {t("pages.admin_matching_settings.txt_88")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
            {t("pages.admin_matching_settings.txt_89")}</p>
</div>
</div>
<div className="p-space-sm bg-surface-container-low rounded-lg flex flex-col gap-1 font-body-sm text-body-sm">
<div className="flex justify-between text-on-surface">
<span className="font-bold">{t("pages.admin_matching_settings.txt_90")}</span>
<span className="font-numerical-data font-bold">{t("pages.admin_matching_settings.txt_91")}</span>
</div>
<div className="flex justify-between text-on-surface">
<span className="font-bold">{t("pages.admin_matching_settings.txt_92")}</span>
<span className="font-numerical-data font-bold">{t("pages.admin_matching_settings.txt_93")}</span>
</div>
<div className="flex justify-between text-on-surface">
<span className="font-bold">{t("pages.admin_matching_settings.txt_94")}</span>
<span className="font-numerical-data text-secondary font-bold">{t("pages.admin_matching_settings.txt_-")}</span>
</div>
</div>
<div className="flex items-center justify-end gap-space-sm pt-space-xs">
<button className="h-9 px-space-md rounded bg-surface-container text-on-surface font-label-md text-label-md hover:bg-surface-container-high transition-colors" type="button">
          {t("pages.admin_matching_manual.txt_cancel")}</button>
<button className="h-9 px-space-md rounded bg-primary text-on-primary font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm flex items-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[16px]">check</span>
          {t("pages.admin_matching_settings.txt_95")}</button>
</div>
</div>
</div>
{/* Notification Toast Container */}
<div className="fixed bottom-space-lg right-space-lg z-50 hidden transition-all duration-300" id="toast">
<div className="bg-primary text-on-primary px-space-md py-space-sm rounded-lg shadow-xl flex items-center gap-space-sm font-label-md text-label-md">
<span className="material-symbols-outlined text-secondary-container text-[20px]">check_circle</span>
<span id="toast-message">{t("pages.admin_matching_settings.txt_96")}</span>
</div>
</div>

</div>
      </div>
    </DashboardShell>
  );
}
