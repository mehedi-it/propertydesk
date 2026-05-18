import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { postPropertyAction } from "@/lib/actions/property";
import { MediaField } from "@/components/common/media-field";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="seller" title="Post Property Land for Development Form">
      <div className="w-full  px-space-lg bg-surface min-h-screen">
        <div className="flex flex-col w-full pb-16">
{/* Top Progress & Meta Bar */}
<div className="w-full bg-surface-container-lowest p-space-md rounded-xl shadow-sm mb-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-xl bg-primary-container text-secondary-fixed flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[28px]">domain_add</span>
</div>
<div>
<div className="flex items-center gap-2">
<span className="bg-secondary/15 text-secondary px-2 py-0.5 rounded text-label-sm font-label-sm tracking-wide">{t("pages.seller_post_development.txt_jv")}</span>
<span className="text-on-surface-variant font-label-sm text-label-sm">{t("pages.seller_post_development.txt_2")}</span>
</div>
<h1 className="text-primary font-headline-md text-headline-md tracking-tight mt-0.5">{t("pages.seller_post_development.txt_3")}</h1>
<p className="text-on-surface-variant font-body-sm text-body-sm">{t("dashboard_extra.extra_96")}</p>
</div>
</div>
<div className="flex flex-col md:items-end justify-center bg-surface-container-low px-space-md py-2 rounded-lg">
<span className="text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">{t("dashboard_extra.extra_97")}</span>
<div className="flex items-center gap-2 mt-0.5">
<span className="w-2 h-2 rounded-full bg-secondary"></span>
<span className="text-primary font-numerical-data text-numerical-data font-bold">JV-CTG-2025-DEV91</span>
<button className="text-outline hover:text-primary transition-colors p-1" title={t("pages.seller_post_development.title_5")} type="button">
<span className="material-symbols-outlined text-[16px]">content_copy</span>
</button>
</div>
</div>
</div>
{/* Mandatory Security Strip */}
<div className="bg-primary text-on-primary rounded-xl p-space-md mb-space-lg shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container-lowest/10 flex items-center justify-center text-secondary-fixed shrink-0">
<span className="material-symbols-outlined text-[24px]">verified_user</span>
</div>
<div>
<div className="font-label-lg text-label-lg text-secondary-fixed">{t("pages.seller_post_development.txt_6")}</div>
<div className="font-body-sm text-body-sm text-primary-fixed-dim">{t("pages.seller_post_development.txt_rehab_cda")}</div>
</div>
</div>
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-lowest/15 text-on-primary rounded-full text-label-sm font-label-sm shrink-0">
<span className="material-symbols-outlined text-[15px]">lock</span>
      {t("pages.seller_post_development.txt_--")}</span>
</div>
{/* Form Workflow Layout: 8-col Main Fields + 4-col Financial & Summary Panel */}
<form action={postPropertyAction} className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg" id="jv-listing-form">
<input type="hidden" name="category" value="development-land" />
<input type="hidden" name="purpose" value="development" />
<input type="hidden" name="division" value="Chattogram" />
<input type="hidden" name="district" value="Chattogram" />
<input type="hidden" name="upazila" value="Khulshi" />
<input type="hidden" name="area" value="South Khulshi" />
<input type="hidden" name="size_value" value="12" />
<input type="hidden" name="size_unit" value="katha" />
<input type="hidden" name="asking_price" value="50000000" />
{/* LEFT COLUMN: Main Form Sections (8 Cols) */}
<div className="lg:col-span-8 flex flex-col gap-space-lg">
{/* 1. প্রজেক্ট পরিচিতি ও অবস্থান */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-2">
<span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center font-numerical-data text-label-lg text-primary">{t("pages.about.txt_20")}</span>
<h2 className="text-primary font-headline-sm text-headline-sm">{t("pages.seller_post_development.txt_9")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">Project Identity &amp; Location</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.agent_submit.txt_57")}<span className="text-error">*</span></label>
<input className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-body-md text-body-md cursor-not-allowed outline-none" readOnly type="text" defaultValue={t("dashboard_extra.extra_98")} />
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_10")}<span className="text-error">*</span></label>
<select className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest">
<option>{t("pages.seller_post_development.txt_nasirabad_panchlaish")}</option>
<option>{t("pages.seller_post_apartment.txt_khulshi")}</option>
<option>{t("pages.buyer_requirements_new.txt_agrabad_ca")}</option>
<option>{t("pages.seller_post_development.txt_mehedibag")}</option>
</select>
</div>
<div className="md:col-span-2 flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_13")}<span className="text-error">*</span></label>
<input className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest" type="text" defaultValue={t("dashboard_extra.extra_99")} />
<span className="text-outline text-label-sm font-label-sm">{t("pages.seller_post_development.txt_14")}</span>
</div>
{/* Secret Admin Identifiers with Lock Indicators */}
<div className="p-space-md bg-surface-container-low rounded-lg md:col-span-2">
<div className="flex items-center gap-1.5 mb-space-sm text-error font-label-md text-label-md">
<span className="material-symbols-outlined text-[16px]">visibility_off</span>
              {t("pages.seller_post_development.txt_internal_audit_vault")}</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-1">
