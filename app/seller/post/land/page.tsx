import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { postPropertyAction } from "@/lib/actions/property";
import { MediaField } from "@/components/common/media-field";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="seller" title="Post Property Land Plot Form">
      <div className="w-full  px-space-lg bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-16">
{/* Top Progress & Notification Section */}
<div className="flex flex-col gap-6 mb-8">
{/* Header Block with Institutional Metadata */}
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-surface-container-lowest p-6 rounded-lg shadow-sm">
<div className="flex flex-col gap-1">
<div className="flex items-center gap-2 text-primary font-label-md">
<span className="px-2 py-0.5 bg-primary-container text-on-primary-container rounded text-label-sm font-label-sm">{t("pages.seller_post_land.txt_-")}</span>
<span className="text-outline">/</span>
<span className="text-on-surface-variant font-label-md">{t("pages.seller_post_land.txt_2")}</span>
</div>
<h1 className="text-headline-lg font-headline-lg text-primary tracking-tight">{t("pages.seller_post_land.txt_3")}</h1>
<p className="text-body-md font-body-md text-on-surface-variant">{t("pages.seller_post_land.txt_4")}</p>
</div>
<div className="flex flex-wrap items-center gap-3">
<div className="flex items-center gap-2 bg-surface-container-low px-3 py-2 rounded-lg">
<span className="material-symbols-outlined text-[18px] text-primary">verified_user</span>
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_5")}</span>
<span className="text-numerical-data font-numerical-data text-primary">DRAFT-CTG-PLT-4091</span>
</div>
</div>
<div className="flex items-center gap-2 bg-surface-container-low px-3 py-2 rounded-lg">
<span className="material-symbols-outlined text-[18px] text-secondary">shield</span>
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_6")}</span>
<span className="text-label-md font-label-lg text-on-surface">{t("pages.seller_post_land.txt_7")}</span>
</div>
</div>
</div>
</div>
{/* Stepper Indicator */}
<div className="bg-surface-container-lowest p-4 rounded-lg shadow-sm">
<div className="grid grid-cols-2 md:grid-cols-6 gap-2">
<div className="flex items-center gap-2 p-2 bg-surface-container-low rounded-lg opacity-80">
<span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-sm font-numerical-data">✓</span>
<div className="flex flex-col min-w-0">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_8")}</span>
<span className="text-label-md font-label-lg text-on-surface truncate">{t("property.category")}</span>
</div>
</div>
<div className="flex items-center gap-2 p-2 bg-surface-container-low rounded-lg opacity-80">
<span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-sm font-numerical-data">✓</span>
<div className="flex flex-col min-w-0">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_9")}</span>
<span className="text-label-md font-label-lg text-on-surface truncate">{t("pages.seller_post_land.txt_10")}</span>
</div>
</div>
<div className="flex items-center gap-2 p-2 bg-surface-container-low rounded-lg opacity-80">
<span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-sm font-numerical-data">✓</span>
<div className="flex flex-col min-w-0">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_11")}</span>
<span className="text-label-md font-label-lg text-on-surface truncate">{t("pages.agent_listings__id_.txt_3")}</span>
</div>
</div>
<div className="flex items-center gap-2 p-2 bg-surface-container-low rounded-lg opacity-80">
<span className="w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-sm font-numerical-data">✓</span>
<div className="flex flex-col min-w-0">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_12")}</span>
<span className="text-label-md font-label-lg text-on-surface truncate">{t("pages.seller_post_land.txt_13")}</span>
</div>
</div>
{/* Active Stepper Step */}
<div className="flex items-center gap-2 p-2 bg-primary text-on-primary rounded-lg shadow-sm">
<span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center text-label-sm font-numerical-data">{t("pages.agent_submit.txt_14")}</span>
<div className="flex flex-col min-w-0">
<span className="text-label-sm font-label-sm text-primary-fixed-dim">{t("pages.seller_post_land.txt_14")}</span>
<span className="text-label-md font-label-lg text-on-primary truncate">{t("pages.seller_post_land.txt_15")}</span>
</div>
</div>
<div className="flex items-center gap-2 p-2 bg-surface-container-low rounded-lg opacity-50">
<span className="w-6 h-6 rounded-full bg-surface-dim text-on-surface-variant flex items-center justify-center text-label-sm font-numerical-data">{t("pages.agent_submit.txt_16")}</span>
<div className="flex flex-col min-w-0">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_16")}</span>
<span className="text-label-md font-label-lg text-on-surface-variant truncate">{t("pages.seller_post_land.txt_17")}</span>
</div>
</div>
</div>
</div>
{/* Red Alert Box: Realistic Bangla Validation Error Variant */}
<div className="p-4 bg-error-container text-on-error-container rounded-lg flex items-start gap-3.5 shadow-sm">
<span className="material-symbols-outlined text-error text-[24px] mt-0.5">error</span>
<div className="flex flex-col gap-1 w-full">
<div className="flex items-center justify-between">
<span className="font-label-lg text-label-lg text-error">{t("pages.seller_post_land.txt_form_validation_errors")}</span>
<span className="text-label-sm font-label-sm px-2 py-0.5 bg-error text-on-error rounded">{t("pages.seller_post_land.txt_19")}</span>
</div>
<ul className="text-body-md font-body-md text-on-error-container list-disc list-inside space-y-1">
<li>{t("pages.seller_post_land.txt_20")}</li>
<li>{t("pages.seller_post_land.txt_21")}</li>
</ul>
</div>
</div>
</div>
{/* Main Multi-section Form Grid */}
<form action={postPropertyAction} className="flex flex-col gap-8" id="property-form">
<input type="hidden" name="category" value="residential-plot" />
{/* 1. অবস্থান ও ঠিকানা (Location) */}
<div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-6">
<div className="flex items-center justify-between pb-3 bg-surface-container-low -mx-6 -mt-6 p-6 rounded-t-lg">
<div className="flex items-center gap-2">
<span className="w-2.5 h-6 bg-primary rounded-full"></span>
<h2 className="text-headline-md font-headline-md text-primary">{t("pages.seller_post_land.txt_location")}</h2>
</div>
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_cda_master_area")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_apartment.txt_division")}</label>
<input name="division" className="h-[38px] px-3 bg-surface-container-low rounded-lg text-body-md font-body-md text-on-surface" readOnly type="text" defaultValue="Chattogram" />
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_apartment.txt_district")}</label>
<input name="district" className="h-[38px] px-3 bg-surface-container-low rounded-lg text-body-md font-body-md text-on-surface" readOnly type="text" defaultValue="Chattogram" />
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_land.txt_thana")}</label>
<input name="upazila" className="h-[38px] px-3 bg-surface-container-low rounded-lg text-body-md font-body-md text-on-surface" type="text" defaultValue="Panchlaish" />
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_land.txt_locality")}</label>
<input name="area" className="h-[38px] px-3 bg-surface-container-low rounded-lg text-body-md font-body-md text-on-surface" type="text" defaultValue="Panchlaish R/A" />
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
{/* Public Facing Road/Block */}
<div className="flex flex-col gap-1.5">
<div className="flex items-center justify-between">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_26")}</label>
<span className="text-label-sm font-label-sm text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">public</span> {t("pages.agent_submit.txt_62")}</span>
</div>
<input name="block" className="h-[38px] px-3 bg-surface-container-lowest rounded-lg text-body-md font-body-md text-on-surface shadow-sm focus:bg-surface-container-low" type="text" defaultValue={t("dashboard_extra.extra_119")} />
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_land.txt_27")}</span>
</div>
{/* Strict Private Administrative Address */}
<div className="flex flex-col gap-1.5 bg-surface-container-low p-4 rounded-lg">
<div className="flex items-center justify-between">
<label className="text-label-md font-label-md text-primary flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-error">lock</span>
              {t("pages.seller_post_land.txt_28")}</label>
