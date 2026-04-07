import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { postPropertyAction } from "@/lib/actions/property";
import { MediaField } from "@/components/common/media-field";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="agent" title="Agent Submit Property">
      <div className="w-full  bg-background px-gutter min-h-screen">
        <div className="flex flex-col w-full">
{/* Page Header & Top Context Strip */}
<div className="mb-space-lg flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div>
<div className="flex items-center gap-space-xs text-secondary mb-1">
<span className="material-symbols-outlined text-[18px]">verified_user</span>
<span className="font-label-sm uppercase tracking-wider">{t("pages.agent_submit.txt_1")}</span>
</div>
<h1 className="font-headline-lg text-primary tracking-tight text-on-surface">{t("pages.agent_submit.txt_submit_property_agent_portal")}</h1>
<p className="font-body-md text-on-surface-variant mt-1">{t("pages.agent_submit.txt_3")}</p>
</div>
{/* Agent Verification Micro Card */}
<div className="bg-surface-container-lowest p-space-sm px-space-md rounded-xl shadow-sm flex items-center gap-space-md self-start md:self-auto">
<div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary flex items-center justify-center font-headline-sm">
<span className="material-symbols-outlined text-[20px] text-secondary-fixed">badge</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-on-surface-variant">{t("pages.agent_submit.txt_4")}</span>
<span className="font-label-md text-primary font-bold">{t("pages.agent_submit.txt_epic_properties")}</span>
<span className="font-body-sm text-[11px] text-on-surface-variant">{t("pages.agent_submit.txt_ctg-agt-8821")}</span>
</div>
</div>
</div>
{/* 6-Step Stepper Progress Bar */}
<div className="w-full bg-surface-container-lowest rounded-xl p-space-md mb-space-lg shadow-sm">
<div className="grid grid-cols-2 md:grid-cols-6 gap-space-sm">
{/* Step 1 (Active) */}
<div className="flex flex-col gap-1.5 p-space-sm rounded-lg bg-surface-container-high transition-all">
<div className="flex items-center justify-between">
<span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container font-numerical-data text-label-sm flex items-center justify-center font-bold">{t("pages.about.txt_20")}</span>
<span className="font-label-sm text-secondary uppercase font-semibold">{t("pages.agent_submit.txt_7")}</span>
</div>
<span className="font-label-sm text-primary font-bold">{t("pages.agent_submit.txt_8")}</span>
<span className="font-body-sm text-on-surface-variant text-[11px]">Company &amp; Category</span>
</div>
{/* Step 2 */}
<div className="flex flex-col gap-1.5 p-space-sm rounded-lg bg-surface-container-low transition-all">
<div className="flex items-center justify-between">
<span className="w-6 h-6 rounded-full bg-surface-variant text-on-surface-variant font-numerical-data text-label-sm flex items-center justify-center font-bold">{t("pages.about.txt_23")}</span>
<span className="material-symbols-outlined text-[16px] text-outline">location_on</span>
</div>
<span className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_9")}</span>
<span className="font-body-sm text-on-surface-variant text-[11px]">Location &amp; Plots</span>
</div>
{/* Step 3 */}
<div className="flex flex-col gap-1.5 p-space-sm rounded-lg bg-surface-container-low transition-all">
<div className="flex items-center justify-between">
<span className="w-6 h-6 rounded-full bg-surface-variant text-on-surface-variant font-numerical-data text-label-sm flex items-center justify-center font-bold">{t("pages.agent_submit.txt_10")}</span>
<span className="material-symbols-outlined text-[16px] text-outline">straighten</span>
</div>
<span className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_11")}</span>
<span className="font-body-sm text-on-surface-variant text-[11px]">Details &amp; Specs</span>
</div>
{/* Step 4 */}
<div className="flex flex-col gap-1.5 p-space-sm rounded-lg bg-surface-container-low transition-all">
<div className="flex items-center justify-between">
<span className="w-6 h-6 rounded-full bg-surface-variant text-on-surface-variant font-numerical-data text-label-sm flex items-center justify-center font-bold">{t("pages.agent_submit.txt_12")}</span>
<span className="material-symbols-outlined text-[16px] text-outline">payments</span>
</div>
<span className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_13")}</span>
<span className="font-body-sm text-on-surface-variant text-[11px]">Price &amp; Valuation</span>
</div>
{/* Step 5 */}
<div className="flex flex-col gap-1.5 p-space-sm rounded-lg bg-surface-container-low transition-all">
<div className="flex items-center justify-between">
<span className="w-6 h-6 rounded-full bg-surface-variant text-on-surface-variant font-numerical-data text-label-sm flex items-center justify-center font-bold">{t("pages.agent_submit.txt_14")}</span>
<span className="material-symbols-outlined text-[16px] text-outline">folder_shared</span>
</div>
<span className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_15")}</span>
<span className="font-body-sm text-on-surface-variant text-[11px]">Private Vault &amp; Deeds</span>
</div>
{/* Step 6 */}
<div className="flex flex-col gap-1.5 p-space-sm rounded-lg bg-surface-container-low transition-all">
<div className="flex items-center justify-between">
<span className="w-6 h-6 rounded-full bg-surface-variant text-on-surface-variant font-numerical-data text-label-sm flex items-center justify-center font-bold">{t("pages.agent_submit.txt_16")}</span>
<span className="material-symbols-outlined text-[16px] text-outline">fact_check</span>
</div>
<span className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_17")}</span>
<span className="font-body-sm text-on-surface-variant text-[11px]">Consent &amp; Review</span>
</div>
</div>
</div>
{/* Mandatory Institutional Verbatim Notice (SRS Requirement) */}
<div className="bg-primary text-on-primary p-space-md rounded-xl mb-space-lg shadow-sm flex flex-col md:flex-row items-start md:items-center gap-space-md justify-between">
<div className="flex items-start gap-space-md">
<div className="w-10 h-10 rounded-lg bg-secondary-container text-on-secondary-container flex items-center justify-center flex-shrink-0 mt-0.5">
<span className="material-symbols-outlined text-[24px]">visibility_off</span>
</div>
<div className="flex flex-col">
<div className="flex items-center gap-space-xs">
<span className="font-label-lg text-secondary-fixed font-bold tracking-wide">{t("pages.agent_submit.txt_strict_privacy_protocol")}</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container-lowest/15 text-primary-fixed font-label-sm uppercase">Admin-Only Locked</span>
</div>
<p className="font-body-md text-surface-container-high mt-1 text-sm leading-relaxed">
          {t("dashboard_extra.extra_141")}</p>
