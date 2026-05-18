import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { postPropertyAction } from "@/lib/actions/property";
import { MediaField } from "@/components/common/media-field";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="seller" title="Post Property Building Form">
      <div className="w-full  px-space-lg bg-surface min-h-screen">
        <div className="flex flex-col w-full">
{/* Interactive Form Container */}
<form action={postPropertyAction} className="flex flex-col gap-space-lg max-w-7xl mx-auto w-full pb-16" id="buildingListingForm">
<input type="hidden" name="category" value="residential-building" />
<input type="hidden" name="division" value="Chattogram" />
<input type="hidden" name="district" value="Chattogram" />
<input type="hidden" name="upazila" value="Panchlaish" />
<input type="hidden" name="area" value="GEC Circle" />
<input type="hidden" name="size_value" value="6" />
<input type="hidden" name="size_unit" value="katha" />
<input type="hidden" name="asking_price" value="125000000" />
{/* Top Action Bar & Status Breadcrumb */}
<div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
<div className="flex flex-col gap-1">
<div className="flex items-center gap-2">
<span className="px-2 py-0.5 rounded bg-primary text-on-primary font-label-sm text-label-sm tracking-wide uppercase">FORM #BLD-882</span>
<span className="flex items-center gap-1 text-secondary font-label-sm text-label-sm bg-secondary/10 px-2 py-0.5 rounded">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> {t("pages.seller_post_building.txt_draft_saved")}</span>
<span className="text-outline text-label-sm font-label-sm">{t("pages.seller_post_building.txt_2")}</span>
</div>
<h1 className="text-headline-lg font-headline-lg text-primary tracking-tight">{t("pages.seller_post_building.txt_3")}<span className="text-on-surface-variant font-body-md text-body-md">(Residential / Commercial Building Form)</span></h1>
<p className="text-on-surface-variant text-body-sm font-body-sm">{t("pages.seller_post_building.txt_4")}</p>
</div>
<div className="flex items-center gap-3 w-full md:w-auto">
<button className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-space-md py-2.5 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg" type="button">
<span className="material-symbols-outlined text-[18px]">save</span>
<span>{t("pages.agent_submit.txt_save_draft")}</span>
</button>
<button className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-space-lg py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-colors shadow-sm font-label-lg text-label-lg" type="submit">
<span className="material-symbols-outlined text-[18px]">verified</span>
<span>{t("pages.seller_post_building.txt_submit_for_approval")}</span>
</button>
</div>
</div>
{/* Mandatory Admin Visibility Notification Ribbon */}
<div className="relative overflow-hidden bg-primary text-on-primary p-space-md rounded-lg shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
<div className="flex items-center gap-space-md min-w-0">
<div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-on-secondary shrink-0">
<span className="material-symbols-outlined text-[24px]">shield_lock</span>
</div>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-secondary-fixed">{t("pages.seller_post_building.txt_confidentiality_notice")}</span>
<p className="text-primary-fixed-dim text-body-sm font-body-sm">
            {t("pages.seller_post_building.txt_photos_are_visible_only_to_adm")}</p>
