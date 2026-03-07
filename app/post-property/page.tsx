import { getLang, getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { getContent } from "@/lib/content/service";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { AdminPencilLink } from "@/components/content/admin-pencil-link";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: lang === "en" ? "Post Property - PropertyDesk" : "প্রপার্টি পোস্ট করুন - PropertyDesk",
    description: lang === "en" ? "Post your property for safe, fiduciary-verified sale in Chattogram." : "আপনার জমি, ফ্ল্যাট বা বাণিজ্যিক প্রপার্টি অ্যাডমিন অনুমোদনের মাধ্যমে নিরাপদ বিক্রয়ের জন্য পোস্ট করুন।",
  };
}

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const [contact, heroTitle, heroSubtitle] = await Promise.all([
    getContactSettings(),
    getContent("post_property_hero_title", lang),
    getContent("post_property_hero_subtitle", lang),
  ]);
  const whatsappUrl = buildWhatsAppLink(
    contact.whatsapp_number,
    "I want to post a property with your assistance"
  );

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full  bg-surface">
        <div className="flex flex-col w-full">
{/* BREADCRUMB & METADATA RIBBON */}
<section className="w-full bg-surface-container-low py-space-sm px-margin-mobile lg:px-margin">
<div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-space-sm">
<nav className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
<Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
<span className="material-symbols-outlined text-[16px]">home</span>
<span>{t("nav.home")}</span>
</Link><span className="material-symbols-outlined text-[14px] text-outline">chevron_right</span>
<span className="text-primary font-semibold">{t("pages.post_property.txt_post_a_property_guide")}</span>
</nav>
<div className="flex items-center gap-space-sm font-label-sm text-label-sm text-on-surface-variant bg-surface-container-lowest px-space-md py-1 rounded shadow-sm">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span>
<span className="text-primary font-semibold">{t("pages.post_property.txt_3")}</span>
<span className="text-outline-variant">|</span>
<span>Dag &amp; Deed Protocol v3.2</span>
</div>
</div>
</section>
{/* HERO EDITORIAL & ENTITY TARGETING */}
<section className="w-full py-space-xl px-margin-mobile lg:px-margin bg-surface">
<div className="max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-gutter items-center">
<div className="xl:col-span-8 flex flex-col gap-space-md">
<div className="inline-flex items-center gap-space-xs px-space-sm py-1 bg-surface-container rounded font-label-sm text-label-sm text-secondary tracking-wider uppercase font-bold w-fit">
<span className="material-symbols-outlined text-[15px] text-secondary">verified_user</span>
<span>{t("pages.post_property.txt_fiduciary_grade_privacy")}</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight flex items-center flex-wrap gap-2">
  <span>{heroTitle}</span>
  <AdminPencilLink contentKey="post_property_hero_title" page="post-property" />
</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
  {heroSubtitle}
  <AdminPencilLink contentKey="post_property_hero_subtitle" page="post-property" />