<span className="text-label-sm font-label-sm bg-primary text-on-primary px-2 py-0.5 rounded">Admin Only - Strictly Private</span>
</div>
<input name="full_address" className="h-[38px] px-3 bg-surface-container-lowest rounded-lg text-body-md font-body-md text-on-surface mt-1" type="text" defaultValue={t("dashboard_extra.extra_120")} />
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_land.txt_29")}</span>
</div>
</div>
</div>
{/* 2. জমির বিবরণ ও পরিমাপ (Land Details & Size) */}
<div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-6">
<div className="flex items-center justify-between pb-3 bg-surface-container-low -mx-6 -mt-6 p-6 rounded-t-lg">
<div className="flex items-center gap-2">
<span className="w-2.5 h-6 bg-primary rounded-full"></span>
<h2 className="text-headline-md font-headline-md text-primary">{t("pages.seller_post_land.txt_land_details_amp_size")}</h2>
</div>
<span className="text-label-sm font-label-sm text-secondary font-label-lg">{t("pages.seller_post_land.txt_31")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
{/* Area Input with Smart Metric Converter */}
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_32")}</label>
<div className="flex items-center shadow-sm rounded-lg overflow-hidden">
<input name="size_value" className="w-full h-[38px] px-3 bg-surface-container-lowest text-numerical-data font-numerical-data text-primary" type="number" step="any" defaultValue="8.5" required />
<select name="size_unit" className="h-[38px] px-3 bg-surface-container-high text-label-md font-label-md text-primary">
<option value="katha">{t("pages.admin_properties_new.txt_katha")}</option>
<option value="shatak">{t("pages.seller_post_land.txt_decimal")}</option>
<option value="bigha">{t("pages.admin_properties_new.txt_bigha")}</option>
<option value="sqft">{t("pages.buyer_requirements_new.txt_sq_ft")}</option>
</select>
</div>
<div className="p-2.5 bg-surface-container-low rounded-lg mt-1 text-label-sm font-label-sm text-primary flex items-center justify-between">
<span>{t("pages.seller_post_land.txt_34")}</span>
<span className="font-numerical-data text-secondary">{t("pages.seller_post_land.txt_35")}</span>
</div>
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_front_road_width")}</label>
<div className="flex items-center shadow-sm rounded-lg overflow-hidden">
<input name="road_width" className="w-full h-[38px] px-3 bg-surface-container-lowest text-numerical-data font-numerical-data text-primary" type="number" step="any" defaultValue="40" />
<span className="h-[38px] px-3 bg-surface-container-high flex items-center text-label-md font-label-md text-on-surface">{t("pages.developer_requirements_new.txt_feet")}</span>
</div>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_land.txt_37")}</span>
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("dashboard_extra.extra_121")}</label>
<div className="flex items-center shadow-sm rounded-lg overflow-hidden">
<input className="w-full h-[38px] px-3 bg-surface-container-lowest text-numerical-data font-numerical-data text-primary" type="text" defaultValue={t("dashboard_extra.extra_122")} />
<span className="h-[38px] px-3 bg-surface-container-high flex items-center text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_frontage")}</span>
</div>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_land.txt_39")}</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_facing_direction")}</label>
<select name="facing" className="h-[38px] px-3 bg-surface-container-lowest text-body-md font-body-md text-on-surface shadow-sm rounded-lg">
<option value={t("pages.seller_post_land.value_41")}>{t("pages.developer_requirements_new.txt_south_facing")}</option>
<option value={t("pages.seller_post_land.value_42")}>{t("pages.seller_post_development.txt_east_facing")}</option>
<option value={t("pages.seller_post_land.value_43")}>{t("pages.seller_post_development.txt_north_facing")}</option>
<option value={t("pages.seller_post_land.value_44")}>{t("pages.seller_post_land.txt_west_facing")}</option>
</select>
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.buyer_requirements_new.txt_corner_plot")}</label>
<div className="flex items-center gap-4 h-[38px]">
<label className="flex items-center gap-2 cursor-pointer">
<input defaultChecked={true} className="w-4 h-4 text-primary" name="corner" value="1" type="radio" />
<span className="text-body-md font-body-md text-on-surface">{t("pages.seller_post_land.txt_dual_corner_front")}</span>
</label>
<label className="flex items-center gap-2 cursor-pointer">
<input className="w-4 h-4 text-primary" name="corner" value="0" type="radio" />
<span className="text-body-md font-body-md text-on-surface">{t("pages.seller_post_land.txt_regular_single")}</span>
</label>
</div>
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_land_condition")}</label>
<input name="condition" className="h-[38px] px-3 bg-surface-container-lowest text-body-md font-body-md text-on-surface shadow-sm rounded-lg" type="text" defaultValue={t("dashboard_extra.extra_123")} />
</div>
</div>
{/* Utilities Tags */}
<div className="flex flex-col gap-2 pt-2">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_utilities_available")}</label>
<div className="flex flex-wrap gap-2.5">
<span className="px-3 py-1.5 bg-surface-container-low text-primary rounded-lg text-label-md font-label-md flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-secondary">bolt</span> {t("pages.seller_post_land.txt_50")}</span>
<span className="px-3 py-1.5 bg-surface-container-low text-primary rounded-lg text-label-md font-label-md flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-secondary">local_fire_department</span> {t("pages.seller_post_land.txt_51")}</span>
<span className="px-3 py-1.5 bg-surface-container-low text-primary rounded-lg text-label-md font-label-md flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-secondary">water_drop</span> {t("pages.seller_post_land.txt_52")}</span>
<span className="px-3 py-1.5 bg-surface-container-low text-primary rounded-lg text-label-md font-label-md flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px] text-secondary">alt_route</span> {t("pages.seller_post_land.txt_53")}</span>
</div>
</div>
</div>
{/* 3. আইনি ও মালিকানা নথিপত্র (Legal & Ownership Records) */}
<div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-6">
<div className="flex items-center justify-between pb-3 bg-surface-container-low -mx-6 -mt-6 p-6 rounded-t-lg">
<div className="flex items-center gap-2">
<span className="w-2.5 h-6 bg-primary rounded-full"></span>
<h2 className="text-headline-md font-headline-md text-primary">{t("pages.seller_post_land.txt_legal_amp_ownership_records")}</h2>
</div>
<span className="text-label-sm font-label-sm bg-primary text-on-primary px-2.5 py-1 rounded">{t("pages.seller_post_land.txt_55")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_ownership_type")}</label>
<input className="h-[38px] px-3 bg-surface-container-lowest text-body-md font-body-md text-on-surface shadow-sm rounded-lg" type="text" defaultValue={t("dashboard_extra.extra_124")} />
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_land.txt_57")}</span>
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_khatian_amp_mutation")}</label>
<input className="h-[38px] px-3 bg-surface-container-lowest text-body-md font-body-md text-on-surface shadow-sm rounded-lg" type="text" defaultValue={t("dashboard_extra.extra_125")} />
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_land.txt_59")}</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_cda_masterplan_zone")}</label>
<input className="h-[38px] px-3 bg-surface-container-lowest text-body-md font-body-md text-on-surface shadow-sm rounded-lg" type="text" defaultValue={t("dashboard_extra.extra_126")} />
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_cs_rs_bs_dag_no")}</label>
<input className="h-[38px] px-3 bg-surface-container-lowest text-numerical-data font-numerical-data text-primary shadow-sm rounded-lg" type="text" defaultValue={t("dashboard_extra.extra_127")} />
</div>
</div>
</div>
{/* 4. মূল্য ও আর্থিক কাঠামো (Price & Budget) */}
<div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-6">
<div className="flex items-center justify-between pb-3 bg-surface-container-low -mx-6 -mt-6 p-6 rounded-t-lg">
<div className="flex items-center gap-2">
<span className="w-2.5 h-6 bg-primary rounded-full"></span>
<h2 className="text-headline-md font-headline-md text-primary">{t("pages.seller_post_land.txt_price_amp_budget")}</h2>
</div>
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_bdt")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_asking_price_-_total")}</label>
<div className="flex items-center shadow-sm rounded-lg overflow-hidden">
<span className="h-[38px] px-3 bg-surface-container-high flex items-center text-label-md font-numerical-data text-primary font-bold">{t("pages.admin_deals.txt_6")}</span>
<input name="asking_price" className="w-full h-[38px] px-3 bg-surface-container-lowest text-numerical-data font-numerical-data text-primary font-bold" type="number" step="any" defaultValue="25500000" required />
</div>
<div className="flex items-center justify-between text-label-sm font-label-sm text-outline-variant mt-1">
<span>{t("pages.seller_post_land.txt_65")}</span>
<span className="font-numerical-data text-primary">{t("pages.seller_post_land.txt_66")}</span>
</div>
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_land.txt_negotiation")}</label>
<div className="flex items-center gap-4 h-[38px]">
<label className="flex items-center gap-2 cursor-pointer">
<input defaultChecked={true} className="w-4 h-4 text-primary" name="nego" type="radio" />
<span className="text-body-md font-body-md text-on-surface">{t("pages.seller_post_land.txt_68")}</span>
</label>
<label className="flex items-center gap-2 cursor-pointer">
<input className="w-4 h-4 text-primary" name="nego" type="radio" />
<span className="text-body-md font-body-md text-on-surface">{t("pages.seller_post_land.txt_fixed")}</span>
</label>
</div>
</div>
{/* Strictly Hidden Bottom Price for Admin Resolution */}
<div className="flex flex-col gap-1.5 bg-surface-container-low p-3.5 rounded-lg">
<div className="flex items-center justify-between">
<label className="text-label-md font-label-md text-error flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">lock</span>
              {t("pages.seller_post_land.txt_bottom_price")}</label>
