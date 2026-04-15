import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { MediaField } from "@/components/common/media-field";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="buyer" title="Profile Settings">
      <div className="bg-surface w-full px-space-lg py-space-lg">
        <div className="flex flex-col w-full gap-space-lg">
{/* Header Card: Credential & Institutional Profile Ribbon */}
<div className="relative bg-surface-container-lowest rounded-xl shadow-sm p-space-lg overflow-hidden">
<div className="absolute -right-16 -top-16 w-64 h-64 bg-secondary-container/10 rounded-full blur-3xl pointer-events-none"></div>
<div className="absolute right-0 bottom-0 w-80 h-32 bg-primary/5 rounded-tl-full pointer-events-none"></div>
<div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
<div className="flex items-start sm:items-center gap-space-md">
{/* Initial Avatar */}
<div className="relative flex-shrink-0">
<div className="w-20 h-20 rounded-xl bg-primary text-secondary-container flex items-center justify-center font-headline-xl font-bold shadow-md">
            {t("pages.buyer_profile.txt_1")}</div>
<span className="absolute -bottom-1 -right-1 bg-surface-container-lowest p-0.5 rounded-full shadow-sm">
<span className="material-symbols-outlined text-secondary-container text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>verified</span>
</span>
</div>
{/* Identity Stack */}
<div className="flex flex-col gap-1">
<div className="flex flex-wrap items-center gap-space-xs">
<h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">{t("pages.buyer_profile.txt_2")}</h1>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">(Mohammad Rafiqul Islam)</span>
</div>
<div className="flex flex-wrap items-center gap-2 text-label-sm font-label-sm">
<span className="inline-flex items-center gap-1 bg-surface-container-low text-primary px-2.5 py-0.5 rounded-full font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {t("pages.buyer_profile.txt_approved_institutional_buyer")}</span>
<span className="inline-flex items-center gap-1 bg-surface-container px-2.5 py-0.5 rounded-full text-on-surface-variant font-medium">
<span className="material-symbols-outlined text-[14px]">tag</span>
              UID: CTG-BYR-4091
            </span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5 pt-0.5">
<span className="material-symbols-outlined text-[15px] text-secondary">location_city</span>
            {t("pages.buyer_profile.txt_chattogram_ccc_node_-")}</p>
</div>
</div>
{/* Live Ledger Status Badges */}
<div className="flex flex-row lg:flex-col items-end justify-between sm:justify-end gap-2 pt-2 lg:pt-0">
<div className="text-right">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase tracking-wider">{t("pages.buyer_profile.txt_5")}</span>
<span className="inline-flex items-center gap-1 text-secondary-container font-headline-sm text-headline-sm font-bold bg-primary px-3 py-1 rounded-lg">
<span className="material-symbols-outlined text-[18px]">verified_user</span>
            {t("pages.buyer_profile.txt_tier-1_verified")}</span>
