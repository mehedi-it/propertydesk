import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { postPropertyAction } from "@/lib/actions/property";
import { MediaField } from "@/components/common/media-field";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="seller" title="Post Property Flat Apartment Form">
      <div className="w-full  px-space-lg bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-16">
{/* Top Progress & Notification Ribbon */}
<div className="w-full bg-surface-container-low px-space-md py-2.5 rounded-lg mb-space-md flex flex-wrap items-center justify-between gap-3 shadow-sm">
<div className="flex items-center gap-2">
<span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container text-label-sm font-label-sm font-bold">!</span>
<span className="text-body-sm font-body-sm text-on-surface">{t("pages.seller_post_apartment.txt_auto-saving_draft")}</span>
</div>
<div className="flex items-center gap-space-md text-label-sm font-label-sm text-outline">
<span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-secondary-fixed-dim"></span>{t("pages.seller_post_apartment.txt_draft-apt-8841")}</span>
<span className="hidden sm:inline">|</span>
<span className="text-on-surface-variant font-numerical-data">{t("pages.seller_post_apartment.txt_3")}</span>
</div>
</div>
{/* Form Page Header */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
<div>
<div className="flex items-center gap-2 mb-1">
<span className="px-2 py-0.5 rounded bg-primary text-on-primary text-label-sm font-label-sm tracking-wider uppercase">CTG RESIDENTIAL MASTER</span>
<span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant text-label-sm font-label-sm">{t("pages.seller_post_apartment.txt_new_draft")}</span>
</div>
<h1 className="text-headline-xl font-headline-xl text-primary tracking-tight">{t("pages.seller_post_apartment.txt_5")}</h1>
<p className="text-body-md font-body-md text-on-surface-variant mt-0.5">{t("pages.seller_post_apartment.txt_6")}</p>
</div>
<div className="flex items-center gap-2 shrink-0">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface text-label-lg font-label-lg shadow-sm hover:bg-surface-container-high transition-colors flex items-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[18px]">save</span>
<span>{t("pages.agent_submit.txt_save_draft")}</span>
</button>
<button className="px-space-md py-2 rounded-lg bg-primary text-on-primary text-label-lg font-label-lg shadow-sm hover:bg-primary-container transition-colors flex items-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[18px]">send</span>
<span>{t("pages.seller_post_apartment.txt_7")}</span>
</button>
</div>
</div>
<form action={postPropertyAction} className="flex flex-col gap-space-lg" id="propertyForm">
<input type="hidden" name="category" value="apartment" />
<input type="hidden" name="division" value="Chattogram" />
<input type="hidden" name="district" value="Chattogram" />
<input type="hidden" name="upazila" value="Khulshi" />
<input type="hidden" name="area" value="Khulshi" />
<input type="hidden" name="size_value" value="2150" />
<input type="hidden" name="size_unit" value="sqft" />
{/* GRID: Left Column Form Blocks (8 Cols) / Right Column Sticky Summary & Admin Shield (4 Cols) */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
{/* MAIN FORM COLUMN */}
<div className="lg:col-span-8 flex flex-col gap-space-lg">
{/* SECTION 1: অবস্থান ব্লক (Location Block) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-primary"></div>
<div className="flex items-center justify-between pb-space-md mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg p-space-md rounded-t-xl">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-[22px]">location_on</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_apartment.txt_location_block")}</h2>
</div>
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">SEC: 01/07</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-space-md mb-space-md">
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_division")}</label>
<input className="w-full bg-surface-container-low text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md cursor-not-allowed" readOnly type="text" defaultValue={t("pages.buyer_requirements.txt_12")} />
</div>
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_district")}</label>
<input className="w-full bg-surface-container-low text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md cursor-not-allowed" readOnly type="text" defaultValue={t("pages.buyer_requirements.txt_12")} />
</div>
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_thanazone")}</label>
<select className="w-full bg-surface-container-lowest text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md focus:bg-surface-container-low transition-colors">
<option>{t("pages.seller_post_apartment.txt_khulshi")}</option>
<option>{t("pages.seller_post_apartment.txt_panchlaish")}</option>
<option>{t("pages.seller_post_apartment.txt_nasirabad")}</option>
<option>{t("pages.seller_post_apartment.txt_agrabad_ca")}</option>
</select>
</div>
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_specific_area")}</label>
<input className="w-full bg-surface-container-lowest text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md focus:bg-surface-container-low transition-colors" type="text" defaultValue={t("dashboard_extra.extra_71")} />
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md mb-space-md">
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_17")}</label>
<input className="w-full bg-surface-container-lowest text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md focus:bg-surface-container-low transition-colors" type="text" defaultValue={t("dashboard_extra.extra_72")} />
</div>
<div>
<div className="flex items-center justify-between mb-1">
<label className="text-label-sm font-label-sm text-on-surface-variant">{t("pages.seller_post_apartment.txt_18")}</label>
<span className="inline-flex items-center gap-1 text-label-sm font-label-sm text-error bg-error-container/40 px-1.5 py-0.2 rounded">
<span className="material-symbols-outlined text-[13px]">lock</span> {t("dashboard_extra.extra_73")}</span>
</div>
<input className="w-full bg-surface-container-lowest text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md focus:bg-surface-container-low transition-colors" type="text" defaultValue={t("dashboard_extra.extra_74")} />
<span className="text-body-sm font-body-sm text-outline mt-1 block">{t("pages.seller_post_apartment.txt_20")}</span>
</div>
</div>
{/* Location Map Visualizer preview */}
<div className="mt-space-md">
<div className="flex items-center justify-between mb-1.5">
<span className="text-label-sm font-label-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">pin_drop</span> {t("pages.seller_post_apartment.txt_khulshi_hill_area")}</span>
<span className="text-label-sm font-label-sm text-secondary font-bold">{t("pages.seller_post_apartment.txt_22")}</span>
</div>
<div className="w-full h-40 rounded-lg bg-surface-container-high relative overflow-hidden flex items-end p-space-sm" data-location="Khulshi, Chittagong, Bangladesh">
<div className="bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-sm">
<span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
<span className="text-body-sm font-body-sm font-bold text-on-surface">{t("pages.seller_post_apartment.txt_23")}</span>
</div>
</div>
</div>
</div>
{/* SECTION 2: ফ্ল্যাটের পরিমাপ ও রুম লেআউট (Flat Size & Layout) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-secondary"></div>
<div className="flex items-center justify-between pb-space-md mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg p-space-md rounded-t-xl">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[22px]">space_dashboard</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_apartment.txt_size_amp_room_breakdown")}</h2>
</div>
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">SEC: 02/07</span>
</div>
{/* Measurement Numbers Banner */}
<div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md mb-space-lg bg-surface-container-low p-space-md rounded-xl">
<div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
<span className="text-label-sm font-label-sm text-on-surface-variant block mb-1">{t("dashboard_extra.extra_75")}</span>
<div className="flex items-baseline gap-1.5">
<span className="text-headline-xl font-headline-xl text-primary font-numerical-data">{t("pages.seller_post_apartment.txt_25")}</span>
<span className="text-body-md font-body-md text-outline">{t("pages.buyer_requirements_new.txt_sq_ft")}</span>
</div>
<span className="text-body-sm font-body-sm text-outline mt-1 block">{t("pages.seller_post_apartment.txt_26")}</span>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
<span className="text-label-sm font-label-sm text-on-surface-variant block mb-1">{t("pages.seller_post_apartment.txt_27")}</span>
<div className="flex items-baseline gap-1.5">
<span className="text-headline-xl font-headline-xl text-secondary font-numerical-data">{t("pages.seller_post_apartment.txt_28")}</span>
<span className="text-body-md font-body-md text-outline">{t("pages.buyer_requirements_new.txt_sq_ft")}</span>
</div>
<span className="text-body-sm font-body-sm text-outline mt-1 block">{t("pages.seller_post_apartment.txt_29")}</span>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm">
<span className="text-label-sm font-label-sm text-on-surface-variant block mb-1">{t("pages.seller_post_apartment.txt_30")}</span>
<div className="flex items-baseline gap-1.5">
<span className="text-headline-xl font-headline-xl text-on-surface font-numerical-data">{t("pages.seller_post_apartment.txt_31")}</span>
<span className="text-body-md font-body-md text-outline">{t("pages.seller_post_apartment.txt_32")}</span>
</div>
<span className="text-body-sm font-body-sm text-outline mt-1 block">{t("pages.seller_post_apartment.txt_corner_unit")}</span>
</div>
</div>
{/* Spec Matrix Inputs */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-space-md mb-space-md">
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_34")}</label>
<select className="w-full bg-surface-container-lowest text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md">
<option>{t("pages.seller_post_apartment.txt_35")}</option>
<option>{t("pages.seller_post_apartment.txt_4_masterbedrooms")}</option>
<option>{t("pages.seller_post_apartment.txt_penthouse_spec")}</option>
</select>
</div>
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_38")}</label>
<select className="w-full bg-surface-container-lowest text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md">
<option>{t("pages.seller_post_apartment.txt_39")}</option>
<option>{t("pages.seller_post_apartment.txt_40")}</option>
<option>{t("pages.seller_post_apartment.txt_41")}</option>
</select>
</div>
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_42")}</label>
<input className="w-full bg-surface-container-lowest text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md" type="text" defaultValue={t("dashboard_extra.extra_76")} />
</div>
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_facing")}</label>
<select className="w-full bg-surface-container-lowest text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md">
<option>{t("pages.seller_post_apartment.txt_-_south-west_open")}</option>
<option>{t("pages.seller_post_apartment.txt_-_north-east")}</option>
<option>{t("pages.seller_post_apartment.txt_full_south_facing")}</option>
</select>
</div>
</div>
{/* Space breakdown notes */}
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_47")}</label>
<textarea defaultValue={t("dashboard_extra.extra_77")} className="w-full bg-surface-container-lowest text-on-surface p-3 rounded-lg text-body-md font-body-md focus:bg-surface-container-low transition-colors resize-none" rows={2}></textarea>
</div>
</div>
{/* SECTION 3: বিল্ডিং সুযোগ-সুবিধা ও ইউটিলিটিজ (Building Amenities & Utilities) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-primary-container"></div>
<div className="flex items-center justify-between pb-space-md mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg p-space-md rounded-t-xl">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary-container text-[22px]">apartment</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_apartment.txt_-_amenities_amp_infrastructure")}</h2>
</div>
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">SEC: 03/07</span>
</div>
{/* Amenity Toggle Pills Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-space-md mb-space-md">
<div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-3">
<div className="p-2 rounded-lg bg-surface-container-lowest text-primary shadow-sm">
<span className="material-symbols-outlined text-[22px]">elevator</span>
</div>
<div className="flex-1 min-w-0">
<span className="text-label-lg font-label-lg text-on-surface block">{t("pages.seller_post_apartment.txt_49")}</span>
<span className="text-body-sm font-body-sm text-outline">{t("dashboard_extra.extra_78")}</span>
<span className="inline-block mt-1 px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container-lowest text-secondary font-bold">{t("pages.seller_post_apartment.txt_50")}</span>
</div>
</div>
<div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-3">
<div className="p-2 rounded-lg bg-surface-container-lowest text-primary shadow-sm">
<span className="material-symbols-outlined text-[22px]">power</span>
</div>
<div className="flex-1 min-w-0">
<span className="text-label-lg font-label-lg text-on-surface block">{t("pages.seller_post_apartment.txt_51")}</span>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_apartment.txt_52")}</span>
<span className="inline-block mt-1 px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container-lowest text-secondary font-bold">{t("pages.seller_post_apartment.txt_53")}</span>
</div>
</div>
<div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-3">
<div className="p-2 rounded-lg bg-surface-container-lowest text-primary shadow-sm">
<span className="material-symbols-outlined text-[22px]">garage_home</span>
</div>
<div className="flex-1 min-w-0">
<span className="text-label-lg font-label-lg text-on-surface block">{t("pages.seller_post_apartment.txt_54")}</span>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_apartment.txt_55")}</span>
<span className="inline-block mt-1 px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container-lowest text-on-surface-variant font-bold">{t("dashboard_extra.extra_79")}</span>
</div>
</div>
<div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-3">
<div className="p-2 rounded-lg bg-surface-container-lowest text-primary shadow-sm">
<span className="material-symbols-outlined text-[22px]">local_fire_department</span>
</div>
<div className="flex-1 min-w-0">
<span className="text-label-lg font-label-lg text-on-surface block">{t("pages.seller_post_apartment.txt_56")}</span>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_apartment.txt_kgdcl")}</span>
<span className="inline-block mt-1 px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container-lowest text-secondary font-bold">{t("pages.seller_post_apartment.txt_58")}</span>
</div>
</div>
<div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-3">
<div className="p-2 rounded-lg bg-surface-container-lowest text-primary shadow-sm">
<span className="material-symbols-outlined text-[22px]">water_drop</span>
</div>
<div className="flex-1 min-w-0">
<span className="text-label-lg font-label-lg text-on-surface block">{t("pages.seller_post_apartment.txt_59")}</span>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_apartment.txt_60")}</span>
<span className="inline-block mt-1 px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container-lowest text-on-surface-variant font-bold">{t("pages.seller_post_apartment.txt_61")}</span>
</div>
</div>
<div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-3">
<div className="p-2 rounded-lg bg-surface-container-lowest text-primary shadow-sm">
<span className="material-symbols-outlined text-[22px]">videocam</span>
</div>
<div className="flex-1 min-w-0">
<span className="text-label-lg font-label-lg text-on-surface block">{t("pages.seller_post_apartment.txt_62")}</span>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_apartment.txt_63")}</span>
<span className="inline-block mt-1 px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container-lowest text-secondary font-bold">{t("pages.seller_post_apartment.txt_64")}</span>
</div>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-xs">
<div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
<span className="text-body-sm font-body-sm text-on-surface">{t("pages.seller_post_apartment.txt_65")}</span>
<span className="text-label-md font-label-md text-primary font-bold">{t("pages.seller_post_apartment.txt_66")}</span>
</div>
<div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
<span className="text-body-sm font-body-sm text-on-surface">{t("dashboard_extra.extra_80")}</span>
<span className="text-label-md font-label-md text-secondary font-bold">{t("pages.seller_post_apartment.txt_67")}</span>
</div>
</div>
</div>
{/* SECTION 4 & 5: মূল্য, আর্থিক বিবরণ ও ব্যাংক লোন (Pricing & Bank Loan) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-secondary-container"></div>
<div className="flex items-center justify-between pb-space-md mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg p-space-md rounded-t-xl">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[22px]">account_balance_wallet</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_apartment.txt_valuation_amp_pricing")}</h2>
</div>
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">SEC: 04/07</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md mb-space-md">
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_asking_price")}</label>
<div className="relative">
<input name="asking_price" className="w-full bg-surface-container-lowest text-primary font-numerical-data text-headline-sm pl-9 pr-3 py-2 rounded-lg" type="number" step="any" defaultValue="16000000" required />
<span className="absolute left-3 top-2.5 text-headline-sm font-headline-sm text-outline">{t("pages.admin_deals.txt_6")}</span>
</div>
<span className="text-body-sm font-body-sm text-on-surface-variant mt-1 block">{t("pages.seller_post_apartment.txt_70")}</span>
</div>
<div>
<div className="flex items-center justify-between mb-1">
<label className="text-label-sm font-label-sm text-on-surface-variant">{t("pages.seller_post_apartment.txt_bottom_negotiated")}</label>
<span className="inline-flex items-center gap-1 text-label-sm font-label-sm text-error bg-error-container/40 px-1 py-0.2 rounded">
<span className="material-symbols-outlined text-[12px]">lock</span> Admin Only
                </span>
</div>
<div className="relative">
<input name="bottom_price" className="w-full bg-surface-container-lowest text-error font-numerical-data text-headline-sm pl-9 pr-3 py-2 rounded-lg" type="number" step="any" defaultValue="15200000" />
<span className="absolute left-3 top-2.5 text-headline-sm font-headline-sm text-error">{t("pages.admin_deals.txt_6")}</span>
</div>
<span className="text-body-sm font-body-sm text-outline mt-1 block">{t("pages.seller_post_apartment.txt_72")}</span>
</div>
<div>
<label className="block text-label-sm font-label-sm text-on-surface-variant mb-1">{t("pages.seller_post_apartment.txt_73")}</label>
<select className="w-full bg-surface-container-lowest text-on-surface px-3 py-2 rounded-lg text-body-md font-body-md h-[42px]">
<option>{t("pages.seller_post_apartment.txt_74")}</option>
<option>{t("pages.seller_post_apartment.txt_75")}</option>
<option>{t("pages.seller_post_apartment.txt_76")}</option>
</select>
<span className="text-body-sm font-body-sm text-secondary font-bold mt-1 block">{t("pages.seller_post_apartment.txt_negotiable")}</span>
</div>
</div>
{/* Bank Loan Banner inside Pricing */}
<div className="bg-surface-container-low p-space-md rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-sm shrink-0">
<span className="material-symbols-outlined text-[22px]">account_balance</span>
</div>
<div>
<span className="text-label-lg font-label-lg text-primary block">{t("pages.seller_post_apartment.txt_bank_loan_eligibility")}</span>
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_apartment.txt_dbh_idlc_finance_-")}</span>
</div>
</div>
<div className="shrink-0 flex items-center gap-2">
<span className="px-2.5 py-1 rounded-full bg-secondary text-on-secondary text-label-sm font-label-sm font-bold flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">check_circle</span> {t("pages.seller_post_apartment.txt_80")}</span>
</div>
</div>
</div>
{/* SECTION 6: ছবি ও দলিল আপলোডার (Photos & Documents) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-error"></div>
<div className="flex items-center justify-between pb-space-md mb-space-md bg-surface-container-low -mx-space-lg -mt-space-lg p-space-md rounded-t-xl">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-[22px]">lock_person</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_apartment.txt_admin_private_vault")}</h2>
</div>
<span className="text-label-sm font-label-sm text-outline uppercase tracking-wider">SEC: 05/07</span>
</div>
{/* CRITICAL MANDATORY NOTICE BOX */}
<div className="p-space-md rounded-xl bg-error-container/30 border-l-4 border-error mb-space-lg flex items-start gap-3">
<span className="material-symbols-outlined text-error text-[24px] shrink-0 mt-0.5">verified_user</span>
<div>
<span className="text-label-lg font-label-lg text-error block mb-0.5">{t("pages.seller_post_apartment.txt_82")}</span>
<p className="text-body-md font-body-md text-on-surface font-semibold">
                {t("pages.seller_post_apartment.txt_photos_are_visible_only_to_adm")}</p>
<p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                {t("pages.seller_post_apartment.txt_84")}</p>
</div>
</div>
{/* Property Photos Gallery Selector */}
<div className="mb-space-lg">
<div className="flex items-center justify-between mb-space-sm">
<label className="text-label-lg font-label-lg text-primary flex items-center gap-1.5">
<span className="material-symbols-outlined text-[18px]">photo_camera</span>
<span>{t("pages.seller_post_apartment.txt_85")}</span>
</label>
<span className="text-label-sm font-label-sm text-outline">{t("pages.seller_post_apartment.txt_86")}</span>
</div>
{/* Previews Grid */}
<div className="grid grid-cols-2 sm:grid-cols-4 gap-space-md mb-space-sm">
{/* Photo 1: Drawing Room */}
<div className="relative rounded-lg overflow-hidden bg-surface-container group h-32">

<div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
<span className="material-symbols-outlined text-on-primary text-[20px]">visibility</span>
</div>
<span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-primary/80 text-on-primary text-label-sm font-label-sm">{t("pages.seller_post_apartment.txt_87")}</span>
</div>
{/* Photo 2: Master Bed */}
<div className="relative rounded-lg overflow-hidden bg-surface-container group h-32">

<div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
<span className="material-symbols-outlined text-on-primary text-[20px]">visibility</span>
</div>
<span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-primary/80 text-on-primary text-label-sm font-label-sm">{t("pages.seller_post_apartment.txt_88")}</span>
</div>
{/* Photo 3: Modern Kitchen */}
<div className="relative rounded-lg overflow-hidden bg-surface-container group h-32">

<div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
<span className="material-symbols-outlined text-on-primary text-[20px]">visibility</span>
</div>
<span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-primary/80 text-on-primary text-label-sm font-label-sm">{t("pages.seller_post_apartment.txt_89")}</span>
</div>
{/* Photo 4: Exterior / Balcony View */}
<div className="relative rounded-lg overflow-hidden bg-surface-container group h-32">

<div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
<span className="material-symbols-outlined text-on-primary text-[20px]">visibility</span>
</div>
<span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-primary/80 text-on-primary text-label-sm font-label-sm">{t("pages.seller_post_apartment.txt_90")}</span>
</div>
</div>
{/* Upload drop area -> Centralized Media Library */}
<MediaField
  name="media_ids"
  labelBn="সম্পত্তির ছবি ও ডকুমেন্ট নির্বাচন বা আপলোড করুন"
  labelEn="Select or Upload Property Photos & Documents"
  multiple={true}
/>
</div>
{/* Documents Checklist Uploader */}
<div>
<label className="text-label-lg font-label-lg text-primary flex items-center gap-1.5 mb-space-sm">
<span className="material-symbols-outlined text-[18px]">verified</span>
<span>{t("pages.seller_post_apartment.txt_private_verification_files")}</span>
</label>
<div className="grid grid-cols-1 sm:grid-cols-3 gap-space-md">
{/* Doc 1: Allotment Letter */}
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col justify-between h-32 shadow-sm">
<div className="flex items-start justify-between">
<span className="material-symbols-outlined text-primary text-[24px]">description</span>
<span className="px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container-lowest text-secondary font-bold">{t("pages.seller_post_apartment.txt_94")}</span>
</div>
<div>
<span className="text-label-md font-label-md text-on-surface block truncate">{t("pages.seller_post_apartment.txt_allotment")}</span>
<span className="text-body-sm font-body-sm text-outline font-numerical-data">Allotment_Letter_6B.pdf (2.4 MB)</span>
</div>
</div>
{/* Doc 2: CDA Plan */}
<div className="p-space-md rounded-lg bg-surface-container-low flex flex-col justify-between h-32 shadow-sm">
<div className="flex items-start justify-between">
<span className="material-symbols-outlined text-primary text-[24px]">architecture</span>
<span className="px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface-container-lowest text-secondary font-bold">{t("pages.seller_post_apartment.txt_94")}</span>
</div>
<div>
<span className="text-label-md font-label-md text-on-surface block truncate">{t("pages.seller_post_apartment.txt_cda")}</span>
<span className="text-body-sm font-body-sm text-outline font-numerical-data">CDA_Approved_Plan_G8.pdf (5.1 MB)</span>
</div>
</div>
{/* Doc 3: Sub-Kabla / Baynanama */}
<div className="p-space-md rounded-lg bg-surface-container border border-dashed border-outline-variant flex flex-col justify-between h-32 hover:bg-surface-container-high transition-colors cursor-pointer">
<div className="flex items-start justify-between">
<span className="material-symbols-outlined text-outline text-[24px]">upload_file</span>
<span className="px-2 py-0.5 rounded text-label-sm font-label-sm bg-surface text-outline font-bold">{t("pages.seller_post_apartment.txt_97")}</span>
</div>
<div>
<span className="text-label-md font-label-md text-primary block truncate">{t("dashboard_extra.extra_81")}</span>
<span className="text-body-sm font-body-sm text-outline">{t("pages.seller_post_apartment.txt_98")}</span>
</div>
</div>
</div>
</div>
</div>
{/* SECTION 7: যোগাযোগ ও সম্মতি (Contact & Consent) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
<div className="flex items-center gap-2 pb-space-sm mb-space-md border-b border-surface-container-high">
<span className="material-symbols-outlined text-primary text-[22px]">contact_phone</span>
<h2 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_apartment.txt_owner_consent")}</h2>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md mb-space-lg">
<div className="p-space-md rounded-lg bg-surface-container-low">
<span className="text-label-sm font-label-sm text-outline block mb-1">{t("pages.seller_post_apartment.txt_100")}</span>
<span className="text-headline-sm font-headline-sm text-on-surface">{t("pages.seller_post_apartment.txt_101")}</span>
<span className="text-body-sm font-body-sm text-secondary font-bold block mt-0.5">{t("pages.seller_post_apartment.txt_uid_ctg-slr-3021")}</span>
</div>
<div className="p-space-md rounded-lg bg-surface-container-low">
<span className="text-label-sm font-label-sm text-outline block mb-1">{t("pages.seller_post_apartment.txt_103")}</span>
<span className="text-headline-sm font-headline-sm text-on-surface font-numerical-data">{t("dashboard_extra.extra_82")}</span>
<span className="text-body-sm font-body-sm text-outline block mt-0.5">{t("pages.seller_post_apartment.txt_104")}</span>
</div>
</div>
{/* Legal Confirmation Checkbox */}
<div className="p-space-md rounded-lg bg-surface-container-high/60 mb-space-lg flex items-start gap-3">
<input defaultChecked={true} className="mt-1 w-4 h-4 rounded text-primary focus:ring-primary cursor-pointer" id="legalConsent" type="checkbox" />
<label className="text-body-md font-body-md text-on-surface cursor-pointer select-none" htmlFor="legalConsent">
              {t("dashboard_extra.extra_83")}</label>
</div>
{/* Action Buttons Bar */}
<div className="flex flex-wrap items-center justify-between gap-space-md pt-space-xs">
<button className="px-space-lg py-2.5 rounded-lg bg-surface-container-low text-on-surface-variant text-label-lg font-label-lg hover:bg-surface-container transition-colors flex items-center gap-2" type="button">
<span className="material-symbols-outlined text-[18px]">drafts</span>
<span>{t("pages.seller_post_apartment.txt_105")}</span>
</button>
<div className="flex items-center gap-space-md">
<button className="px-space-md py-2.5 rounded-lg bg-surface-container-lowest text-outline text-label-lg font-label-lg hover:text-on-surface transition-colors" type="button">
                {t("pages.admin_visits.title_22")}</button>
<button className="px-space-xl py-3 rounded-lg bg-primary text-on-primary text-label-lg font-label-lg shadow-md hover:bg-primary-container transition-all flex items-center gap-2" type="submit">
<span className="material-symbols-outlined text-[20px]">assignment_turned_in</span>
<span>{t("pages.seller_post_apartment.txt_106")}</span>
</button>
</div>
</div>
</div>
</div>
{/* RIGHT SIDEBAR: Live Inspection Card & Rules Summary (4 Cols) */}
<div className="lg:col-span-4 flex flex-col gap-space-lg">
{/* Live Listing Card Preview (Text-Only Paradigm as per Brand Guidelines) */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm sticky top-20">
<div className="flex items-center justify-between pb-space-sm mb-space-sm border-b border-surface-container-high">
<span className="text-label-md font-label-md text-primary font-bold flex items-center gap-1">
<span className="material-symbols-outlined text-secondary text-[18px]">preview</span>
<span>{t("pages.seller_post_apartment.txt_public_card_preview")}</span>
</span>
<span className="px-2 py-0.5 rounded text-label-sm font-label-sm bg-secondary-fixed text-on-secondary-fixed font-bold">{t("dashboard_extra.extra_84")}</span>
</div>
<p className="text-body-sm font-body-sm text-outline mb-space-md">
            {t("pages.seller_post_apartment.txt_108")}</p>
{/* Public Text-Only Property Card */}
<div className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm relative pl-4 border-l-[6px] border-primary mb-space-md">
<div className="flex items-center justify-between mb-2">
<span className="text-label-sm font-label-sm text-outline font-numerical-data">ID: CTG-APT-2024-8841</span>
<span className="px-2 py-0.5 rounded-full text-label-sm font-label-sm bg-surface-container text-secondary font-bold flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>{t("pages.seller_post_apartment.txt_109")}</span>
</div>
<div className="mb-2">
<h3 className="text-headline-sm font-headline-sm text-primary">{t("pages.seller_post_apartment.txt_110")}</h3>
<p className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.seller_post_apartment.txt_111")}</p>
</div>
<div className="grid grid-cols-2 gap-2 py-2 border-y border-surface-container-low mb-2 text-body-sm font-body-sm">
<div>
<span className="text-outline block text-label-sm font-label-sm">{t("pages.seller_post_apartment.txt_112")}</span>
<span className="font-bold text-on-surface">{t("pages.seller_post_apartment.txt_113")}</span>
</div>
<div>
<span className="text-outline block text-label-sm font-label-sm">{t("pages.seller_post_apartment.txt_114")}</span>
<span className="font-bold text-on-surface">{t("pages.seller_post_apartment.txt_115")}</span>
</div>
<div>
<span className="text-outline block text-label-sm font-label-sm">{t("pages.seller_post_apartment.txt_116")}</span>
<span className="font-bold text-on-surface">{t("pages.seller_post_apartment.txt_117")}</span>
</div>
<div>
<span className="text-outline block text-label-sm font-label-sm">{t("pages.seller_post_apartment.txt_118")}</span>
<span className="font-bold text-on-surface">{t("pages.seller_post_apartment.txt_corner")}</span>
</div>
</div>
<div className="flex items-end justify-between pt-1">
<div>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller_post_apartment.txt_package")}</span>
<span className="text-headline-md font-headline-md text-primary font-numerical-data">{t("pages.seller_post_apartment.txt_121")}</span>
</div>
<div className="text-right">
<span className="text-body-sm font-body-sm text-secondary font-bold">{t("pages.seller_post_apartment.txt_122")}</span>
<span className="text-label-sm font-label-sm text-outline block">{t("pages.seller_post_apartment.txt_123")}</span>
</div>
</div>
</div>
{/* Admin Audit Checklist Box */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-2.5">
<span className="text-label-md font-label-md text-primary font-bold flex items-center gap-1.5">
<span className="material-symbols-outlined text-[16px]">fact_check</span>
<span>{t("pages.seller_post_apartment.txt_124")}</span>
</span>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface flex items-center gap-1.5">
<span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span> {t("pages.seller_post_apartment.txt_125")}</span>
<span className="text-label-sm font-label-sm text-secondary font-bold">{t("property.verified")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface flex items-center gap-1.5">
<span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span> {t("pages.seller_post_apartment.txt_126")}</span>
<span className="text-label-sm font-label-sm text-secondary font-bold">{t("pages.seller_post_apartment.txt_127")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface flex items-center gap-1.5">
<span className="material-symbols-outlined text-secondary text-[16px]">check_circle</span> {t("pages.seller_post_apartment.txt_128")}</span>
<span className="text-label-sm font-label-sm text-secondary font-bold">{t("pages.seller_post_apartment.txt_129")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface flex items-center gap-1.5">
<span className="material-symbols-outlined text-outline text-[16px]">radio_button_unchecked</span> {t("pages.seller_post_apartment.txt_-")}</span>
<span className="text-label-sm font-label-sm text-error font-bold">{t("pages.seller_post_apartment.txt_130")}</span>
</div>
</div>
{/* Helpline & Escort Notice */}
<div className="mt-space-md p-space-sm bg-surface-container rounded-lg flex items-center gap-3">
<span className="material-symbols-outlined text-primary text-[24px]">support_agent</span>
<div className="text-body-sm font-body-sm">
<span className="font-bold text-primary block">{t("pages.register_agent_agent_register_form_tsx.txt_15")}</span>
<span className="text-outline">{t("pages.seller_post_apartment.txt_131")}</span>
<span className="font-numerical-data font-bold text-on-surface">{t("dashboard_extra.extra_70")}</span>
</div>
</div>
</div>
</div>
</div>
</form>
</div>
      </div>
    </DashboardShell>
  );
}