<span className="text-label-sm font-label-sm text-error bg-error-container px-2 py-0.2 rounded">Admin Only</span>
</div>
<div className="flex items-center shadow-sm rounded-lg overflow-hidden mt-1">
<span className="h-[38px] px-3 bg-surface-container-high flex items-center text-label-md font-numerical-data text-primary font-bold">{t("pages.admin_deals.txt_6")}</span>
<input name="bottom_price" className="w-full h-[38px] px-3 bg-surface-container-lowest text-numerical-data font-numerical-data text-error font-bold" type="number" step="any" defaultValue="24000000" />
</div>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_land.txt_71")}</span>
</div>
</div>
</div>
{/* 5. ছবি ও দলিল আপলোডার (Photos & Private Documents) */}
<div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-6">
<div className="flex items-center justify-between pb-3 bg-surface-container-low -mx-6 -mt-6 p-6 rounded-t-lg">
<div className="flex items-center gap-2">
<span className="w-2.5 h-6 bg-primary rounded-full"></span>
<h2 className="text-headline-md font-headline-md text-primary">{t("pages.seller_post_land.txt_photos_amp_private_documents")}</h2>
</div>
<span className="text-label-sm font-label-sm bg-secondary-container text-on-secondary-container px-2.5 py-1 rounded">{t("pages.seller_post_land.txt_aes-256")}</span>
</div>
{/* MANDATORY NOTICE NEXT TO UPLOADER (Verbatim per SRS) */}
<div className="p-4 bg-primary text-on-primary rounded-lg flex items-center gap-3 shadow-sm">
<span className="material-symbols-outlined text-secondary-container text-[26px]">visibility_off</span>
<div className="flex flex-col">
<p className="text-label-lg font-label-lg text-secondary-fixed">{t("pages.seller_post_land.txt_74")}</p>
<span className="text-body-sm font-body-sm text-primary-fixed-dim">(Photos are visible only to admin. They are never shown publicly).</span>
</div>
</div>
{/* Land Photos Section with Tile Previews & Actions */}
<div className="flex flex-col gap-4">
<div className="flex items-center justify-between">
<label className="text-label-lg font-label-lg text-primary flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]">photo_library</span>
            {t("pages.seller_post_land.txt_site_images_for_admin_audit")}</label>
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_land.txt_jpgpng")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
{/* Photo 1: Front Road */}
<div className="flex flex-col bg-surface-container-low rounded-lg overflow-hidden shadow-sm">
<div className="relative h-36 bg-surface-container-high">