</div>
</div>
<div className="flex items-center gap-2 shrink-0 bg-primary-container px-space-md py-1.5 rounded text-label-sm font-label-sm text-tertiary-fixed">
<span className="material-symbols-outlined text-[16px]">verified_user</span>
<span>{t("pages.seller_post_building.txt_8")}</span>
</div>
</div>
{/* Section 1: Building Type & Location */}
<div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
<div className="flex items-center justify-between pb-2 border-b border-surface-container">
<div className="flex items-center gap-2">
<span className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center font-label-md text-label-md">{t("pages.buyer.txt_13")}</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_building.txt_building_type_amp_location")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">{t("pages.seller_post_building.txt_10")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-12 gap-space-md items-start">
{/* Building Type Selector */}
<div className="md:col-span-12 flex flex-col gap-2">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_building.txt_11")}</label>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<label className="relative flex items-center gap-3 p-space-md rounded-lg bg-surface-container-low cursor-pointer transition-all">
<input defaultChecked={true} className="w-4 h-4 text-primary accent-primary" name="building_type" type="radio" defaultValue="residential" />
<div className="flex flex-col">
<span className="text-label-lg font-label-lg text-primary">{t("pages.seller_post_building.txt_residential_building")}</span>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_building.txt_13")}</span>
</div>
<span className="material-symbols-outlined ml-auto text-primary">apartment</span>
</label>
<label className="relative flex items-center gap-3 p-space-md rounded-lg bg-surface-container-lowest hover:bg-surface-container-low cursor-pointer transition-all">
<input className="w-4 h-4 text-primary accent-primary" name="building_type" type="radio" defaultValue="commercial" />
<div className="flex flex-col">
<span className="text-label-lg font-label-lg text-on-surface">{t("pages.seller_post_building.txt_commercial_building")}</span>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_building.txt_15")}</span>
</div>
<span className="material-symbols-outlined ml-auto text-outline">corporate_fare</span>
</label>
</div>
</div>
{/* Geographic Location Details */}
<div className="md:col-span-8 flex flex-col gap-1.5">
<label className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_building.txt_public_location_details")}</label>
<div className="flex items-center gap-2 bg-surface-container-low px-space-md py-2.5 rounded-lg">
<span className="material-symbols-outlined text-outline text-[20px]">location_on</span>
<input className="w-full bg-transparent focus:outline-none font-body-md text-body-md text-on-surface" required type="text" defaultValue={t("dashboard_extra.extra_85")} />
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant">{t("pages.seller_post_building.txt_17")}</span>
</div>
{/* Admin Only Holding / Plot Number (Strictly Hidden) */}
<div className="md:col-span-4 flex flex-col gap-1.5">
<div className="flex items-center justify-between">
<label className="text-label-md font-label-md text-on-surface flex items-center gap-1">
              {t("pages.seller_post_building.txt_18")}</label>