<label className="text-on-surface font-label-sm text-label-sm">{t("pages.seller_post_development.txt_16")}</label>
<div className="flex items-center bg-surface-container-lowest rounded px-space-sm py-2">
<span className="material-symbols-outlined text-outline text-[18px] mr-2">verified</span>
<input className="w-full bg-transparent text-primary font-body-md text-body-md outline-none" type="text" defaultValue={t("dashboard_extra.extra_100")} />
</div>
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface font-label-sm text-label-sm">{t("pages.seller_post_development.txt_17")}</label>
<div className="flex items-center bg-surface-container-lowest rounded px-space-sm py-2">
<span className="material-symbols-outlined text-outline text-[18px] mr-2">lock</span>
<input className="w-full bg-transparent text-primary font-body-md text-body-md outline-none" type="text" defaultValue={t("dashboard_extra.extra_101")} />
</div>
</div>
</div>
</div>
</div>
</section>
{/* 2. জমির আকার, রোড ও ফ্রন্টেজ */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-2">
<span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center font-numerical-data text-label-lg text-primary">{t("pages.about.txt_23")}</span>
<h2 className="text-primary font-headline-sm text-headline-sm">{t("pages.seller_post_development.txt_18")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">Land Size &amp; Frontage</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_19")}<span className="text-error">*</span></label>
<div className="flex items-center bg-surface-container-low rounded">
<input className="w-full bg-transparent px-space-sm py-2 text-primary font-numerical-data text-numerical-data outline-none" id="input-katha" step="0.1" type="number" defaultValue="16.0" />
<span className="px-space-sm text-on-surface-variant font-label-md text-label-md shrink-0">{t("units.katha")}</span>
</div>
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_20")}</label>
<input className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-numerical-data text-numerical-data outline-none cursor-not-allowed" id="display-decimal" readOnly type="text" defaultValue={t("dashboard_extra.extra_102")} />
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_sft")}</label>
<input className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-numerical-data text-numerical-data outline-none cursor-not-allowed" id="display-sft" readOnly type="text" defaultValue={t("dashboard_extra.extra_103")} />
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_22")}<span className="text-error">*</span></label>
<div className="flex items-center bg-surface-container-low rounded">
<input className="w-full bg-transparent px-space-sm py-2 text-primary font-numerical-data text-numerical-data outline-none" type="number" defaultValue="60" />
<span className="px-space-sm text-on-surface-variant font-label-md text-label-md shrink-0">{t("pages.seller_post_development.txt_23")}</span>
</div>
<span className="text-secondary font-label-sm text-label-sm">{t("pages.seller_post_development.txt_far")}</span>
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_frontage")}</label>
<div className="flex items-center bg-surface-container-low rounded">
<input className="w-full bg-transparent px-space-sm py-2 text-primary font-numerical-data text-numerical-data outline-none" type="number" defaultValue="80" />
<span className="px-space-sm text-on-surface-variant font-label-md text-label-md shrink-0">{t("pages.seller_post_development.txt_26")}</span>
</div>
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_facing")}</label>
<select className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-body-md text-body-md outline-none">
<option>{t("pages.developer_requirements_new.txt_-_north-east_facing")}</option>
<option>{t("pages.developer_requirements_new.txt_south_facing")}</option>
<option>{t("pages.seller_post_development.txt_east_facing")}</option>
<option>{t("pages.seller_post_development.txt_north_facing")}</option>
</select>
</div>
</div>
{/* Corner Plot & Topography Badges */}
<div className="mt-space-md pt-space-md bg-surface-container-low p-space-md rounded-lg flex flex-col md:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<label className="flex items-center gap-2 cursor-pointer">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0" type="checkbox" />
<span className="font-label-lg text-label-lg text-primary">{t("pages.buyer_requirements_new.txt_corner_plot")}</span>
</label>
<span className="bg-surface-container-highest px-2 py-0.5 rounded text-label-sm font-label-sm text-on-surface">{t("pages.seller_post_development.txt_30")}</span>
</div>
<div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-[18px] text-secondary">check_circle</span>
<span>{t("pages.seller_post_development.txt_31")}</span>
</div>
</div>
</section>
{/* 3. আইনি ও মালিকানা স্ট্যাটাস */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-2">
<span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center font-numerical-data text-label-lg text-primary">{t("pages.agent_submit.txt_10")}</span>
<h2 className="text-primary font-headline-sm text-headline-sm">{t("pages.seller_post_development.txt_32")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">Ownership &amp; Legal Verification</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_33")}<span className="text-error">*</span></label>
<select className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-body-md text-body-md outline-none">
<option>{t("dashboard_extra.extra_104")}</option>
<option>{t("pages.seller_post_development.txt_34")}</option>
<option>{t("pages.seller_post_development.txt_35")}</option>
</select>
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_36")}<span className="text-error">*</span></label>
<input className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-body-md text-body-md outline-none" type="text" defaultValue={t("dashboard_extra.extra_105")} />
</div>
<div className="md:col-span-2 flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_37")}</label>
<div className="p-space-sm bg-surface-container-low rounded-lg flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[20px]">format_image_left</span>
<span className="text-primary font-label-md text-label-md">{t("pages.seller_post_development.txt_38")}</span>
</div>
</div>
</div>
</section>
{/* 4. প্রস্তাবিত উন্নয়ন রেশিও ও আর্থিক শর্তাবলী */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-2">
<span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center font-numerical-data text-label-lg text-primary">{t("pages.agent_submit.txt_12")}</span>
<h2 className="text-primary font-headline-sm text-headline-sm">{t("pages.seller_post_development.txt_39")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">JV Ratio &amp; Financial Terms</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_40")}<span className="text-error">*</span></label>
<select className="w-full bg-surface-container-low px-space-sm py-2 rounded text-primary font-numerical-data text-numerical-data outline-none" id="ratio-select">
<option value="50:50">{t("pages.developer_requirements_new.txt_50_landowner_50_developer")}</option>
<option value="48:52">{t("pages.seller_post_development.txt_48_landowner_52_developer")}</option>
<option value="45:55">{t("pages.developer_requirements_new.txt_45_landowner_55_developer")}</option>
<option value="40:60">{t("pages.seller_post_development.txt_40_landowner_60_developer")}</option>
</select>
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_-_signing_money")}<span className="text-error">*</span></label>
<div className="flex items-center bg-surface-container-low rounded">
<select className="w-full bg-transparent px-space-sm py-2 text-on-surface font-body-md text-body-md outline-none">
<option>{t("dashboard_extra.extra_106")}</option>
<option>{t("pages.seller_post_development.txt_negotiable")}</option>
<option>{t("dashboard_extra.extra_107")}</option>
</select>
</div>
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_-_bdt")}<span className="text-error">*</span></label>
<div className="flex items-center bg-surface-container-low rounded">
<span className="px-space-sm text-on-surface-variant font-bold">{t("pages.admin_deals.txt_6")}</span>
<input className="w-full bg-transparent px-space-sm py-2 text-primary font-numerical-data text-numerical-data outline-none" id="input-sign-per-katha" type="number" defaultValue="1500000" />
<span className="px-space-sm text-on-surface-variant font-label-sm text-label-sm shrink-0">{t("pages.developer_requirements_new.txt_70")}</span>
</div>
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("dashboard_extra.extra_108")}</label>
<input className="w-full bg-surface-container px-space-sm py-2 rounded text-secondary font-numerical-data text-numerical-data font-bold outline-none cursor-not-allowed" id="display-total-sign" readOnly type="text" defaultValue={t("dashboard_extra.extra_109")} />
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_46")}</label>
<input className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-body-md text-body-md outline-none" type="text" defaultValue={t("dashboard_extra.extra_110")} />
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_47")}</label>
<input className="w-full bg-surface-container-low px-space-sm py-2 rounded text-on-surface font-body-md text-body-md outline-none" type="text" defaultValue={t("dashboard_extra.extra_111")} />
</div>
</div>
</section>
{/* 5. ডেভেলপার পছন্দ ও বিশেষ শর্ত */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-2">
<span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center font-numerical-data text-label-lg text-primary">{t("pages.agent_submit.txt_14")}</span>
<h2 className="text-primary font-headline-sm text-headline-sm">{t("pages.seller_post_development.txt_48")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">Developer Preferences</span>
</div>
<div className="flex flex-col gap-space-md">
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_rehab_amp_cda")}</label>
<div className="flex flex-wrap gap-2 pt-1">
<span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded-lg text-label-md font-label-md">
<span className="material-symbols-outlined text-[16px]">apartment</span>
                EPIC Properties Ltd.
              </span>
<span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded-lg text-label-md font-label-md">
<span className="material-symbols-outlined text-[16px]">apartment</span>
                bti (Building Technology &amp; Ideas)
              </span>
<span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded-lg text-label-md font-label-md">
<span className="material-symbols-outlined text-[16px]">apartment</span>
                CPDL
              </span>
<span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-on-primary rounded-lg text-label-md font-label-md">
<span className="material-symbols-outlined text-[16px]">apartment</span>
                {t("pages.seller_post_development.txt_sanmar_properties")}</span>
</div>
<span className="text-on-surface-variant font-label-sm text-label-sm mt-1">{t("dashboard_extra.extra_112")}</span>
</div>
<div className="flex flex-col gap-1">
<label className="text-on-surface-variant font-label-md text-label-md">{t("pages.seller_post_development.txt_custom_specifications")}</label>
<textarea defaultValue={t("dashboard_extra.extra_113")} className="w-full bg-surface-container-low p-space-sm rounded text-on-surface font-body-md text-body-md outline-none focus:bg-surface-container-lowest" rows={3}></textarea>
</div>
</div>
</section>
{/* 6. ছবি ও দলিল আপলোডার (Admin Only Notice) */}
<section className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-2">
<span className="w-7 h-7 rounded-lg bg-surface-container flex items-center justify-center font-numerical-data text-label-lg text-primary">{t("pages.agent_submit.txt_16")}</span>
<h2 className="text-primary font-headline-sm text-headline-sm">{t("pages.seller_post_development.txt_52")}</h2>
</div>
<span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">Strict Admin Vault</span>
</div>
{/* MANDATORY VERBATIM NOTICE */}
<div className="bg-error-container text-on-error-container p-space-md rounded-lg flex items-start gap-space-sm mb-space-lg">
<span className="material-symbols-outlined text-[24px] text-error shrink-0">info</span>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg">{t("pages.seller_post_building.txt_photos_are_visible_only_to_adm")}</span>
<span className="font-body-sm text-body-sm mt-0.5">{t("pages.seller_post_development.txt_propertydesk-")}</span>
</div>
</div>
{/* Upload Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
{/* Land Photos (Admin Eyes Only) */}
<div className="flex flex-col gap-space-sm">
<span className="text-primary font-label-lg text-label-lg flex items-center gap-2">
<span className="material-symbols-outlined text-[20px]">photo_camera</span>
              {t("pages.seller_post_development.txt_54")}</span>
<div className="grid grid-cols-3 gap-2">
<div className="relative rounded-lg overflow-hidden h-24 bg-surface-container-high group">

<div className="absolute inset-0 bg-primary/40 flex items-center justify-center text-on-primary text-label-sm font-label-sm">{t("pages.seller_post_development.txt_55")}</div>
</div>
<div className="relative rounded-lg overflow-hidden h-24 bg-surface-container-high group">

<div className="absolute inset-0 bg-primary/40 flex items-center justify-center text-on-primary text-label-sm font-label-sm">{t("pages.seller_post_development.txt_56")}</div>
</div>
<div className="col-span-3 mt-2">
  <MediaField
    name="media_ids"
    labelBn="জমির ছবি ও নকশা নির্বাচন বা আপলোড করুন"
    labelEn="Select or Upload Land Photos & Plans"
    multiple={true}
  />
</div>
</div>
</div>
{/* Documents Vault */}
<div className="flex flex-col gap-space-sm">
<span className="text-primary font-label-lg text-label-lg flex items-center gap-2">
<span className="material-symbols-outlined text-[20px]">folder_special</span>
              {t("pages.seller_post_development.txt_pdfjpg")}</span>
<div className="flex flex-col gap-2">
<div className="flex items-center justify-between p-2 bg-surface-container-low rounded-lg">
<div className="flex items-center gap-2 min-w-0">
<span className="material-symbols-outlined text-secondary text-[22px]">description</span>
<div className="truncate">
<div className="text-primary font-label-sm text-label-sm truncate">{t("dashboard_extra.extra_114")}</div>
<div className="text-on-surface-variant font-label-sm text-label-sm">{t("dashboard_extra.extra_115")}</div>
</div>
</div>
<span className="text-label-sm font-label-sm text-secondary bg-secondary-fixed/30 px-2 py-0.5 rounded shrink-0">{t("property.verified")}</span>
</div>
<div className="flex items-center justify-between p-2 bg-surface-container-low rounded-lg">
<div className="flex items-center gap-2 min-w-0">
<span className="material-symbols-outlined text-secondary text-[22px]">description</span>
<div className="truncate">
<div className="text-primary font-label-sm text-label-sm truncate">{t("pages.seller_post_development.txt_____pdf")}</div>
<div className="text-on-surface-variant font-label-sm text-label-sm">{t("pages.seller_post_development.txt_mb")}</div>
</div>
</div>
<span className="text-label-sm font-label-sm text-secondary bg-secondary-fixed/30 px-2 py-0.5 rounded shrink-0">{t("property.verified")}</span>
</div>
<label className="p-2 rounded-lg bg-surface-container-low hover:bg-surface-container flex items-center justify-center gap-2 cursor-pointer text-primary font-label-sm text-label-sm transition-colors">
<span className="material-symbols-outlined text-[18px]">upload_file</span>
<span>{t("pages.seller_post_development.txt_61")}</span>
<input className="hidden" type="file" />
</label>
</div>
</div>
</div>
</section>
</div>
{/* RIGHT COLUMN: Analytics, Matching Logic & Actions (4 Cols) */}
<div className="lg:col-span-4 flex flex-col gap-space-lg">
{/* JV Deal Summary KPI Board */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between">
<span className="text-primary font-headline-sm text-headline-sm">{t("pages.seller_post_development.txt_62")}</span>
<span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container rounded font-label-sm text-label-sm">{t("pages.seller_post_development.txt_63")}</span>
</div>
<div className="space-y-3 pt-1">
<div className="flex items-center justify-between text-body-sm font-body-sm pb-2 bg-surface-container-low p-space-sm rounded-lg">
<span className="text-on-surface-variant">{t("pages.seller_post_development.txt_64")}</span>
<span className="text-primary font-numerical-data text-numerical-data font-bold">{t("pages.developer_progress.txt_74")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm pb-2 bg-surface-container-low p-space-sm rounded-lg">
<span className="text-on-surface-variant">{t("pages.seller_post_development.txt_65")}</span>
<span className="text-primary font-numerical-data text-numerical-data font-bold">{t("pages.seller_post_development.txt_66")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm pb-2 bg-surface-container-low p-space-sm rounded-lg">
<span className="text-on-surface-variant">{t("dashboard_extra.extra_116")}</span>
<span className="text-primary font-numerical-data text-numerical-data font-bold">{t("pages.seller_post_development.txt_67")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm pb-2 bg-surface-container-low p-space-sm rounded-lg">
<span className="text-on-surface-variant">{t("dashboard_extra.extra_117")}</span>
<span className="text-secondary font-numerical-data text-numerical-data font-bold">{t("pages.seller_post_development.txt_68")}</span>
</div>
</div>
{/* Inline Visual: Share Distribution Graph */}
<div className="mt-2 bg-surface-container-low p-space-md rounded-lg flex flex-col gap-2">
<div className="flex items-center justify-between text-label-sm font-label-sm">
<span className="text-primary font-bold">{t("pages.seller_post_development.txt_69")}</span>
<span className="text-outline">{t("pages.seller_post_development.txt_70")}</span>
</div>
<div className="w-full h-3 bg-surface-container rounded-full overflow-hidden flex">
<div className="w-1/2 h-full bg-secondary"></div>
<div className="w-1/2 h-full bg-primary"></div>
</div>
<div className="flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant mt-1">
<span>{t("pages.seller_post_development.txt_71")}</span>
<span>{t("pages.seller_post_development.txt_cda")}</span>
</div>
</div>
{/* Matched Developer Tier */}
<div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-2">
<div className="flex items-center gap-1.5 text-primary font-label-sm text-label-sm">
<span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
<span>{t("pages.seller_post_development.txt_73")}</span>
</div>
<p className="text-on-surface-variant font-body-sm text-body-sm">
            {t("pages.seller_post_development.txt_74")}</p>
</div>
</div>
{/* Institutional Safety Card */}
<div className="bg-primary-container text-on-primary rounded-xl p-space-lg shadow-sm flex flex-col gap-space-sm">
<div className="flex items-center gap-2 text-secondary-fixed">
<span className="material-symbols-outlined text-[22px]">policy</span>
<h3 className="font-headline-sm text-headline-sm">{t("pages.seller_post_development.txt_75")}</h3>
</div>
<p className="font-body-sm text-body-sm text-primary-fixed-dim">
          {t("pages.seller_post_development.txt_76")}</p>
<div className="flex items-center gap-2 pt-2 text-label-sm font-label-sm text-tertiary-fixed-dim">
<span className="material-symbols-outlined text-[16px]">call</span>
<span>{t("dashboard_extra.extra_118")}</span>
</div>
</div>
{/* Action Panel: Draft & Submit */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md sticky top-20">
<button className="w-full bg-primary hover:bg-primary-container text-on-primary py-3 px-space-md rounded-lg font-label-lg text-label-lg transition-colors shadow-sm flex items-center justify-center gap-2" type="submit">
<span className="material-symbols-outlined text-[20px]">send</span>
<span>{t("pages.agent_submit.txt_submit_for_approval")}</span>
</button>
<button className="w-full bg-surface-container hover:bg-surface-container-high text-primary py-2.5 px-space-md rounded-lg font-label-lg text-label-lg transition-colors flex items-center justify-center gap-2" type="button">
<span className="material-symbols-outlined text-[18px]">drafts</span>
<span>{t("pages.seller_post_development.txt_save_draft")}</span>
</button>
<div className="flex items-center justify-center gap-1.5 text-outline text-label-sm font-label-sm text-center">
<span className="material-symbols-outlined text-[14px]">lock_reset</span>
<span>{t("pages.seller_post_development.txt_78")}</span>
</div>
</div>
</div>
</form>
{/* Success / Draft Notification Modal (Hidden by Default) */}
<div className="fixed inset-0 bg-primary/50 backdrop-blur-sm hidden z-50 flex items-center justify-center p-4" id="modal-container">
<div className="bg-surface-container-lowest rounded-xl max-w-md w-full p-space-lg shadow-xl flex flex-col items-center text-center">
<div className="w-14 h-14 rounded-full bg-secondary-container/20 text-secondary flex items-center justify-center mb-space-md">
<span className="material-symbols-outlined text-[36px]">check_circle</span>
</div>
<h3 className="text-primary font-headline-md text-headline-md" id="modal-title">{t("pages.seller_post_development.txt_79")}</h3>
<p className="text-on-surface-variant font-body-md text-body-md mt-2 mb-space-lg" id="modal-desc">
        {t("pages.seller_post_development.txt_80")}<strong>JV-CTG-2025-DEV91</strong> {t("pages.seller_post_development.txt_-")}</p>
<button className="w-full bg-primary text-on-primary py-2.5 rounded-lg font-label-lg text-label-lg" type="button">
        {t("pages.seller_post_development.txt_81")}</button>
</div>
</div>
</div>

      </div>
    </DashboardShell>
  );
}