</div>
</div>
<div className="flex items-center gap-2 bg-primary-container px-space-md py-space-xs rounded-lg flex-shrink-0">
<span className="material-symbols-outlined text-secondary-container text-[18px]">lock</span>
<span className="font-label-sm text-on-primary tracking-wide">{t("dashboard_extra.extra_142")}</span>
</div>
</div>
{/* Main Multi-section Form Grid */}
<form action={postPropertyAction} className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg mb-space-xl">
<input type="hidden" name="category" value="commercial-plot" />
<input type="hidden" name="division" value="Chattogram" />
<input type="hidden" name="district" value="Chattogram" />
<input type="hidden" name="upazila" value="Double Mooring" />
<input type="hidden" name="area" value="Agrabad Commercial Area" />
<input type="hidden" name="size_value" value="12.5" />
<input type="hidden" name="size_unit" value="katha" />
<input type="hidden" name="asking_price" value="32500000" />
<input type="hidden" name="owner_name" value={t("pages.agent_submit.value_21")} />
<input type="hidden" name="owner_mobile" value="+8801711223344" />
<input type="hidden" name="agent_declaration" value="true" />
{/* Left Column (Primary Structured Form Sections) */}
<div className="lg:col-span-8 flex flex-col gap-space-lg">
{/* Section 1: সোর্স কোম্পানি ও এজেন্ট পরিচয় */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between pb-space-sm mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg px-space-lg pt-space-md rounded-t-xl">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-6 bg-primary rounded-full"></span>
<h2 className="font-headline-sm text-primary font-bold">{t("pages.agent_submit.txt_source_credentials")}</h2>
</div>
<span className="px-space-sm py-0.5 rounded-full bg-surface-container-highest text-primary font-label-sm">{t("pages.agent_submit.txt_23")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
{/* Source Company */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.agent_submit.txt_developer_partner_company")}<span className="text-error">*</span></span>
<span className="text-secondary font-label-sm text-[11px]">{t("pages.agent_submit.txt_25")}</span>
</label>
<div className="relative">
<select className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg text-primary font-label-md focus:outline-none focus:bg-surface-container-lowest cursor-pointer">
<option value="epic">{t("pages.agent_submit.txt_epic_properties_ltd")}</option>
<option value="bti">BTI (Building Technology &amp; Ideas)</option>
<option value="cpdl">CPDL (Chittagong Properties &amp; Dev Ltd)</option>
<option value="sanmar">Sanmar Properties Ltd.</option>
<option value="other">{t("pages.agent_submit.txt_other_authorized_developer")}</option>
</select>
</div>
<div className="flex items-center gap-1.5 text-on-surface-variant font-body-sm text-[12px] mt-0.5">
<span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
<span>{t("pages.agent_submit.txt_28")}<strong className="text-primary font-numerical-data">EPIC-CTG-CORP-440</strong> {t("dashboard_extra.extra_143")}</span>
</div>
</div>
{/* Listing Source */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_listing_representation_source")}<span className="text-error">*</span></label>
<select className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg text-primary font-label-md focus:outline-none focus:bg-surface-container-lowest">
<option>{t("pages.agent_submit.txt_corporate_authorized_agent")}</option>
<option>{t("pages.agent_submit.txt_exclusive_sole_agency")}</option>
<option>{t("pages.agent_submit.txt_joint_mandate")}</option>
</select>
<span className="font-body-sm text-on-surface-variant text-[11px]">{t("pages.agent_submit.txt_33")}</span>
</div>
{/* Agent Full Name (Read-only) */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface-variant font-semibold">{t("pages.agent_submit.txt_agent_full_name_-_verified")}</label>
<div className="flex items-center h-10 px-space-sm bg-surface-container rounded-lg text-primary font-label-md justify-between">
<span>{t("pages.agent_submit.txt_shamim_hossain")}</span>
<span className="material-symbols-outlined text-[18px] text-secondary">lock</span>
</div>
</div>
{/* Agent Mobile (Read-only) */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface-variant font-semibold">{t("pages.agent_submit.txt_agent_primary_mobile")}</label>
<div className="flex items-center h-10 px-space-sm bg-surface-container rounded-lg text-primary font-numerical-data justify-between">
<span>{t("dashboard_extra.extra_144")}</span>
<span className="px-1.5 py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-[10px]">OTP Verified</span>
</div>
</div>
</div>
</div>
{/* Section 2: ক্যাটাগরি ও উদ্দেশ্য নির্বাচন */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between pb-space-sm mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg px-space-lg pt-space-md rounded-t-xl">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-6 bg-secondary-container rounded-full"></span>
<h2 className="font-headline-sm text-primary font-bold">{t("pages.agent_submit.txt_category_amp_purpose")}</h2>
</div>
<span className="font-label-sm text-on-surface-variant">{t("pages.agent_submit.txt_38")}</span>
</div>
{/* Listing Purpose */}
<div className="mb-space-lg">
<span className="block font-label-sm text-on-surface font-semibold mb-space-xs">{t("pages.agent_submit.txt_listing_purpose")}<span className="text-error">*</span></span>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
<label className="p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container flex items-start gap-space-sm cursor-pointer transition-all">
<input defaultChecked={true} className="mt-1 accent-primary" name="listing_purpose" type="radio" />
<div className="flex flex-col">
<span className="font-label-md text-primary font-bold">{t("pages.agent_submit.txt_outright_sale")}</span>
<span className="font-body-sm text-on-surface-variant text-[12px] mt-0.5">{t("dashboard_extra.extra_145")}</span>
</div>
</label>
<label className="p-space-md rounded-lg bg-surface-container-lowest hover:bg-surface-container-low flex items-start gap-space-sm cursor-pointer transition-all">
<input className="mt-1 accent-primary" name="listing_purpose" type="radio" />
<div className="flex flex-col">
<span className="font-label-md text-primary font-bold">{t("pages.agent_submit.txt_jv_development")}</span>
<span className="font-body-sm text-on-surface-variant text-[12px] mt-0.5">{t("pages.agent_submit.txt_42")}</span>
</div>
</label>
</div>
</div>
{/* Property Category Cards */}
<div>
<span className="block font-label-sm text-on-surface font-semibold mb-space-xs">{t("pages.agent_submit.txt_property_category")}<span className="text-error">*</span></span>
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-space-xs">
{/* Category 1 (Selected) */}
<button className="flex flex-col items-center justify-center p-space-md rounded-lg bg-primary-container text-on-primary transition-all text-center" type="button">
<span className="material-symbols-outlined text-[26px] text-secondary-container mb-1">domain</span>
<span className="font-label-sm font-bold">{t("home.search.comPlot")}</span>
<span className="font-body-sm text-[10px] text-secondary-fixed">Commercial Plot</span>
</button>
{/* Category 2 */}
<button className="flex flex-col items-center justify-center p-space-md rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-all text-center" type="button">
<span className="material-symbols-outlined text-[26px] text-outline mb-1">villa</span>
<span className="font-label-sm font-semibold">{t("home.search.resPlot")}</span>
<span className="font-body-sm text-[10px] text-on-surface-variant">Residential Land</span>
</button>
{/* Category 3 */}
<button className="flex flex-col items-center justify-center p-space-md rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-all text-center" type="button">
<span className="material-symbols-outlined text-[26px] text-outline mb-1">apartment</span>
<span className="font-label-sm font-semibold">{t("pages.agent_submit.txt_44")}</span>
<span className="font-body-sm text-[10px] text-on-surface-variant">Flat / Apartment</span>
</button>
{/* Category 4 */}
<button className="flex flex-col items-center justify-center p-space-md rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-all text-center" type="button">
<span className="material-symbols-outlined text-[26px] text-outline mb-1">corporate_fare</span>
<span className="font-label-sm font-semibold">{t("home.quickMetrics.comBuildings")}</span>
<span className="font-body-sm text-[10px] text-on-surface-variant">Commercial Bldg</span>
</button>
{/* Category 5 */}
<button className="flex flex-col items-center justify-center p-space-md rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container transition-all text-center" type="button">
<span className="material-symbols-outlined text-[26px] text-outline mb-1">handshake</span>
<span className="font-label-sm font-semibold">{t("pages.agent_submit.txt_45")}</span>
<span className="font-body-sm text-[10px] text-on-surface-variant">JV Raw Land</span>
</button>
</div>
</div>
</div>
{/* Section 3: জমির মালিকের গোপনীয় তথ্য (STRICT ADMIN LOCK) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between pb-space-sm mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg px-space-lg pt-space-md rounded-t-xl">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-6 bg-error rounded-full"></span>
<div className="flex items-center gap-2">
<h2 className="font-headline-sm text-primary font-bold">{t("pages.agent_submit.txt_owner_private_vault")}</h2>
<span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">lock</span>
                {t("pages.agent_submit.txt_47")}</span>
</div>
</div>
<span className="font-label-sm text-error font-semibold">{t("pages.agent_submit.txt_48")}</span>
</div>
{/* Golden Lock Confidentiality Banner */}
<div className="p-space-md rounded-lg bg-secondary-fixed/40 mb-space-md flex items-start gap-space-md">
<span className="material-symbols-outlined text-secondary text-[22px] flex-shrink-0 mt-0.5">encrypted</span>
<div className="flex flex-col">
<span className="font-label-md text-on-secondary-fixed font-bold">{t("pages.agent_submit.txt_fiduciary_data_shield")}</span>
<p className="font-body-sm text-on-secondary-container mt-0.5 text-xs leading-relaxed">
              {t("dashboard_extra.extra_146")}</p>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
{/* Owner Full Name */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.agent_submit.txt_owner_full_name")}<span className="text-error">*</span></span>
<span className="font-label-sm text-error text-[10px] flex items-center gap-0.5">
<span className="material-symbols-outlined text-[12px]">lock</span> Admin Only
              </span>
</label>
<div className="relative flex items-center">
<input className="w-full h-10 px-space-sm pr-9 bg-surface-container-low rounded-lg text-primary font-label-md focus:outline-none focus:bg-surface-container-lowest" type="text" defaultValue={t("pages.agent_submit.value_21")} />
<span className="material-symbols-outlined absolute right-space-sm text-outline text-[18px]">verified_user</span>
</div>
</div>
{/* Owner Mobile Number */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.agent_submit.txt_52")}<span className="text-error">*</span></span>
<span className="font-label-sm text-error text-[10px] flex items-center gap-0.5">
<span className="material-symbols-outlined text-[12px]">lock</span> Admin Only
              </span>
</label>
<div className="relative flex items-center">
<input className="w-full h-10 px-space-sm pr-9 bg-surface-container-low rounded-lg text-primary font-numerical-data focus:outline-none focus:bg-surface-container-lowest" type="text" defaultValue={t("dashboard_extra.extra_147")} />
<span className="material-symbols-outlined absolute right-space-sm text-secondary text-[18px]">phone_in_talk</span>
</div>
</div>
{/* Alternative Contact */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.agent_submit.txt_alternative_contact")}</span>
<span className="font-label-sm text-error text-[10px] flex items-center gap-0.5">
<span className="material-symbols-outlined text-[12px]">lock</span> Admin Only
              </span>
</label>
<input className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg text-primary font-label-md focus:outline-none focus:bg-surface-container-lowest" type="text" defaultValue={t("dashboard_extra.extra_148")} />
</div>
{/* Relation with Owner */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_relation_status")}<span className="text-error">*</span></label>
<input className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg text-primary font-label-md focus:outline-none focus:bg-surface-container-lowest" type="text" defaultValue={t("dashboard_extra.extra_149")} />
</div>
</div>
</div>
{/* Section 4: অবস্থান ও বিস্তারিত স্পেকস */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between pb-space-sm mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg px-space-lg pt-space-md rounded-t-xl">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-6 bg-primary-container rounded-full"></span>
<h2 className="font-headline-sm text-primary font-bold">{t("pages.agent_submit.txt_location_amp_property_specs")}</h2>
</div>
<span className="font-label-sm text-on-surface-variant">{t("pages.agent_submit.txt_56")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mb-space-md">
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_57")}</label>
<div className="h-10 px-space-sm bg-surface-container rounded-lg flex items-center text-primary font-label-md">{t("pages.agent_submit.txt_chattogram")}</div>
</div>
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_59")}</label>
<input className="h-10 px-space-sm bg-surface-container-low rounded-lg text-primary font-label-md focus:outline-none" type="text" defaultValue={t("dashboard_extra.extra_150")} />
</div>
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_60")}</label>
<input className="h-10 px-space-sm bg-surface-container-low rounded-lg text-primary font-label-md focus:outline-none" type="text" defaultValue={t("pages.agent_submit.txt_ca")} />
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md mb-space-md">
{/* Public Road/Sector (Visible) */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.agent_submit.txt_61")}<span className="text-error">*</span></span>
<span className="font-label-sm text-secondary text-[11px]">{t("pages.agent_submit.txt_62")}</span>
</label>
<input className="h-10 px-space-sm bg-surface-container-low rounded-lg text-primary font-label-md focus:outline-none" type="text" defaultValue={t("dashboard_extra.extra_151")} />
<span className="font-body-sm text-on-surface-variant text-[11px]">{t("pages.agent_submit.txt_63")}</span>
</div>
{/* Secret Exact Holding/Dag (Locked) */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.agent_submit.txt_64")}<span className="text-error">*</span></span>
<span className="font-label-sm text-error text-[10px] flex items-center gap-0.5">
<span className="material-symbols-outlined text-[12px]">lock</span> Admin Only
              </span>
</label>
<div className="relative flex items-center">
<input className="w-full h-10 px-space-sm pr-9 bg-surface-container-low rounded-lg text-primary font-label-md focus:outline-none" type="text" defaultValue={t("dashboard_extra.extra_152")} />
<span className="material-symbols-outlined absolute right-space-sm text-outline text-[18px]">lock</span>
</div>
<span className="font-body-sm text-on-surface-variant text-[11px]">{t("pages.agent_submit.txt_65")}</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
{/* Land Area */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_land_area")}<span className="text-error">*</span></label>
<div className="flex">
<input className="w-full h-10 px-space-sm bg-surface-container-low rounded-l-lg text-primary font-numerical-data text-headline-sm focus:outline-none" type="text" defaultValue={t("dashboard_extra.extra_153")} />
<div className="h-10 px-space-md bg-surface-container text-primary font-label-md flex items-center rounded-r-lg font-semibold">{t("pages.agent_submit.txt_67")}</div>
</div>
</div>
{/* Front Road Width */}
<div className="flex flex-col gap-1.5">
<label className="font-label-sm text-on-surface font-semibold">{t("pages.agent_submit.txt_front_road_width")}<span className="text-error">*</span></label>
<div className="flex">
<input className="w-full h-10 px-space-sm bg-surface-container-low rounded-l-lg text-primary font-numerical-data text-headline-sm focus:outline-none" type="text" defaultValue={t("dashboard_extra.extra_154")} />
<div className="h-10 px-space-md bg-surface-container text-primary font-label-md flex items-center rounded-r-lg font-semibold">{t("pages.agent_submit.txt_69")}</div>
</div>
</div>
</div>
</div>
{/* Section 5: মূল্য ও বাণিজ্যিক শর্ত (Pricing Structure) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between pb-space-sm mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg px-space-lg pt-space-md rounded-t-xl">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-6 bg-secondary rounded-full"></span>
<h2 className="font-headline-sm text-primary font-bold">{t("pages.agent_submit.txt_pricing_structure")}</h2>
</div>
<span className="font-label-sm text-secondary font-semibold">{t("pages.agent_submit.txt_bdt")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md mb-space-md">
{/* Asking Total Price */}
<div className="flex flex-col gap-1.5 p-space-md rounded-lg bg-surface-container-low">
<label className="font-label-sm text-primary font-bold flex items-center justify-between">
<span>{t("pages.agent_submit.txt_asking_total_price")}<span className="text-error">*</span></span>
<span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm text-[10px]">{t("pages.agent_submit.txt_73")}</span>
</label>
<div className="flex items-baseline gap-2 mt-1">
<span className="font-headline-lg text-primary font-numerical-data">{t("pages.agent_submit.txt_74")}</span>
<span className="font-body-sm text-on-surface-variant font-numerical-data">{t("pages.agent_submit.txt_75")}</span>
</div>
<div className="flex items-center gap-2 mt-2">
<span className="font-body-sm text-[11px] text-on-surface-variant">{t("dashboard_extra.extra_155")}</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container-highest text-primary font-label-sm font-semibold">{t("pages.agent_submit.txt_negotiable")}</span>
</div>
</div>
{/* Bottom Negotiable Limit (LOCKED) */}
<div className="flex flex-col gap-1.5 p-space-md rounded-lg bg-primary text-on-primary">
<label className="font-label-sm text-secondary-fixed font-bold flex items-center justify-between">
<span>{t("pages.agent_submit.txt_bottom_negotiable_limit")}<span className="text-error">*</span></span>
<span className="px-2 py-0.5 rounded bg-error text-on-error font-label-sm text-[10px] flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]">lock</span> Admin Only
              </span>
</label>
<div className="flex items-baseline gap-2 mt-1">
<span className="font-headline-lg text-on-primary font-numerical-data">{t("pages.agent_submit.txt_78")}</span>
<span className="font-body-sm text-surface-container-high font-numerical-data">{t("pages.agent_submit.txt_79")}</span>
</div>
<div className="flex items-center gap-1.5 mt-2 text-surface-variant text-[11px]">
<span className="material-symbols-outlined text-[14px] text-secondary-fixed">shield</span>
<span>{t("pages.agent_submit.txt_80")}</span>
</div>
</div>
</div>
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-primary">account_balance_wallet</span>
<span className="font-body-sm text-on-surface-variant text-xs">{t("dashboard_extra.extra_156")}</span>
</div>
<span className="font-label-sm text-primary font-semibold">{t("pages.agent_submit.txt_81")}</span>
</div>
</div>
{/* Section 6: ছবি ও দলিল আপলোড (Photos & Private Documents Vault) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center justify-between pb-space-sm mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg px-space-lg pt-space-md rounded-t-xl">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-6 bg-primary rounded-full"></span>
<h2 className="font-headline-sm text-primary font-bold">{t("pages.agent_submit.txt_photos_amp_private_documents_v")}</h2>
</div>
<span className="px-2 py-0.5 rounded bg-error-container text-on-error-container font-label-sm flex items-center gap-1">
<span className="material-symbols-outlined text-[12px]">lock</span> {t("pages.agent_submit.txt_83")}</span>
</div>
{/* Prominent Privacy Notice Box (Verbatim Compliance) */}
<div className="bg-surface-container-high p-space-md rounded-lg mb-space-md flex items-start gap-space-md">
<span className="material-symbols-outlined text-primary text-[24px] mt-0.5">no_photography</span>
<div className="flex flex-col">
<span className="font-label-md text-primary font-bold">{t("pages.agent_submit.txt_photos_visible_only_to_admin")}</span>
<p className="font-body-sm text-on-surface-variant mt-1 text-xs leading-relaxed">
              {t("pages.agent_submit.txt_photos_are_visible_only_to_adm")}</p>
</div>
</div>
{/* Photo Drag and Drop Zone */}
<div className="mb-space-lg">
<label className="font-label-sm text-on-surface font-semibold mb-2 block">{t("pages.agent_submit.txt_internal_audit_photos_-")}</label>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-sm">
{/* Uploaded Image 1 */}
<div className="relative group rounded-lg overflow-hidden bg-surface-container-low">

<div className="absolute inset-0 bg-primary/60 flex flex-col justify-between p-2 text-on-primary opacity-90">
<span className="font-label-sm text-[10px] bg-primary-container px-1.5 py-0.5 rounded self-start">Front Road View</span>
<div className="flex items-center justify-between">
<span className="font-body-sm text-[10px]">IMG_AGRABAD_01.jpg</span>
<span className="material-symbols-outlined text-[16px] text-error cursor-pointer">delete</span>
</div>
</div>
</div>
{/* Uploaded Image 2 */}
<div className="relative group rounded-lg overflow-hidden bg-surface-container-low">

<div className="absolute inset-0 bg-primary/60 flex flex-col justify-between p-2 text-on-primary opacity-90">
<span className="font-label-sm text-[10px] bg-primary-container px-1.5 py-0.5 rounded self-start">Boundary Marker</span>
<div className="flex items-center justify-between">
<span className="font-body-sm text-[10px]">IMG_AGRABAD_02.jpg</span>
<span className="material-symbols-outlined text-[16px] text-error cursor-pointer">delete</span>
</div>
</div>
</div>
{/* Add More Drop Area -> Centralized Media Library */}
<div className="col-span-1 md:col-span-3 mt-2">
  <MediaField
    name="media_ids"
    labelBn="অভ্যন্তরীণ যাচাইকরণের ছবি নির্বাচন বা আপলোড করুন"
    labelEn="Select or Upload Internal Audit Photos"
    multiple={true}
  />
</div>
</div>
</div>
{/* Official Private Deeds Section */}
<div>
<label className="font-label-sm text-on-surface font-semibold mb-2 block">{t("pages.agent_submit.txt_private_deeds_amp_land_records")}</label>
<div className="space-y-space-xs">
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<div className="w-9 h-9 rounded bg-error-container text-on-error-container flex items-center justify-center">
<span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-primary font-bold">{t("pages.agent_submit.txt_-_deed_no_8832_1998pdf")}</span>
<span className="font-body-sm text-on-surface-variant text-[11px]">{t("dashboard_extra.extra_157")}</span>
</div>
</div>
<span className="material-symbols-outlined text-secondary text-[20px]">check_circle</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<div className="w-9 h-9 rounded bg-error-container text-on-error-container flex items-center justify-center">
<span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-primary font-bold">{t("pages.agent_submit.txt_91")}</span>
<span className="font-body-sm text-on-surface-variant text-[11px]">{t("pages.agent_submit.txt_mb")}</span>
</div>
</div>
<span className="material-symbols-outlined text-secondary text-[20px]">check_circle</span>
</div>
<div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<div className="w-9 h-9 rounded bg-surface-container-high text-primary flex items-center justify-center">
<span className="material-symbols-outlined text-[20px]">upload_file</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-primary font-semibold">{t("pages.agent_submit.txt_cda")}</span>
<span className="font-body-sm text-on-surface-variant text-[11px]">{t("pages.agent_submit.txt_93")}</span>
</div>
</div>
<button className="px-space-sm py-1 bg-surface-container-highest text-primary font-label-sm rounded hover:bg-surface-container" type="button">{t("pages.agent_submit.txt_94")}</button>
</div>
</div>
</div>
</div>
{/* Section 7: এজেন্টের অঙ্গীকারনামা ও সাবমিশন একশন */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center gap-space-xs mb-space-md">
<span className="w-2.5 h-6 bg-secondary-container rounded-full"></span>
<h2 className="font-headline-sm text-primary font-bold">{t("pages.agent_submit.txt_agent_declaration")}</h2>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low mb-space-lg flex items-start gap-space-sm">
<input defaultChecked={true} className="mt-1 accent-primary w-4 h-4 rounded" id="agent_declaration" type="checkbox" />
<label className="font-body-sm text-on-surface leading-relaxed text-xs cursor-pointer" htmlFor="agent_declaration">
            {t("pages.agent_submit.txt_96")}<strong>{t("pages.agent_submit.txt_97")}</strong>{t("pages.agent_submit.txt_epic_properties_ltd-_propertydesk")}</label>
</div>
{/* Buttons Panel */}
<div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
<button className="w-full sm:w-auto px-space-md py-2.5 rounded-lg bg-surface-container text-on-surface-variant hover:bg-surface-container-high font-label-md transition-colors flex items-center justify-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[18px]">close</span>
<span>{t("pages.admin_approvals.txt_cancel")}</span>
</button>
<div className="flex items-center gap-space-sm w-full sm:w-auto justify-end">
<button className="w-full sm:w-auto px-space-md py-2.5 rounded-lg bg-surface-container-high text-primary hover:bg-surface-container-highest font-label-md transition-colors flex items-center justify-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[18px]">save</span>
<span>{t("pages.agent_submit.txt_save_draft")}</span>
</button>
{/* Primary Submission Button (Golden Theme) */}
<button className="w-full sm:w-auto px-space-lg py-2.5 rounded-lg bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed-dim font-label-md font-bold transition-all shadow-md flex items-center justify-center gap-2" type="submit">
<span className="material-symbols-outlined text-[20px]">send</span>
<span>{t("pages.agent_submit.txt_submit_for_approval")}</span>
</button>
</div>
</div>
</div>
</div>
{/* Right Column: Institutional Verification Summary & Guidelines */}
<div className="lg:col-span-4 flex flex-col gap-space-lg">
{/* Public Text-Only Property Card Preview (No Listing Images) */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-md flex flex-col">
<div className="flex items-center justify-between pb-space-xs mb-space-sm bg-surface-container-low -mx-space-md -mt-space-md px-space-md pt-space-sm rounded-t-xl">
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[18px] text-secondary">preview</span>
<span className="font-label-sm text-primary font-bold">{t("dashboard_extra.extra_158")}</span>
</div>
<span className="px-2 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-[10px] font-bold">No Image Card</span>
</div>
<p className="font-body-sm text-on-surface-variant text-xs mb-space-sm">
          {t("dashboard_extra.extra_159")}</p>
{/* Preview Specimen Card complying with Style Guide */}
<div className="bg-surface-container-lowest rounded-DEFAULT p-space-md relative pl-5 shadow-sm bg-gradient-to-r from-surface-container-low/40 to-transparent">
{/* Structural 5px left category stripe: Commercial Plot Info Blue */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-container rounded-l-DEFAULT"></div>
<div className="flex items-center justify-between mb-space-xs">
<span className="font-label-sm text-primary font-bold font-numerical-data">{t("pages.agent_submit.txt_ctg-agr-440")}</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container-high text-primary font-label-sm text-[10px]">{t("home.search.comPlot")}</span>
</div>
<div className="mb-space-sm">
<h3 className="font-headline-sm text-primary leading-tight">{t("pages.agent_submit.txt_ca")}</h3>
<span className="font-body-sm text-on-surface-variant">{t("pages.agent_submit.txt_103")}</span>
</div>
<div className="py-space-xs bg-surface-container-low px-space-sm rounded-DEFAULT mb-space-sm flex items-center justify-between">
<span className="font-body-sm text-on-surface-variant text-xs">{t("pages.agent_submit.txt_104")}</span>
<span className="font-numerical-data text-primary text-label-md font-bold">{t("pages.agent_submit.txt_105")}</span>
</div>
<div className="pt-space-xs flex items-end justify-between bg-surface-container-lowest">
<div>
<span className="block font-body-sm text-on-surface-variant text-[11px]">{t("pages.agent_submit.txt_106")}</span>
<span className="font-headline-sm text-primary font-numerical-data">{t("pages.agent_submit.txt_74")}</span>
</div>
<span className="font-body-sm text-on-surface-variant font-numerical-data text-xs">{t("pages.agent_submit.txt_107")}</span>
</div>
</div>
<div className="mt-space-md p-space-xs rounded bg-surface-container-low flex items-center gap-2 text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-secondary">info</span>
<span className="font-body-sm text-[11px]">{t("pages.agent_submit.txt_108")}</span>
</div>
</div>
{/* Verification Audit Pipeline Checklist */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-md">
<div className="flex items-center gap-space-xs mb-space-md">
<span className="material-symbols-outlined text-primary text-[20px]">fact_check</span>
<h3 className="font-label-lg text-primary font-bold">{t("dashboard_extra.extra_160")}</h3>
</div>
<div className="space-y-space-md">
<div className="flex items-start gap-space-sm">
<div className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm font-bold flex-shrink-0 mt-0.5">{t("pages.about.txt_20")}</div>
<div className="flex flex-col">
<span className="font-label-md text-primary font-bold">{t("pages.agent_submit.txt_109")}</span>
<p className="font-body-sm text-on-surface-variant text-xs mt-0.5">{t("pages.agent_submit.txt_propertydesk")}</p>
</div>
</div>
<div className="flex items-start gap-space-sm">
<div className="w-6 h-6 rounded-full bg-surface-container-high text-primary flex items-center justify-center font-label-sm font-bold flex-shrink-0 mt-0.5">{t("pages.about.txt_23")}</div>
<div className="flex flex-col">
<span className="font-label-md text-primary font-bold">{t("pages.agent_submit.txt_110")}</span>
<p className="font-body-sm text-on-surface-variant text-xs mt-0.5">{t("pages.agent_submit.txt_111")}</p>
</div>
</div>
<div className="flex items-start gap-space-sm">
<div className="w-6 h-6 rounded-full bg-surface-container-high text-primary flex items-center justify-center font-label-sm font-bold flex-shrink-0 mt-0.5">{t("pages.agent_submit.txt_10")}</div>
<div className="flex flex-col">
<span className="font-label-md text-primary font-bold">{t("dashboard_extra.extra_161")}</span>
<p className="font-body-sm text-on-surface-variant text-xs mt-0.5">{t("pages.agent_submit.txt_112")}</p>
</div>
</div>
<div className="flex items-start gap-space-sm">
<div className="w-6 h-6 rounded-full bg-surface-container-high text-primary flex items-center justify-center font-label-sm font-bold flex-shrink-0 mt-0.5">{t("pages.agent_submit.txt_12")}</div>
<div className="flex flex-col">
<span className="font-label-md text-primary font-bold">{t("pages.agent_submit.txt_113")}</span>
<p className="font-body-sm text-on-surface-variant text-xs mt-0.5">{t("dashboard_extra.extra_162")}</p>
</div>
</div>
</div>
</div>
{/* Quick Agent Guidance Box */}
<div className="bg-primary-container text-on-primary rounded-xl shadow-sm p-space-md">
<div className="flex items-center gap-space-xs mb-space-xs text-secondary-fixed">
<span className="material-symbols-outlined text-[20px]">help_outline</span>
<span className="font-label-md font-bold">{t("pages.agent_submit.txt_114")}</span>
</div>
<p className="font-body-sm text-surface-container-highest text-xs leading-relaxed">
          {t("pages.agent_submit.txt_115")}</p>
<div className="mt-space-md pt-space-xs bg-primary/40 -mx-space-md -mb-space-md p-space-md rounded-b-xl flex items-center justify-between">
<span className="font-body-sm text-surface-variant text-[11px]">{t("pages.agent_submit.txt_-")}</span>
<span className="font-label-sm text-secondary-container cursor-pointer hover:underline">{t("pages.agent_submit.txt_116")}</span>
</div>
</div>
</div>
</form>
</div>
      </div>
    </DashboardShell>
  );
}