<span className="absolute top-2 left-2 px-2 py-0.5 bg-primary text-on-primary rounded text-label-sm font-label-sm">{t("pages.seller_post_land.txt_cover")}</span>
</div>
<div className="p-2 flex items-center justify-between bg-surface-container-lowest">
<span className="text-body-sm font-body-sm text-on-surface truncate">Road_40ft.jpg</span>
<div className="flex items-center gap-1">
<button className="p-1 text-on-surface-variant hover:text-primary rounded" type="button"><span className="material-symbols-outlined text-[16px]">swap_horiz</span></button>
<button className="p-1 text-error hover:bg-error-container rounded" type="button"><span className="material-symbols-outlined text-[16px]">delete</span></button>
</div>
</div>
</div>
{/* Photo 2: Boundary Wall */}
<div className="flex flex-col bg-surface-container-low rounded-lg overflow-hidden shadow-sm">
<div className="relative h-36 bg-surface-container-high">

<span className="absolute top-2 left-2 px-2 py-0.5 bg-surface-container-lowest text-on-surface rounded text-label-sm font-label-sm">{t("pages.seller_post_land.txt_78")}</span>
</div>
<div className="p-2 flex items-center justify-between bg-surface-container-lowest">
<span className="text-body-sm font-body-sm text-on-surface truncate">Boundary_Wall.jpg</span>
<div className="flex items-center gap-1">
<button className="p-1 text-on-surface-variant hover:text-primary rounded" type="button"><span className="material-symbols-outlined text-[16px]">swap_horiz</span></button>
<button className="p-1 text-error hover:bg-error-container rounded" type="button"><span className="material-symbols-outlined text-[16px]">delete</span></button>
</div>
</div>
</div>
{/* Photo 3: Plot Interior View */}
<div className="flex flex-col bg-surface-container-low rounded-lg overflow-hidden shadow-sm">
<div className="relative h-36 bg-surface-container-high">