</div>
<p className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_profile.txt_bst")}</p>
</div>
</div>
</div>
{/* Bento Grid Main Workspace */}
<div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg">
{/* Left Column (8 cols): Primary Configuration Form */}
<div className="xl:col-span-8 flex flex-col gap-space-lg">
{/* Section 1: ব্যক্তিগত ও প্রাতিষ্ঠানিক পরিচিতি (Personal & Corporate Information) */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-2">
<div className="flex items-center gap-space-xs">
<span className="w-1.5 h-5 bg-primary rounded-full"></span>
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.buyer_profile.txt_8")}</h2>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low px-2 py-0.5 rounded">{t("pages.buyer_profile.txt_9")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
{/* Full Name */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.buyer_profile.txt_full_name")}</span>
<span className="text-secondary text-[11px]">{t("pages.buyer_profile.txt_11")}</span>
</label>
<div className="relative">
<input className="w-full bg-surface-container-low text-on-surface px-3 py-2 text-body-md font-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest transition-all" type="text" defaultValue={t("pages.buyer_profile.txt_2")} />
<span className="absolute right-3 top-2.5 material-symbols-outlined text-[18px] text-on-surface-variant pointer-events-none">edit</span>
</div>
</div>
{/* Registered Mobile Number (READ-ONLY) */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.buyer_profile.txt_12")}</span>
<span className="bg-secondary-container/20 text-on-secondary-container font-label-sm text-[10px] px-1.5 py-0.2 rounded font-bold">{t("pages.buyer_profile.txt_13")}</span>
</label>
<div className="relative">
<input className="w-full bg-surface-container text-on-surface-variant px-3 py-2 text-numerical-data font-numerical-data rounded-lg cursor-not-allowed select-none pl-9 font-medium" readOnly type="text" defaultValue="+880 1819-000429" />
<span className="absolute left-2.5 top-2.5 material-symbols-outlined text-[18px] text-on-surface-variant">lock</span>
<span className="absolute right-2 top-2 bg-secondary/10 text-secondary font-label-sm text-[11px] px-2 py-0.5 rounded flex items-center gap-1 font-semibold">
<span className="material-symbols-outlined text-[13px]">verified</span>
                {t("pages.buyer_profile.txt_14")}</span>
</div>
</div>
{/* Official / Corporate Email */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.buyer_profile.txt_15")}</label>
<div className="relative">
<input className="w-full bg-surface-container-low text-on-surface px-3 py-2 text-body-md font-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest transition-all" type="email" defaultValue="rafiqul.islam@example.com" />
<span className="absolute right-3 top-2.5 material-symbols-outlined text-[18px] text-on-surface-variant pointer-events-none">mail</span>
</div>
</div>
{/* NID Number (Masked for audit) */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.buyer_profile.txt_nid")}</span>
<span className="text-on-surface-variant font-label-sm text-[11px]">{t("pages.buyer_profile.txt_17")}</span>
</label>
<div className="relative">
<input className="w-full bg-surface-container text-on-surface-variant px-3 py-2 text-numerical-data font-numerical-data rounded-lg cursor-not-allowed select-none pl-9" readOnly type="text" defaultValue={t("dashboard_extra.extra_51")} />
<span className="absolute left-2.5 top-2.5 material-symbols-outlined text-[18px] text-on-surface-variant">shield</span>
<span className="absolute right-2.5 top-2.5 material-symbols-outlined text-[18px] text-on-surface-variant" title={t("pages.buyer_profile.title_18")}>visibility_off</span>
</div>
</div>
{/* Organization / Business Name */}
<div className="flex flex-col gap-1.5 md:col-span-2">
<label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.buyer_profile.txt_19")}</label>
<input className="w-full bg-surface-container-low text-on-surface px-3 py-2 text-body-md font-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest transition-all" type="text" defaultValue={t("dashboard_extra.extra_52")} />
</div>
{/* Registered Address */}
<div className="flex flex-col gap-1.5 md:col-span-2">
<label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.buyer_profile.txt_20")}</label>
<textarea defaultValue={t("dashboard_extra.extra_53")} className="w-full bg-surface-container-low text-on-surface px-3 py-2 text-body-md font-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest resize-none transition-all" rows={2}></textarea>
</div>
</div>
</div>
{/* Section 2: অগ্রাধিকারপ্রাপ্ত বিনিয়োগ ও ক্রয় প্যারামিটার (Investment Preferences) */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-2">
<div className="flex items-center gap-space-xs">
<span className="w-1.5 h-5 bg-secondary-container rounded-full"></span>
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.buyer_profile.txt_21")}</h2>
</div>
<span className="font-label-sm text-label-sm text-secondary bg-secondary-fixed/50 px-2 py-0.5 rounded font-bold">{t("pages.buyer_profile.txt_22")}</span>
</div>
{/* Preferred Corridors (Multi-select Chips) */}
<div className="flex flex-col gap-2">
<label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between">
<span>{t("pages.buyer_profile.txt_preferred_corridor")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_profile.txt_24")}</span>
</label>
<div className="flex flex-wrap items-center gap-2">
<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md cursor-pointer hover:bg-primary transition-colors">
<span className="material-symbols-outlined text-[16px] text-secondary-container">check_circle</span>
              {t("pages.buyer_profile.txt_agrabad_ca")}<span className="material-symbols-outlined text-[14px] hover:text-error-container">close</span>
</span>
<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md cursor-pointer hover:bg-primary transition-colors">
<span className="material-symbols-outlined text-[16px] text-secondary-container">check_circle</span>
              {t("pages.buyer_profile.txt_nasirabad_ia")}<span className="material-symbols-outlined text-[14px] hover:text-error-container">close</span>
</span>
<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md cursor-pointer hover:bg-primary transition-colors">
<span className="material-symbols-outlined text-[16px] text-secondary-container">check_circle</span>
              {t("pages.buyer_profile.txt_khulshi")}<span className="material-symbols-outlined text-[14px] hover:text-error-container">close</span>
</span>
<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface-variant font-label-md text-label-md cursor-pointer hover:bg-surface-container-high transition-colors">
<span className="material-symbols-outlined text-[16px]">add</span>
              {t("pages.buyer_profile.txt_28")}</span>
<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container text-on-surface-variant font-label-md text-label-md cursor-pointer hover:bg-surface-container-high transition-colors">
<span className="material-symbols-outlined text-[16px]">add</span>
              {t("pages.buyer_profile.txt_29")}</span>
</div>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md pt-1">
{/* Primary Category Interest */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.buyer_profile.txt_30")}</label>
<div className="bg-surface-container-low p-2 rounded-lg flex flex-col gap-1.5">
<label className="flex items-center gap-2 cursor-pointer text-body-md font-body-md">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
<span className="text-on-surface font-medium">{t("pages.buyer_profile.txt_commercial")}</span>
</label>
<label className="flex items-center gap-2 cursor-pointer text-body-md font-body-md">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
<span className="text-on-surface font-medium">{t("pages.buyer_profile.txt_residential")}</span>
</label>
<label className="flex items-center gap-2 cursor-pointer text-body-md font-body-md">
<input className="w-4 h-4 rounded text-primary accent-primary" type="checkbox" />
<span className="text-on-surface-variant">{t("pages.buyer_profile.txt_33")}</span>
</label>
</div>
</div>
{/* Target Investment Bracket */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.buyer_profile.txt_34")}</label>
<div className="bg-surface-container-low p-3 rounded-lg flex flex-col justify-between h-full">
<div>
<span className="font-label-sm text-label-sm text-on-surface-variant block">{t("pages.buyer_profile.txt_35")}</span>
<span className="font-numerical-data text-numerical-data font-bold text-primary block mt-1">{t("pages.buyer_profile.txt_36")}</span>
</div>
<div className="w-full bg-surface-container-highest h-2 rounded-full mt-3 overflow-hidden">
<div className="bg-secondary-container h-full rounded-full w-2/3"></div>
</div>
<span className="font-label-sm text-[11px] text-on-surface-variant block mt-1 text-right">{t("dashboard_extra.extra_54")}</span>
</div>
</div>
{/* Preferred Unit of Measurement */}
<div className="flex flex-col gap-1.5">
<label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.buyer_profile.txt_38")}</label>
<div className="bg-surface-container-low p-2 rounded-lg flex flex-col gap-2">
<label className="flex items-center justify-between p-2 rounded bg-surface-container-lowest cursor-pointer shadow-xs">
<div className="flex items-center gap-2">
<input defaultChecked={true} className="accent-primary" name="land_unit" type="radio" />
<span className="font-label-md text-label-md text-primary font-bold">{t("pages.admin_properties_new.txt_katha")}</span>
</div>
<span className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.buyer_profile.txt_39")}</span>
</label>
<label className="flex items-center justify-between p-2 rounded hover:bg-surface-container cursor-pointer transition-colors">
<div className="flex items-center gap-2">
<input className="accent-primary" name="land_unit" type="radio" />
<span className="font-label-md text-label-md text-on-surface">{t("pages.buyer_profile.txt_decimal")}</span>
</div>
<span className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.buyer_profile.txt_41")}</span>
</label>
<label className="flex items-center justify-between p-2 rounded hover:bg-surface-container cursor-pointer transition-colors">
<div className="flex items-center gap-2">
<input className="accent-primary" name="land_unit" type="radio" />
<span className="font-label-md text-label-md text-on-surface">{t("pages.buyer_profile.txt_ctg_local")}</span>
</div>
<span className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.buyer_profile.txt_43")}</span>
</label>
</div>
</div>
</div>
</div>
{/* Section 3: সিস্টেম ভাষা ও নোটিফিকেশন সেটিংস (Language & Preferences) */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-2">
<div className="flex items-center gap-space-xs">
<span className="w-1.5 h-5 bg-primary rounded-full"></span>
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.buyer_profile.txt_44")}</h2>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_profile.txt_45")}</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
{/* System Language Pills */}
<div className="flex flex-col gap-2">
<label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.buyer_profile.txt_interface_language")}</label>
<div className="grid grid-cols-2 gap-2 bg-surface-container-low p-1.5 rounded-xl">
<button className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-bold shadow-xs" type="button">
<span className="material-symbols-outlined text-[16px] text-secondary-container">check</span>
                {t("pages.buyer_profile.txt_bangla_-")}</button>
<button className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors font-label-md text-label-md" type="button">
                {t("pages.buyer_profile.txt_english")}</button>
</div>
<p className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_profile.txt_49")}</p>
</div>
{/* SMS Alerts & Instant Push Switches */}
<div className="flex flex-col gap-2">
<label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.buyer_profile.txt_50")}</label>
<div className="flex flex-col gap-2.5 bg-surface-container-low p-3 rounded-xl">
{/* Toggle Item 1 */}
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">auto_awesome</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-medium">{t("pages.buyer_profile.txt_51")}</span>
<span className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.buyer_profile.txt_52")}</span>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input defaultChecked={true} className="sr-only peer" type="checkbox" />
<div className="w-9 h-5 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
{/* Toggle Item 2 */}
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">calendar_today</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-medium">{t("pages.buyer_profile.txt_53")}</span>
<span className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.buyer_profile.txt_54")}</span>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input defaultChecked={true} className="sr-only peer" type="checkbox" />
<div className="w-9 h-5 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
{/* Toggle Item 3 */}
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary">gavel</span>
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-medium">{t("pages.buyer_profile.txt_55")}</span>
<span className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.buyer_profile.txt_56")}</span>
</div>
</div>
<label className="relative inline-flex items-center cursor-pointer">
<input defaultChecked={true} className="sr-only peer" type="checkbox" />
<div className="w-9 h-5 bg-outline-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
</label>
</div>
</div>
</div>
</div>
</div>
{/* Action Button Dock */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-md flex flex-wrap items-center justify-between gap-space-md">
<div className="flex items-center gap-2 text-on-surface-variant">
<span className="material-symbols-outlined text-[18px] text-secondary">history</span>
<span className="font-label-sm text-label-sm">{t("pages.buyer_profile.txt_57")}</span>
</div>
<div className="flex items-center gap-space-sm">
<button className="px-space-md py-2.5 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md font-semibold" type="button">
            {t("pages.buyer_profile.txt_reset_changes")}</button>
<button className="px-space-lg py-2.5 rounded-lg bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors font-label-md text-label-md font-bold shadow-sm flex items-center gap-2" type="button">
<span className="material-symbols-outlined text-[18px]">check_circle</span>
            {t("pages.buyer_profile.txt_save_profile_changes")}</button>
</div>
</div>
{/* Personal Media Library */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md">
  <div className="flex items-center gap-space-xs">
    <span className="w-1.5 h-5 bg-primary rounded-full"></span>
    <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
      {lang === "en" ? "My Media Library & Documents" : "আমার মিডিয়া লাইব্রেরি ও ডকুমেন্টস"}
    </h2>
  </div>
  <MediaField
    name="buyer_media_ids"
    labelBn="আপনার আপলোড করা ডকুমেন্ট ও ছবি দেখুন বা নতুন আপলোড করুন"
    labelEn="View Your Uploaded Documents or Upload New Files"
    multiple={true}
  />
</div>
</div>
{/* Right Column (4 cols): Security, Device Sessions & Legal Disclaimer */}
<div className="xl:col-span-4 flex flex-col gap-space-lg">
{/* Section 4: নিরাপত্তা ও প্রমাণীকরণ (Security & Authentication) */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-2">
<div className="flex items-center gap-space-xs">
<span className="w-1.5 h-5 bg-primary rounded-full"></span>
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.buyer_profile.txt_60")}</h2>
</div>
<span className="material-symbols-outlined text-secondary text-[20px]">encrypted</span>
</div>
{/* 6-Digit PIN Status Card */}
<div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<div className="flex items-center gap-2">
<div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center">
<span className="material-symbols-outlined text-[18px]">pin</span>
</div>
<span className="font-label-md text-label-md text-primary font-bold">{t("dashboard_extra.extra_55")}</span>
</div>
<span className="bg-secondary/10 text-secondary font-label-sm text-label-sm font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {t("pages.buyer_profile.txt_61")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant pt-1">
<span>{t("pages.buyer_profile.txt_62")}</span>
<span className="font-numerical-data text-numerical-data font-semibold text-primary">{t("pages.buyer_profile.txt_63")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
<span>{t("pages.buyer_profile.txt_64")}</span>
<span className="text-on-surface font-medium">{t("pages.buyer_profile.txt_65")}</span>
</div>
<button className="mt-2 w-full py-2 bg-primary text-on-primary hover:bg-primary-container transition-colors rounded-lg font-label-md text-label-md font-semibold flex items-center justify-center gap-2" type="button">
<span className="material-symbols-outlined text-[16px] text-secondary-container">lock_reset</span>
            {t("pages.buyer_profile.txt_66")}</button>
</div>
{/* Active Sessions & Device Authorization */}
<div className="flex flex-col gap-space-sm pt-2">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.buyer_profile.txt_67")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.buyer_profile.txt_68")}</span>
</div>
{/* Active Device 1 */}
<div className="p-space-sm rounded-lg bg-surface-container flex items-start gap-space-sm">
<span className="material-symbols-outlined text-primary text-[20px] mt-0.5">desktop_windows</span>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-primary font-bold truncate">Chattogram Desktop Chrome</span>
<span className="bg-secondary-container text-on-secondary-container font-label-sm text-[10px] px-1.5 py-0.2 rounded font-bold">Active Now</span>
</div>
<span className="font-body-sm text-[12px] text-on-surface-variant">{t("pages.buyer_profile.txt_103145xxx42_agrabad_fiber")}</span>
<span className="font-label-sm text-[11px] text-on-surface-variant">{t("pages.buyer_profile.txt_70")}</span>
</div>
</div>
{/* Trust Action */}
<button className="text-error hover:text-on-error-container text-body-sm font-body-sm font-medium flex items-center gap-1.5 py-1 justify-center transition-colors" type="button">
<span className="material-symbols-outlined text-[16px]">logout</span>
            {t("pages.buyer_profile.txt_71")}</button>
</div>
</div>
{/* Institutional Trust & Confidentiality Protocol Footer Banner */}
<div className="bg-primary text-on-primary rounded-xl p-space-lg shadow-sm flex flex-col gap-space-sm relative overflow-hidden">
<div className="absolute -right-6 -bottom-6 w-32 h-32 bg-secondary-container/10 rounded-full blur-xl pointer-events-none"></div>
<div className="flex items-center gap-2 text-secondary-container">
<span className="material-symbols-outlined text-[22px]">policy</span>
<h3 className="font-headline-sm text-headline-sm font-bold">{t("pages.buyer_profile.txt_72")}</h3>
</div>
<p className="font-body-sm text-body-sm text-on-primary-container leading-relaxed">
          {t("pages.buyer_profile.txt_-_--")}</p>
<div className="pt-2 flex flex-col gap-1.5 text-label-sm font-label-sm text-surface-variant">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-secondary-container">check_circle</span>
<span>{t("pages.buyer_profile.txt_-")}</span>
</div>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-secondary-container">check_circle</span>
<span>{t("pages.buyer_profile.txt_74")}</span>
</div>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-secondary-container">check_circle</span>
<span>{t("pages.buyer_profile.txt_75")}</span>
</div>
</div>
<div className="mt-2 pt-space-sm bg-tertiary-container/30 rounded-lg p-2.5 flex items-center justify-between">
<div className="flex flex-col">
<span className="font-label-sm text-[11px] text-on-primary-container">{t("pages.buyer_profile.txt_76")}</span>
<span className="font-numerical-data text-[13px] text-on-primary font-bold">SEC-CTG-2025-09</span>
</div>
<span className="material-symbols-outlined text-[20px] text-secondary-container">security</span>
</div>
</div>
</div>
</div>
</div>
      </div>
    </DashboardShell>
  );
}