</p>
{/* WHO CAN POST BADGES */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-sm">
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex items-start gap-space-sm">
<div className="w-10 h-10 rounded bg-primary-container text-secondary-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">person_check</span>
</div>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary font-bold">{t("pages.post_property.txt_direct_owners")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_6")}</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex items-start gap-space-sm">
<div className="w-10 h-10 rounded bg-surface-container-high text-primary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[20px]">badge</span>
</div>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary font-bold">{t("pages.post_property.txt_institutional_agents")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_epic_bti_cpdl_--")}</span>
</div>
</div>
</div>
</div>
{/* METRIC / COMPLIANCE RADAR CARD */}
<div className="xl:col-span-4 bg-primary-container text-on-primary p-space-lg rounded shadow-md relative overflow-hidden flex flex-col justify-between">
<div className="flex items-center justify-between pb-space-md">
<span className="font-label-sm text-label-sm text-secondary-container uppercase tracking-wider font-bold">{t("pages.post_property.txt_9")}</span>
<span className="material-symbols-outlined text-secondary-container">shield_with_heart</span>
</div>
<div className="flex flex-col gap-space-md my-space-sm">
<div className="flex justify-between items-baseline">
<span className="font-body-sm text-body-sm text-surface-container-high">{t("pages.post_property.txt_10")}</span>
<span className="font-headline-lg text-headline-lg text-secondary-container font-bold">{t("pages.post_property.txt_11")}</span>
</div>
<div className="w-full bg-primary h-1.5 rounded-full overflow-hidden">
<div className="bg-secondary-container h-full w-[84%]"></div>
</div>
<div className="flex justify-between items-baseline">
<span className="font-body-sm text-body-sm text-surface-container-high">{t("pages.post_property.txt_12")}</span>
<span className="font-headline-lg text-headline-lg text-on-primary font-bold">{t("pages.post_property.txt_13")}</span>
</div>
<div className="w-full bg-primary h-1.5 rounded-full overflow-hidden">
<div className="bg-secondary-container h-full w-full"></div>
</div>
</div>
<div className="bg-primary/60 p-space-sm rounded mt-space-sm text-on-primary-container font-label-sm text-label-sm flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-secondary-container">info</span>
<span>{t("pages.post_property.txt_14")}</span>
</div>
</div>
</div>
</section>
{/* 5 STEPS VISUAL ARCHITECTURE */}
<section className="w-full py-space-xl px-margin-mobile lg:px-margin bg-surface-container-low">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col gap-space-xs">
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">{t("pages.post_property.txt_step-by-step_procedure")}</span>
<h2 className="font-headline-xl text-headline-xl text-primary font-bold">{t("pages.post_property.txt_16")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
          {t("dashboard_extra.extra_1")}</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-md">
{/* Step 1 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between gap-space-md relative group hover:shadow-md transition-shadow">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-lg text-headline-lg font-bold text-outline-variant group-hover:text-secondary transition-colors">{t("pages.buyer.txt_13")}</span>
<span className="w-9 h-9 rounded bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">how_to_reg</span>
</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_18")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.post_property.txt_nid")}</p>
</div>
<span className="font-label-sm text-label-sm text-secondary font-semibold uppercase">{t("pages.post_property.txt_20")}</span>
</div>
{/* Step 2 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between gap-space-md relative group hover:shadow-md transition-shadow">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-lg text-headline-lg font-bold text-outline-variant group-hover:text-secondary transition-colors">{t("pages.agent.txt_25")}</span>
<span className="w-9 h-9 rounded bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">sms</span>
</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_21")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("dashboard_extra.extra_2")}</p>
</div>
<span className="font-label-sm text-label-sm text-secondary font-semibold uppercase">SMS OTP Auth →</span>
</div>
{/* Step 3 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between gap-space-md relative group hover:shadow-md transition-shadow">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-lg text-headline-lg font-bold text-outline-variant group-hover:text-secondary transition-colors">{t("pages.admin.txt_39")}</span>
<span className="w-9 h-9 rounded bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">cloud_upload</span>
</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_23")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.post_property.txt_24")}</p>
</div>
<span className="font-label-sm text-label-sm text-secondary font-semibold uppercase">{t("pages.post_property.txt_25")}</span>
</div>
{/* Step 4 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between gap-space-md relative group hover:shadow-md transition-shadow">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-lg text-headline-lg font-bold text-outline-variant group-hover:text-secondary transition-colors">{t("pages.buyer.txt_16")}</span>
<span className="w-9 h-9 rounded bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[20px]">fact_check</span>
</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_26")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("dashboard_extra.extra_3")}</p>
</div>
<span className="font-label-sm text-label-sm text-secondary font-semibold uppercase">{t("pages.post_property.txt_28")}</span>
</div>
{/* Step 5 */}
<div className="bg-primary-container text-on-primary p-space-md rounded shadow-sm flex flex-col justify-between gap-space-md relative group">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-lg text-headline-lg font-bold text-secondary-container">{t("pages.admin.txt_37")}</span>
<span className="w-9 h-9 rounded bg-primary flex items-center justify-center text-secondary-container">
<span className="material-symbols-outlined text-[20px]">verified</span>
</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-primary font-bold">{t("dashboard_extra.extra_4")}</h3>
<p className="font-body-sm text-body-sm text-surface-container-high">
              {t("pages.post_property.txt_29")}</p>
</div>
<span className="font-label-sm text-label-sm text-secondary-container font-semibold uppercase">{t("pages.post_property.txt_live")}</span>
</div>
</div>
</div>
</section>
{/* PRIVACY VS PUBLIC MATRIX (WHAT STAYS PRIVATE VS WHAT IS SHOWN) */}
<section className="w-full py-space-xl px-margin-mobile lg:px-margin bg-surface">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col gap-space-xs text-center items-center">
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">{t("pages.post_property.txt_privacy_architecture")}</span>
<h2 className="font-headline-xl text-headline-xl text-primary font-bold">{t("pages.post_property.txt_32")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
          {t("dashboard_extra.extra_5")}</p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
{/* Strictly Private Card */}
<div className="bg-surface-container-lowest rounded shadow-sm p-space-lg flex flex-col gap-space-md relative overflow-hidden">
<div className="flex items-center justify-between pb-space-sm bg-surface-container-low -mx-space-lg -mt-space-lg px-space-lg pt-space-lg">
<div className="flex items-center gap-space-sm">
<span className="w-8 h-8 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
<span className="material-symbols-outlined text-[18px]">lock</span>
</span>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_admin_only")}</h3>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.post_property.txt_34")}</span>
</div>
</div>
<span className="px-space-xs py-0.5 bg-error text-on-error rounded font-label-sm text-label-sm font-bold uppercase">Restricted</span>
</div>
<div className="flex flex-col gap-space-sm pt-space-xs">
<div className="flex items-start gap-space-sm p-space-sm rounded bg-surface-container-low">
<span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">cancel</span>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary">{t("pages.post_property.txt_35")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_36")}</span>
</div>
</div>
<div className="flex items-start gap-space-sm p-space-sm rounded bg-surface-container-low">
<span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">cancel</span>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary">{t("pages.post_property.txt_37")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_38")}</span>
</div>
</div>
<div className="flex items-start gap-space-sm p-space-sm rounded bg-surface-container-low">
<span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">cancel</span>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary">{t("pages.post_property.txt_39")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_40")}</span>
</div>
</div>
<div className="flex items-start gap-space-sm p-space-sm rounded bg-surface-container-low">
<span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">cancel</span>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary">{t("pages.post_property.txt_owner_floor_price")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_42")}</span>
</div>
</div>
</div>
</div>
{/* Publicly Visible Card */}
<div className="bg-surface-container-lowest rounded shadow-sm p-space-lg flex flex-col gap-space-md relative overflow-hidden">
<div className="flex items-center justify-between pb-space-sm bg-surface-container-low -mx-space-lg -mt-space-lg px-space-lg pt-space-lg">
<div className="flex items-center gap-space-sm">
<span className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
<span className="material-symbols-outlined text-[18px]">public</span>
</span>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_public_metadata")}</h3>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("dashboard_extra.extra_6")}</span>
</div>
</div>
<span className="px-space-xs py-0.5 bg-primary text-on-primary rounded font-label-sm text-label-sm font-bold uppercase">Audit Verified</span>
</div>
<div className="flex flex-col gap-space-sm pt-space-xs">
<div className="flex items-start gap-space-sm p-space-sm rounded bg-surface-container">
<span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">check_circle</span>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary">{t("pages.post_property.txt_system_code")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_45")}<code className="font-numerical-data text-numerical-data bg-surface-container-lowest px-1 rounded">PROP-CTG-2041</code> {t("pages.post_property.txt_46")}</span>
</div>
</div>
<div className="flex items-start gap-space-sm p-space-sm rounded bg-surface-container">
<span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">check_circle</span>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary">{t("pages.post_property.txt_47")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_48")}</span>
</div>
</div>
<div className="flex items-start gap-space-sm p-space-sm rounded bg-surface-container">
<span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">check_circle</span>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary">{t("pages.post_property.txt_orientation")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_7")}</span>
</div>
</div>
<div className="flex items-start gap-space-sm p-space-sm rounded bg-surface-container">
<span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">check_circle</span>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary">{t("pages.post_property.txt_50")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_asking_rate_propertydesk")}</span>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
{/* REQUIRED INFORMATION CHECKLIST & DOCUMENT SPECIFICATION */}
<section className="w-full py-space-xl px-margin-mobile lg:px-margin bg-surface-container-low">
<div className="max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-gutter items-start">
<div className="xl:col-span-5 flex flex-col gap-space-md">
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">{t("pages.post_property.txt_audit_ready_checklist")}</span>
<h2 className="font-headline-xl text-headline-xl text-primary font-bold">{t("pages.post_property.txt_53")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
          {t("pages.post_property.txt_54")}</p>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex items-center gap-space-md">
<div className="w-12 h-12 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[24px]">verified</span>
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_55")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_property.txt_56")}</span>
</div>
</div>
</div>
<div className="xl:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-space-md">
{/* Item 1 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center gap-space-xs text-primary font-bold font-label-lg text-label-lg">
<span className="material-symbols-outlined text-secondary text-[20px]">description</span>
<span>{t("pages.post_property.txt_57")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            {t("pages.post_property.txt_-_mutation")}</p>
<span className="font-label-sm text-label-sm text-outline font-semibold mt-space-xs">{t("pages.post_property.txt_pdf_jpeg")}</span>
</div>
{/* Item 2 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center gap-space-xs text-primary font-bold font-label-lg text-label-lg">
<span className="material-symbols-outlined text-secondary text-[20px]">straighten</span>
<span>{t("pages.post_property.txt_60")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            {t("pages.post_property.txt_61")}</p>
<span className="font-label-sm text-label-sm text-outline font-semibold mt-space-xs">{t("pages.post_property.txt_62")}</span>
</div>
{/* Item 3 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center gap-space-xs text-primary font-bold font-label-lg text-label-lg">
<span className="material-symbols-outlined text-secondary text-[20px]">account_balance</span>
<span>{t("pages.post_property.txt_63")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            {t("pages.post_property.txt_cda")}</p>
<span className="font-label-sm text-label-sm text-outline font-semibold mt-space-xs">{t("pages.post_property.txt_65")}</span>
</div>
{/* Item 4 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center gap-space-xs text-primary font-bold font-label-lg text-label-lg">
<span className="material-symbols-outlined text-secondary text-[20px]">visibility_off</span>
<span>{t("pages.post_property.txt_66")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
            {t("dashboard_extra.extra_8")}</p>
<span className="font-label-sm text-label-sm text-error font-semibold mt-space-xs">{t("pages.post_property.txt_internal_eye_only")}</span>
</div>
</div>
</div>
</section>
{/* REGISTRATION ACTION BENCH (PROMINENT DUAL CTAS) */}
<section className="w-full py-space-xl px-margin-mobile lg:px-margin bg-surface">
<div className="max-w-[1600px] mx-auto bg-primary text-on-primary rounded p-space-lg lg:p-space-xl shadow-xl flex flex-col lg:flex-row items-center justify-between gap-space-lg">
<div className="flex flex-col gap-space-xs max-w-2xl">
<span className="font-label-sm text-label-sm text-secondary-container uppercase tracking-wider font-bold">{t("pages.post_property.txt_68")}</span>
<h2 className="font-headline-xl text-headline-xl text-on-primary font-bold">{t("pages.post_property.txt_69")}</h2>
<p className="font-body-md text-body-md text-surface-container-high">
          {t("pages.post_property.txt_70")}</p>
</div>
<div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md w-full lg:w-auto">
{/* Golden Yellow CTA: Seller */}
<Link href="/register" className="px-space-lg py-3 rounded bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed hover:text-on-secondary-fixed font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-xs transition-colors shadow-md text-center">
<span className="material-symbols-outlined text-[20px]">real_estate_agent</span>
<span>{t("pages.post_property.txt_71")}</span>
</Link>{/* Navy / Contrast Agent CTA */}
<Link href="/register" className="px-space-lg py-3 rounded bg-surface-container-lowest text-primary hover:bg-surface-container font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-xs transition-colors shadow-md text-center">
<span className="material-symbols-outlined text-[20px]">handshake</span>
<span>{t("pages.post_property.txt_72")}</span>
</Link>
{whatsappUrl && (
  <a
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="px-space-lg py-3 rounded bg-[#25D366] hover:bg-[#20bd5a] text-white font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-xs transition-colors shadow-md text-center"
  >
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.044c.101-.116.433-.506.549-.68.116-.173.232-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-10.416c-4.405 0-7.989 3.584-7.989 7.989 0 1.407.367 2.784 1.066 3.996l-1.134 4.14 4.238-1.111c1.173.64 2.496.977 3.818.977 4.405 0 7.99-3.584 7.99-7.989 0-4.405-3.585-7.99-7.989-7.99z" />
    </svg>
    <span>{t("pages.post_property.txt_73")}</span>
  </a>
)}</div>
</div>
{/* Pre-registered text anchor */}
<div className="max-w-[1600px] mx-auto flex justify-center items-center gap-space-xs pt-space-md">
<span className="font-body-md text-body-md text-on-surface-variant">{t("pages.post_property.txt_74")}</span>
<Link href="/login" className="font-label-lg text-label-lg text-primary font-bold hover:underline flex items-center gap-1">
<span>{t("pages.post_property.txt_sign_in_to_propertydesk")}</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</Link></div>
</section>
{/* FAQ ACCORDION BLOCK (BROKERAGE MIDDLEMEN PROTECTION & LEGAL TRUST) */}
<section className="w-full py-space-xl px-margin-mobile lg:px-margin bg-surface-container-low mb-space-lg">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col gap-space-xs">
<span className="font-label-sm text-label-sm text-secondary font-bold uppercase tracking-wider">{t("pages.post_property.txt_faq_amp_protection")}</span>
<h2 className="font-headline-xl text-headline-xl text-primary font-bold">{t("pages.post_property.txt_77")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
          {t("pages.post_property.txt_78")}</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md" id="faq-container">
{/* FAQ 1 */}
<div className="bg-surface-container-lowest rounded p-space-md shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center justify-between cursor-pointer faq-trigger">
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_79")}</h3>
<span className="material-symbols-outlined text-outline faq-icon transition-transform">expand_more</span>
</div>
<div className="faq-content font-body-sm text-body-sm text-on-surface-variant pt-space-xs">
            {t("pages.post_property.txt_-")}</div>
</div>
{/* FAQ 2 */}
<div className="bg-surface-container-lowest rounded p-space-md shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center justify-between cursor-pointer faq-trigger">
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_80")}</h3>
<span className="material-symbols-outlined text-outline faq-icon transition-transform">expand_more</span>
</div>
<div className="faq-content font-body-sm text-body-sm text-on-surface-variant pt-space-xs">
            {t("pages.post_property.txt_-_-")}</div>
</div>
{/* FAQ 3 */}
<div className="bg-surface-container-lowest rounded p-space-md shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center justify-between cursor-pointer faq-trigger">
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_81")}</h3>
<span className="material-symbols-outlined text-outline faq-icon transition-transform">expand_more</span>
</div>
<div className="faq-content font-body-sm text-body-sm text-on-surface-variant pt-space-xs">
            {t("pages.post_property.txt_rehab_propertydesk")}</div>
</div>
{/* FAQ 4 */}
<div className="bg-surface-container-lowest rounded p-space-md shadow-sm flex flex-col gap-space-xs">
<div className="flex items-center justify-between cursor-pointer faq-trigger">
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_property.txt_83")}</h3>
<span className="material-symbols-outlined text-outline faq-icon transition-transform">expand_more</span>
</div>
<div className="faq-content font-body-sm text-body-sm text-on-surface-variant pt-space-xs">
            {t("pages.post_property.txt_propertydesk")}</div>
</div>
</div>
</div>
</section>
{/* INTERACTIVE ACCORDION SCRIPT */}

</div>
      </div>
    </PublicShell>
  );
}