<span className="absolute top-2 left-2 px-2 py-0.5 bg-surface-container-lowest text-on-surface rounded text-label-sm font-label-sm">{t("pages.seller_post_land.txt_79")}</span>
</div>
<div className="p-2 flex items-center justify-between bg-surface-container-lowest">
<span className="text-body-sm font-body-sm text-on-surface truncate">Plot_Level_View.jpg</span>
<div className="flex items-center gap-1">
<button className="p-1 text-on-surface-variant hover:text-primary rounded" type="button"><span className="material-symbols-outlined text-[16px]">swap_horiz</span></button>
<button className="p-1 text-error hover:bg-error-container rounded" type="button"><span className="material-symbols-outlined text-[16px]">delete</span></button>
</div>
</div>
</div>
{/* Add Photo Slot -> Centralized Media Library */}
<div className="col-span-1 md:col-span-4 mt-2">
  <MediaField
    name="media_ids"
    labelBn="জমির ছবি ও দলিল নির্বাচন বা আপলোড করুন"
    labelEn="Select or Upload Land Photos & Documents"
    multiple={true}
  />
</div>
</div>
</div>
{/* Private Documents Vault Uploader */}
<div className="flex flex-col gap-4 pt-4">
<div className="flex items-center justify-between">
<label className="text-label-lg font-label-lg text-primary flex items-center gap-2">
<span className="material-symbols-outlined text-[18px]">verified</span>
            {t("pages.seller_post_land.txt_confidential_deeds_amp_records")}</label>