<span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-error-container text-on-error-container text-label-sm font-label-sm">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.agent_submit.txt_47")}</span>
</div>
<div className="flex items-center gap-2 bg-surface-container-high px-space-md py-2.5 rounded-lg">
<span className="material-symbols-outlined text-error text-[20px]">vpn_key</span>
<input className="w-full bg-transparent focus:outline-none font-numerical-data text-numerical-data text-primary" type="text" defaultValue={t("dashboard_extra.extra_86")} />
</div>
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_building.txt_19")}</span>
</div>
</div>
</div>
{/* Section 2: Land Size & Structure Metrics */}
<div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-container"></div>
<div className="flex items-center justify-between pb-2 border-b border-surface-container">
<div className="flex items-center gap-2">
<span className="w-6 h-6 rounded bg-secondary/10 text-secondary flex items-center justify-center font-label-md text-label-md">{t("pages.agent.txt_25")}</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_building.txt_land_size_amp_structure")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">{t("pages.seller_post_building.txt_21")}</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/* Land Size */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1">
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">{t("pages.seller_post_building.txt_total_land")}</span>
<div className="flex items-baseline gap-2">
<span className="text-headline-lg font-headline-lg text-primary font-numerical-data">{t("pages.seller_post_building.txt_23")}</span>
<span className="text-label-md font-label-md text-on-surface-variant">{t("pages.admin_properties_new.txt_katha")}</span>
</div>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_building.txt_24")}</span>
</div>
{/* Floor Count */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1">
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">{t("pages.seller_post_building.txt_total_floors")}</span>
<div className="flex items-baseline gap-2">
<span className="text-headline-lg font-headline-lg text-primary font-numerical-data">{t("pages.seller_post_building.txt_26")}</span>
<span className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_building.txt_27")}</span>
</div>
<span className="text-body-sm font-body-sm text-on-secondary-container flex items-center gap-1 font-label-sm">
<span className="material-symbols-outlined text-[14px]">check_circle</span> {t("pages.seller_post_building.txt_28")}</span>
</div>
{/* Units Per Floor */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1">
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">{t("pages.seller_post_building.txt_29")}</span>
<div className="flex items-baseline gap-2">
<span className="text-headline-lg font-headline-lg text-primary font-numerical-data">{t("pages.seller_post_building.txt_30")}</span>
<span className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_building.txt_31")}</span>
</div>
<span className="text-body-sm font-body-sm text-outline">{t("dashboard_extra.extra_87")}</span>
</div>
{/* Total Flats */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1">
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">{t("pages.seller_post_building.txt_33")}</span>
<div className="flex items-baseline gap-2">
<span className="text-headline-lg font-headline-lg text-primary font-numerical-data">{t("pages.seller_post_building.txt_34")}</span>
<span className="text-label-md font-label-md text-on-surface-variant">{t("pages.seller_post_building.txt_35")}</span>
</div>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_building.txt_36")}</span>
</div>
</div>
{/* Construction Deviation Auditor Check */}
<div className="bg-surface-container-high/60 p-space-md rounded-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
<div className="flex items-center gap-3">
<div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
<span className="material-symbols-outlined text-[18px]">rule</span>
</div>
<div className="flex flex-col">
<span className="text-label-lg font-label-lg text-primary">{t("pages.seller_post_building.txt_cda_compliance_verification")}</span>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_building.txt_38")}</span>
</div>
</div>
<div className="flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded text-label-sm font-label-sm text-secondary font-bold">
<span className="material-symbols-outlined text-[16px]">verified</span> {t("pages.seller_post_building.txt_0_deviation")}</div>
</div>
</div>
{/* Section 3: Flat Types & Layout Matrix (Interactive Bento Grid) */}
<div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-container"></div>
<div className="flex items-center justify-between pb-2 border-b border-surface-container">
<div className="flex items-center gap-2">
<span className="w-6 h-6 rounded bg-primary-container/20 text-primary-container flex items-center justify-center font-label-md text-label-md">{t("pages.admin.txt_39")}</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_building.txt_repeatable_flat_types_matrix")}</h2>
</div>
<button className="flex items-center gap-1.5 text-primary text-label-sm font-label-sm px-2.5 py-1 bg-surface-container hover:bg-surface-container-high rounded transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">add</span> {t("pages.seller_post_building.txt_41")}</button>
</div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-space-md">
{/* Flat Type A Card */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-3 relative">
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="px-2 py-0.5 rounded bg-primary text-on-primary font-label-md text-label-md">{t("pages.seller_post_building.txt_42")}</span>
<span className="text-label-sm font-label-sm text-on-secondary-container bg-secondary-container/30 px-2 py-0.5 rounded">{t("pages.developer_requirements_new.txt_south_facing")}</span>
</div>
<span className="font-numerical-data text-numerical-data text-primary font-bold">{t("pages.seller_post_building.txt_43")}</span>
</div>
<div className="grid grid-cols-3 gap-2 py-2 border-y border-surface-container">
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline">{t("pages.admin_matching.txt_21")}</span>
<span className="text-headline-sm font-headline-sm text-primary font-numerical-data">{t("pages.seller_post_apartment.txt_28")}<span className="text-label-sm font-label-sm text-on-surface-variant">{t("units.sqft")}</span></span>
</div>
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_building.txt_44")}</span>
<span className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_building.txt_45")}</span>
</div>
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_building.txt_46")}</span>
<span className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_building.txt_47")}</span>
</div>
</div>
<p className="text-body-sm font-body-sm text-on-surface-variant">
            {t("dashboard_extra.extra_88")}</p>
</div>
{/* Flat Type B Card */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-3 relative">
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="px-2 py-0.5 rounded bg-primary-container text-on-primary font-label-md text-label-md">{t("pages.seller_post_building.txt_48")}</span>
<span className="text-label-sm font-label-sm text-primary-container bg-surface-container-high px-2 py-0.5 rounded">{t("pages.developer_requirements_new.txt_-_north-east_facing")}</span>
</div>
<span className="font-numerical-data text-numerical-data text-primary font-bold">{t("pages.seller_post_building.txt_43")}</span>
</div>
<div className="grid grid-cols-3 gap-2 py-2 border-y border-surface-container">
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline">{t("pages.admin_matching.txt_21")}</span>
<span className="text-headline-sm font-headline-sm text-primary font-numerical-data">{t("pages.seller_post_building.txt_49")}<span className="text-label-sm font-label-sm text-on-surface-variant">{t("units.sqft")}</span></span>
</div>
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_building.txt_44")}</span>
<span className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_building.txt_45")}</span>
</div>
<div className="flex flex-col">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_building.txt_46")}</span>
<span className="text-label-md font-label-md text-on-surface">{t("pages.seller_post_building.txt_50")}</span>
</div>
</div>
<p className="text-body-sm font-body-sm text-on-surface-variant">
            {t("pages.seller_post_building.txt_51")}</p>
</div>
</div>
</div>
{/* Section 4: Building Infrastructure & Utilities */}
<div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
<div className="flex items-center justify-between pb-2 border-b border-surface-container">
<div className="flex items-center gap-2">
<span className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center font-label-md text-label-md">{t("pages.buyer.txt_16")}</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_building.txt_-_building_infrastructure")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">{t("pages.seller_post_building.txt_53")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
{/* Road & Facing */}
<div className="flex flex-col gap-2 p-space-md bg-surface-container-low rounded-lg">
<div className="flex items-center gap-2 text-primary font-label-lg text-label-lg">
<span className="material-symbols-outlined text-[20px]">add_road</span> {t("pages.seller_post_building.txt_54")}</div>
<div className="flex flex-col gap-1">
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_building.txt_55")}</span>
<span className="text-body-lg font-body-lg font-bold text-on-surface">{t("pages.seller_post_building.txt_56")}</span>
<span className="text-body-sm font-body-sm text-outline mt-1">{t("pages.seller_post_building.txt_57")}</span>
<span className="text-body-md font-body-md text-on-surface">{t("pages.developer_requirements_new.txt_south_facing")}</span>
</div>
</div>
{/* Elevator Specs */}
<div className="flex flex-col gap-2 p-space-md bg-surface-container-low rounded-lg">
<div className="flex items-center gap-2 text-primary font-label-lg text-label-lg">
<span className="material-symbols-outlined text-[20px]">elevator</span> {t("pages.seller_post_building.txt_58")}</div>
<div className="flex flex-col gap-1">
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_building.txt_59")}</span>
<span className="text-body-lg font-body-lg font-bold text-on-surface">{t("dashboard_extra.extra_89")}</span>
<span className="text-body-sm font-body-sm text-outline mt-1">{t("pages.seller_post_building.txt_60")}</span>
<span className="text-body-md font-body-md text-on-surface">{t("pages.seller_post_building.txt_automatic_rescue_device")}</span>
</div>
</div>
{/* Parking Capacity */}
<div className="flex flex-col gap-2 p-space-md bg-surface-container-low rounded-lg">
<div className="flex items-center gap-2 text-primary font-label-lg text-label-lg">
<span className="material-symbols-outlined text-[20px]">local_parking</span> {t("pages.seller_post_building.txt_62")}</div>
<div className="flex flex-col gap-1">
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_building.txt_63")}</span>
<span className="text-body-lg font-body-lg font-bold text-on-surface">{t("pages.seller_post_building.txt_64")}</span>
<span className="text-body-sm font-body-sm text-outline mt-1">{t("pages.agent_matches.txt_17")}</span>
<span className="text-body-md font-body-md text-on-surface">{t("pages.seller_post_building.txt_65")}</span>
</div>
</div>
{/* Substation & Utilities */}
<div className="md:col-span-2 lg:col-span-3 p-space-md bg-surface-container-low rounded-lg flex flex-col gap-2">
<span className="text-label-md font-label-md text-primary flex items-center gap-1.5">
<span className="material-symbols-outlined text-[18px]">bolt</span> {t("pages.seller_post_building.txt_utilities_breakdown")}</span>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md mt-1">
<div className="flex flex-col bg-surface-container-lowest p-space-sm rounded">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_building.txt_67")}</span>
<span className="text-body-md font-body-md font-bold text-on-surface">{t("dashboard_extra.extra_90")}</span>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("dashboard_extra.extra_91")}</span>
</div>
<div className="flex flex-col bg-surface-container-lowest p-space-sm rounded">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_apartment.txt_56")}</span>
<span className="text-body-md font-body-md font-bold text-on-surface">{t("pages.seller_post_building.txt_68")}</span>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_building.txt_69")}</span>
</div>
<div className="flex flex-col bg-surface-container-lowest p-space-sm rounded">
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_building.txt_70")}</span>
<span className="text-body-md font-body-md font-bold text-on-surface">{t("pages.seller_post_building.txt_71")}</span>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_building.txt_submersible")}</span>
</div>
</div>
</div>
</div>
</div>
{/* Section 5: Rental Income Yield & Financial Metrics */}
<div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary"></div>
<div className="flex items-center justify-between pb-2 border-b border-surface-container">
<div className="flex items-center gap-2">
<span className="w-6 h-6 rounded bg-secondary/10 text-secondary flex items-center justify-center font-label-md text-label-md">{t("pages.admin.txt_37")}</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_building.txt_current_rent_amp_potential_ren")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">{t("pages.seller_post_building.txt_74")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
{/* Current Rent Collection */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between">
<div className="flex flex-col gap-1">
<span className="text-label-sm font-label-sm text-outline uppercase">{t("pages.seller_post_building.txt_75")}</span>
<div className="text-headline-lg font-headline-lg text-primary font-numerical-data">{t("pages.seller_post_building.txt_76")}</div>
<span className="text-label-sm font-label-sm text-on-surface-variant">{t("pages.seller_post_building.txt_running_monthly_cashflow")}</span>
</div>
<div className="mt-4 pt-2 border-t border-surface-container flex items-center justify-between text-body-sm font-body-sm text-outline">
<span>{t("pages.seller_post_building.txt_78")}</span>
<span className="font-numerical-data font-bold text-on-surface">{t("pages.seller_post_building.txt_79")}</span>
</div>
</div>
{/* Potential Total Rental Yield */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between">
<div className="flex flex-col gap-1">
<span className="text-label-sm font-label-sm text-outline uppercase">{t("pages.seller_post_building.txt_full_yield")}</span>
<div className="text-headline-lg font-headline-lg text-secondary font-numerical-data">{t("pages.seller_post_building.txt_81")}</div>
<span className="text-label-sm font-label-sm text-on-surface-variant">{t("pages.seller_post_building.txt_82")}</span>
</div>
<div className="mt-4 pt-2 border-t border-surface-container flex items-center justify-between text-body-sm font-body-sm text-outline">
<span>{t("pages.seller_post_building.txt_83")}</span>
<span className="font-numerical-data font-bold text-secondary">{t("pages.seller_post_building.txt_84")}</span>
</div>
</div>
{/* Occupancy Ratio with Inline Data Visual */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col justify-between">
<div className="flex flex-col gap-1">
<div className="flex items-center justify-between">
<span className="text-label-sm font-label-sm text-outline uppercase">{t("pages.seller_post_building.txt_85")}</span>
<span className="px-2 py-0.5 rounded-full bg-secondary/15 text-secondary text-label-sm font-label-sm font-bold">{t("pages.seller_post_building.txt_86")}</span>
</div>
<div className="text-headline-lg font-headline-lg text-primary font-numerical-data">{t("pages.seller_post_building.txt_87")}</div>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_building.txt_88")}</span>
</div>
{/* Compact SVG Meter */}
<div className="mt-3 flex flex-col gap-1.5">
<div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
<div className="bg-secondary h-full rounded-full" style={{"width":"92.8%"}}></div>
</div>
<div className="flex justify-between text-label-sm font-label-sm text-outline">
<span>{t("pages.seller_post_building.txt_89")}</span>
<span>{t("pages.seller_post_building.txt_90")}</span>
</div>
</div>
</div>
</div>
</div>
{/* Section 6: Legal & Regulatory Status */}
<div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
<div className="flex items-center justify-between pb-2 border-b border-surface-container">
<div className="flex items-center gap-2">
<span className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center font-label-md text-label-md">{t("pages.admin.txt_35")}</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_building.txt_legal_amp_regulatory_status")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">{t("pages.seller_post_building.txt_92")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
{/* CDA Approval Memo */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-2">
<div className="flex items-center gap-2 text-primary font-label-lg text-label-lg">
<span className="material-symbols-outlined text-[20px]">assignment_turned_in</span> {t("pages.seller_post_building.txt_93")}</div>
<div className="bg-surface-container-lowest p-2 rounded font-numerical-data text-numerical-data text-primary font-bold">
            CDA/BP/NAS-4920/2021
          </div>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_building.txt_94")}</span>
</div>
{/* Fire Safety Clearance */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-2">
<div className="flex items-center gap-2 text-primary font-label-lg text-label-lg">
<span className="material-symbols-outlined text-[20px]">local_fire_department</span> {t("pages.seller_post_building.txt_95")}</div>
<div className="bg-surface-container-lowest p-2 rounded flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface">{t("pages.seller_post_building.txt_-")}</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-label-sm">{t("pages.seller_post_building.txt_96")}</span>
</div>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_building.txt_97")}</span>
</div>
{/* Ownership Deed / Mutation */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-2">
<div className="flex items-center gap-2 text-primary font-label-lg text-label-lg">
<span className="material-symbols-outlined text-[20px]">gavel</span> {t("pages.seller_post_building.txt_98")}</div>
<div className="bg-surface-container-lowest p-2 rounded flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface">{t("pages.seller_post_building.txt_99")}</span>
<span className="text-secondary font-label-sm text-label-sm font-bold">{t("pages.seller_post_building.txt_100")}</span>
</div>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_building.txt_101")}</span>
</div>
</div>
</div>
{/* Section 7: Pricing Block */}
<div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-container"></div>
<div className="flex items-center justify-between pb-2 border-b border-surface-container">
<div className="flex items-center gap-2">
<span className="w-6 h-6 rounded bg-secondary/10 text-secondary flex items-center justify-center font-label-md text-label-md">{t("pages.admin_approvals.txt_41")}</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_building.txt_pricing_block")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">{t("pages.seller_post_building.txt_103")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
{/* Asking Price (Public) */}
<div className="flex flex-col gap-2 p-space-md bg-surface-container-low rounded-lg">
<div className="flex items-center justify-between">
<label className="text-label-lg font-label-lg text-primary">{t("pages.seller_post_building.txt_asking_price")}</label>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">{t("pages.seller_post_building.txt_105")}</span>
</div>
<div className="flex items-center bg-surface-container-lowest rounded-lg p-2">
<span className="font-numerical-data text-headline-sm text-outline mr-2">{t("pages.admin_deals.txt_6")}</span>
<input className="w-full bg-transparent font-numerical-data text-headline-md text-primary font-bold focus:outline-none" type="text" defaultValue={t("dashboard_extra.extra_92")} />
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
<span>{t("pages.seller_post_building.txt_106")}</span>
<span className="font-numerical-data">{t("pages.seller_post_building.txt_107")}</span>
</div>
</div>
{/* Bottom Price (Admin Only Locked) */}
<div className="flex flex-col gap-2 p-space-md bg-surface-container-high rounded-lg relative">
<div className="flex items-center justify-between">
<label className="text-label-lg font-label-lg text-primary flex items-center gap-1.5">
<span>{t("pages.seller_post_building.txt_bottom_negotiable_limit")}</span>
</label>
<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-error-container text-on-error-container text-label-sm font-label-sm font-bold">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.seller_post_building.txt_109")}</span>
</div>
<div className="flex items-center bg-surface-container-lowest rounded-lg p-2">
<span className="font-numerical-data text-headline-sm text-error mr-2">{t("pages.admin_deals.txt_6")}</span>
<input className="w-full bg-transparent font-numerical-data text-headline-md text-error font-bold focus:outline-none" type="text" defaultValue={t("dashboard_extra.extra_93")} />
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
<span>{t("pages.seller_post_building.txt_110")}</span>
<span className="text-error font-label-sm font-label-sm">{t("pages.seller_post_building.txt_111")}</span>
</div>
</div>
</div>
</div>
{/* Section 8: Photos & Sensitive Documents Uploads */}
<div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary"></div>
<div className="flex items-center justify-between pb-2 border-b border-surface-container">
<div className="flex items-center gap-2">
<span className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center font-label-md text-label-md">{t("pages.developer_progress.txt_13")}</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_building.txt_photos_amp_private_documents")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">{t("pages.seller_post_building.txt_113")}</span>
</div>
{/* Prominent Re-notice for Fiduciary Privacy */}
<div className="p-space-md rounded-lg bg-surface-container-low flex items-start gap-3">
<span className="material-symbols-outlined text-secondary text-[24px] mt-0.5">policy</span>
<div className="flex flex-col">
<span className="text-label-md font-label-md text-primary">{t("pages.seller_post_building.txt_admin_clearance_protocol")}</span>
<p className="text-body-sm font-body-sm text-on-surface">
            {t("pages.seller_post_building.txt_photos_are_visible_only_to_adm")}</p>
</div>
</div>
{/* Photos Upload Grid */}
<div className="flex flex-col gap-2">
<span className="text-label-md font-label-md text-primary">{t("pages.seller_post_building.txt_internal_verification_media")}</span>
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md">
{/* Building Elevation Slot */}
<div className="flex flex-col gap-2 bg-surface-container-low p-2 rounded-lg group">
<div className="relative aspect-video rounded overflow-hidden bg-surface-container-high flex flex-col items-center justify-center text-outline">

<span className="absolute top-1 right-1 px-1.5 py-0.5 bg-primary text-on-primary text-label-sm font-label-sm rounded opacity-90">{t("pages.seller_post_apartment.txt_127")}</span>
</div>
<div className="flex items-center justify-between px-1">
<span className="text-label-sm font-label-sm text-on-surface truncate">{t("pages.seller_post_building.txt_elevation")}</span>
<button className="text-outline hover:text-error" type="button"><span className="material-symbols-outlined text-[16px]">close</span></button>
</div>
</div>
{/* Parking Slot */}
<div className="flex flex-col gap-2 bg-surface-container-low p-2 rounded-lg group">
<div className="relative aspect-video rounded overflow-hidden bg-surface-container-high flex flex-col items-center justify-center text-outline">

<span className="absolute top-1 right-1 px-1.5 py-0.5 bg-primary text-on-primary text-label-sm font-label-sm rounded opacity-90">{t("pages.seller_post_apartment.txt_127")}</span>
</div>
<div className="flex items-center justify-between px-1">
<span className="text-label-sm font-label-sm text-on-surface truncate">{t("pages.seller_post_building.txt_117")}</span>
<button className="text-outline hover:text-error" type="button"><span className="material-symbols-outlined text-[16px]">close</span></button>
</div>
</div>
{/* Rooftop Slot */}
<div className="flex flex-col gap-2 bg-surface-container-low p-2 rounded-lg group">
<div className="relative aspect-video rounded overflow-hidden bg-surface-container-high flex flex-col items-center justify-center text-outline">

<span className="absolute top-1 right-1 px-1.5 py-0.5 bg-primary text-on-primary text-label-sm font-label-sm rounded opacity-90">{t("pages.seller_post_apartment.txt_127")}</span>
</div>
<div className="flex items-center justify-between px-1">
<span className="text-label-sm font-label-sm text-on-surface truncate">{t("pages.seller_post_building.txt_118")}</span>
<button className="text-outline hover:text-error" type="button"><span className="material-symbols-outlined text-[16px]">close</span></button>
</div>
</div>
{/* Upload More Card -> Centralized Media Library */}
<div className="col-span-2 sm:col-span-4 mt-2">
  <MediaField
    name="media_ids"
    labelBn="ভবনের ছবি ও দলিল নির্বাচন বা আপলোড করুন"
    labelEn="Select or Upload Building Photos & Documents"
    multiple={true}
  />
</div>
</div>
</div>
{/* Legal Documents Uploader */}
<div className="flex flex-col gap-2 pt-space-xs">
<span className="text-label-md font-label-md text-primary">{t("pages.seller_post_building.txt_private_regulatory_files")}</span>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
{/* Document 1: Approved Plan */}
<div className="flex items-center gap-3 p-space-md rounded-lg bg-surface-container-low">
<span className="material-symbols-outlined text-primary text-[28px]">description</span>
<div className="flex flex-col min-w-0">
<span className="text-label-sm font-label-sm text-on-surface font-bold truncate">{t("pages.seller_post_building.txt_cda_plan")}</span>
<span className="text-label-sm font-label-sm text-outline">{t("dashboard_extra.extra_94")}</span>
</div>
<span className="material-symbols-outlined ml-auto text-secondary text-[20px]">check_circle</span>
</div>
{/* Document 2: Occupancy Certificate */}
<div className="flex items-center gap-3 p-space-md rounded-lg bg-surface-container-low">
<span className="material-symbols-outlined text-primary text-[28px]">verified</span>
<div className="flex flex-col min-w-0">
<span className="text-label-sm font-label-sm text-on-surface font-bold truncate">{t("pages.seller_post_building.txt_124")}</span>
<span className="text-label-sm font-label-sm text-outline">{t("dashboard_extra.extra_95")}</span>
</div>
<span className="material-symbols-outlined ml-auto text-secondary text-[20px]">check_circle</span>
</div>
{/* Document 3: Khatiyan & Porcha */}
<div className="flex items-center gap-3 p-space-md rounded-lg bg-surface-container-low">
<span className="material-symbols-outlined text-primary text-[28px]">folder</span>
<div className="flex flex-col min-w-0">
<span className="text-label-sm font-label-sm text-on-surface font-bold truncate">{t("pages.seller_post_building.txt_125")}</span>
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_building.txt_pdf_mb_-")}</span>
</div>
<span className="material-symbols-outlined ml-auto text-secondary text-[20px]">check_circle</span>
</div>
</div>
</div>
</div>
{/* Section 9: Consent & Form Submission Bar */}
<div className="bg-surface-container-lowest p-space-lg rounded-lg shadow-sm flex flex-col gap-space-md">
<label className="flex items-start gap-3 cursor-pointer">
<input defaultChecked={true} className="w-5 h-5 mt-0.5 rounded text-primary accent-primary" required type="checkbox" />
<span className="text-body-sm font-body-sm text-on-surface">
          {t("pages.seller_post_building.txt_126")}</span>
</label>
<div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-space-md border-t border-surface-container">
<div className="flex items-center gap-2 text-outline text-body-sm font-body-sm">
<span className="material-symbols-outlined text-[18px]">info</span>
<span>{t("pages.seller_post_building.txt_127")}</span>
</div>
<div className="flex items-center gap-3 w-full sm:w-auto">
<button className="w-full sm:w-auto px-space-lg py-2.5 rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors font-label-lg text-label-lg" type="button">
            {t("pages.seller_post_building.txt_reset")}</button>
<button className="w-full sm:w-auto px-space-xl py-2.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-all shadow-md font-label-lg text-label-lg flex items-center justify-center gap-2" type="submit">
<span className="material-symbols-outlined text-[20px]">send</span>
<span>{t("pages.seller_post_building.txt_129")}</span>
</button>
</div>
</div>
</div>
</form>
</div>

      </div>
    </DashboardShell>
  );
}