<span className="text-label-sm font-label-sm bg-primary-container text-on-primary-container px-2 py-0.5 rounded">Admin Vault AES-256 Protected</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
{/* Doc 1: Deed */}
<div className="p-4 bg-surface-container-low rounded-lg flex flex-col justify-between gap-3 shadow-sm">
<div className="flex items-start gap-3">
<span className="material-symbols-outlined text-secondary text-[28px]">description</span>
<div className="flex flex-col">
<span className="text-label-md font-label-lg text-on-surface">{t("pages.seller_post_land.txt_-_original_deed")}</span>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_land.txt_deed_no_4901pdf")}</span>
</div>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant font-numerical-data">{t("dashboard_extra.extra_128")}</span>
<span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
</div>
</div>
{/* Doc 2: Mutation & Khatian (Error State highlighted per variant) */}
<div className="p-4 bg-error-container/30 rounded-lg flex flex-col justify-between gap-3 shadow-sm">
<div className="flex items-start gap-3">
<span className="material-symbols-outlined text-error text-[28px]">find_in_page</span>
<div className="flex flex-col">
<span className="text-label-md font-label-lg text-error">{t("pages.seller_post_land.txt_86")}</span>
<span className="text-body-sm font-body-sm text-error">{t("pages.seller_post_land.txt_87")}</span>
</div>
</div>
<button className="w-full py-1.5 bg-error text-on-error rounded text-label-md font-label-md flex items-center justify-center gap-1.5 shadow-sm hover:opacity-95" type="button">
<span className="material-symbols-outlined text-[16px]">upload_file</span>
              {t("pages.seller_post_land.txt_pdfjpg")}</button>
</div>
{/* Doc 3: CDA Masterplan Approval Map */}
<div className="p-4 bg-surface-container-low rounded-lg flex flex-col justify-between gap-3 shadow-sm">
<div className="flex items-start gap-3">
<span className="material-symbols-outlined text-secondary text-[28px]">map</span>
<div className="flex flex-col">
<span className="text-label-md font-label-lg text-on-surface">{t("pages.seller_post_land.txt_89")}</span>
<span className="text-body-sm font-body-sm text-outline">CDA_Plan_Permit_2024.pdf</span>
</div>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant font-numerical-data">{t("pages.seller_post_land.txt_mb")}</span>
<span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
</div>
</div>
</div>
</div>
</div>
{/* 6. বিক্রেতার তথ্য ও সম্মতি (Seller Info & Consent) */}
<div className="bg-surface-container-lowest p-6 rounded-lg shadow-sm flex flex-col gap-6">
<div className="flex items-center justify-between pb-3 bg-surface-container-low -mx-6 -mt-6 p-6 rounded-t-lg">
<div className="flex items-center gap-2">
<span className="w-2.5 h-6 bg-primary rounded-full"></span>
<h2 className="text-headline-md font-headline-md text-primary">{t("pages.seller_post_land.txt_seller_info_amp_consent")}</h2>
</div>
<span className="text-label-sm font-label-sm text-secondary flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">security</span> {t("pages.seller_post_land.txt_91")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_land.txt_seller_legal_name")}</label>
<input className="h-[38px] px-3 bg-surface-container-low rounded-lg text-body-md font-body-md text-on-surface" readOnly type="text" defaultValue={t("pages.seller_post_apartment.txt_101")} />
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_land.txt_verified_phone")}</label>
<div className="flex items-center bg-surface-container-low rounded-lg px-3 h-[38px] justify-between">
<span className="text-numerical-data font-numerical-data text-primary">{t("dashboard_extra.extra_82")}</span>
<span className="text-label-sm font-label-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[14px] text-secondary">verified</span> {t("pages.seller_post_land.txt_94")}</span>
</div>
</div>
<div className="flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_land.txt_listing_origin")}</label>
<input className="h-[38px] px-3 bg-surface-container-low rounded-lg text-body-md font-body-md text-on-surface" readOnly type="text" defaultValue={t("dashboard_extra.extra_129")} />
</div>
</div>
{/* Legal Declaration Checkbox */}
<div className="p-4 bg-surface-container-low rounded-lg flex items-start gap-3">
<input defaultChecked={true} className="w-5 h-5 mt-0.5 rounded text-primary focus:ring-0" id="seller-consent" type="checkbox" />
<label className="text-body-md font-body-md text-on-surface cursor-pointer leading-relaxed" htmlFor="seller-consent">
          {t("pages.seller_post_land.txt_96")}</label>
</div>
</div>
{/* Action Action Bar */}
<div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
<button className="w-full sm:w-auto px-6 py-3 bg-surface-container-high text-primary rounded-lg text-label-lg font-label-lg hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2" type="button">
<span className="material-symbols-outlined text-[20px]">draft</span>
<span>{t("pages.agent_submit.txt_save_draft")}</span>
</button>
<div className="flex items-center gap-4 w-full sm:w-auto">
<button className="w-full sm:w-auto px-6 py-3 bg-surface-container-low text-on-surface-variant rounded-lg text-label-lg font-label-lg hover:text-on-surface transition-colors flex items-center justify-center gap-2" type="button">
<span className="material-symbols-outlined text-[20px]">arrow_back</span>
<span>{t("pages.seller_post_land.txt_97")}</span>
</button>
{/* Golden Yellow High-Contrast Institutional CTA */}
<button className="w-full sm:w-auto px-8 py-3 bg-secondary-container text-on-secondary-container font-label-lg text-label-lg rounded-lg shadow-sm hover:opacity-95 transition-all flex items-center justify-center gap-2" type="submit">
<span>{t("pages.seller_post_building.txt_submit_for_approval")}</span>
<span className="material-symbols-outlined text-[20px]">send</span>
</button>
</div>
</div>
</form>
</div>

      </div>
    </DashboardShell>
  );
}
