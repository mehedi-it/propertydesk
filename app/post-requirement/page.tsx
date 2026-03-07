import { getLang, getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactItem } from "@/components/ui/contact-item";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { getContent } from "@/lib/content/service";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { AdminPencilLink } from "@/components/content/admin-pencil-link";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: lang === "en" ? "Post Requirement - PropertyDesk" : "চাহিদা পোস্ট ও ম্যাচিং গাইড - PropertyDesk",
    description: lang === "en" ? "Submit your requirement for property matching in Chattogram." : "আপনার চাহিদামাফিক প্রপার্টি বা জমি খুঁজতে রিকোয়ারমেন্ট সাবমিট করুন।",
  };
}

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const [contact, heroTitle, heroSubtitle] = await Promise.all([
    getContactSettings(),
    getContent("post_requirement_hero_title", lang),
    getContent("post_requirement_hero_subtitle", lang),
  ]);
  const whatsappUrl = buildWhatsAppLink(
    contact.whatsapp_number,
    "I want to submit a requirement with your assistance"
  );

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full  bg-surface">
        <div className="flex flex-col w-full">
{/* Top Context Breadcrumb Bar */}
<section className="w-full bg-surface-container-low py-space-sm px-margin-mobile lg:px-margin">
<div className="max-w-[1600px] mx-auto flex items-center justify-between">
<div className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
<Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
<span className="material-symbols-outlined text-[15px]">home</span>
<span>{t("nav.home")}</span>
</Link><span className="text-outline">/</span>
<span className="text-primary font-bold">{t("pages.post_requirement.txt_3")}</span>
</div>
<div className="hidden md:flex items-center gap-space-sm font-label-sm text-label-sm text-secondary font-semibold bg-surface-container px-space-sm py-1 rounded">
<span className="material-symbols-outlined text-[14px] text-secondary-container" style={{"fontVariationSettings":"'FILL' 1"}}>security</span>
<span>{t("pages.post_requirement.txt_institutional_buyer_shield_act")}</span>
</div>
</div>
</section>
{/* Hero & Analytical Introduction */}
<section className="w-full bg-surface px-margin-mobile lg:px-margin pt-space-lg pb-space-xl">
<div className="max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-gutter items-center">
<div className="xl:col-span-7 flex flex-col gap-space-md">
<div className="inline-flex items-center gap-space-xs self-start px-space-sm py-1 rounded-full bg-surface-container text-primary font-label-sm text-label-sm uppercase tracking-wider">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span>
<span>Chattogram Institutional Land Aggregation</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary tracking-tight font-bold flex items-center flex-wrap gap-2">
  <span>{heroTitle}</span>
  <AdminPencilLink contentKey="post_requirement_hero_title" page="post-requirement" />
</h1>
<p className="font-headline-sm text-headline-sm text-on-surface-variant font-normal">
  {heroSubtitle}
  <AdminPencilLink contentKey="post_requirement_hero_subtitle" page="post-requirement" />
</p>
<p className="font-body-md text-body-md text-on-surface-variant max-w-2xl leading-relaxed">
          {t("pages.post_requirement.txt_propertydesk-")}</p>
{/* Rapid Actions & Badges */}
<div className="pt-space-sm flex flex-wrap items-center gap-space-md">
<Link href="/buyer/requirements/new" className="inline-flex items-center justify-center gap-space-xs px-space-xl py-space-sm bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed text-label-lg font-label-lg rounded font-semibold transition-all shadow-sm">
<span className="material-symbols-outlined text-[18px]">add_circle</span>
<span>{t("pages.post_requirement.txt_post_requirement")}</span>
</Link><Link href="/properties" className="inline-flex items-center justify-center gap-space-xs px-space-lg py-space-sm bg-primary-container text-on-primary hover:bg-primary text-label-lg font-label-lg rounded font-semibold transition-all shadow-sm">
<span className="material-symbols-outlined text-[18px]">travel_explore</span>
<span>{t("pages.post_requirement.txt_7")}</span>
</Link></div>
<div className="grid grid-cols-3 gap-space-sm pt-space-sm max-w-xl">
<div className="bg-surface-container-lowest p-space-sm rounded shadow-sm">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.post_requirement.txt_8")}</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">{t("pages.post_requirement.txt_9")}</span>
</div>
<div className="bg-surface-container-lowest p-space-sm rounded shadow-sm">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.post_requirement.txt_10")}</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">{t("dashboard_extra.extra_9")}</span>
</div>
<div className="bg-surface-container-lowest p-space-sm rounded shadow-sm">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.post_requirement.txt_12")}</span>
<span className="font-numerical-data text-numerical-data text-secondary font-bold">{t("pages.post_requirement.txt_13")}</span>
</div>
</div>
</div>
{/* Real-time Algorithm Flow Graphic Card */}
<div className="xl:col-span-5">
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="w-3 h-3 rounded-full bg-secondary-container"></span>
<span className="font-label-md text-label-md text-primary uppercase font-bold tracking-wider">{t("pages.post_requirement.txt_14")}</span>
</div>
<span className="font-label-sm text-label-sm bg-surface-container text-on-surface px-space-xs py-0.5 rounded">Live Engine</span>
</div>
<div className="space-y-space-sm">
{/* Simulated Metric 1 */}
<div className="bg-surface-container-low p-space-sm rounded flex items-center justify-between">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-primary text-[20px]">tune</span>
<div>
<div className="font-label-md text-label-md text-primary">{t("pages.post_requirement.txt_15")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_10")}</div>
</div>
</div>
<span className="font-numerical-data text-numerical-data text-secondary-container bg-primary-container px-2 py-0.5 rounded text-[11px]">Audit Ready</span>
</div>
{/* SVG Data Link Node */}
<div className="flex justify-center my-0">
<svg className="text-outline-variant" fill="none" height="20" viewBox="0 0 24 20" width="24">
<path d="M12 0V16M12 16L7 11M12 16L17 11" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
</svg>
</div>
{/* Simulated Metric 2 Engine Output */}
<div className="bg-surface-container-low p-space-sm rounded space-y-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.post_requirement.txt_16")}</span>
<span className="font-numerical-data text-numerical-data text-primary text-[12px]">{t("pages.post_requirement.txt_17")}</span>
</div>
<div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
<div className="bg-secondary-container h-full w-[88%]"></div>
</div>
<div className="flex justify-between items-center text-[11px] font-label-sm text-on-surface-variant">
<span>{t("pages.post_requirement.txt_csbs_-")}</span>
<span>{t("pages.post_requirement.txt_19")}</span>
</div>
</div>
{/* Simulated Result Badge Preview */}
<div className="p-space-sm rounded flex items-center justify-between bg-surface-container">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px] text-primary">verified_user</span>
<span className="font-label-md text-label-md text-primary">Agrabad C/A (ID #CTG-8924)</span>
</div>
<span className="px-space-xs py-0.5 rounded-full text-label-sm font-label-sm bg-surface-container-lowest text-primary shadow-sm">
                {t("pages.post_requirement.txt_20")}</span>
</div>
</div>
<div className="p-space-sm bg-primary text-on-primary rounded text-center">
<span className="font-label-sm text-label-sm tracking-wide">{t("pages.post_requirement.txt_21")}</span>
</div>
</div>
</div>
</div>
</section>
{/* 4 Step Operational Matching Framework */}
<section className="w-full bg-surface-container-low px-margin-mobile lg:px-margin py-space-xl">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div>
<span className="font-label-md text-label-md text-secondary uppercase tracking-wider block font-bold">Standard Operating Procedure</span>
<h2 className="font-headline-lg text-headline-lg text-primary font-bold">{t("pages.post_requirement.txt_22")}</h2>
</div>
<p className="font-body-md text-body-md text-on-surface-variant max-w-md">
          {t("dashboard_extra.extra_11")}</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
{/* Step 1 */}
<div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow">
<div>
<div className="flex items-center justify-between mb-space-md">
<div className="w-10 h-10 rounded bg-primary-container text-secondary-container flex items-center justify-center font-headline-sm text-headline-sm font-bold">
                {t("pages.buyer.txt_13")}</div>
<span className="material-symbols-outlined text-outline-variant text-[24px]">verified</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs font-bold">{t("dashboard_extra.extra_12")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-sm">
              {t("pages.post_requirement.txt_24")}</p>
</div>
<div className="pt-space-sm bg-surface-container px-space-sm py-1.5 rounded">
<span className="font-label-sm text-label-sm text-primary flex items-center gap-1 font-semibold">
<span className="material-symbols-outlined text-[14px]">shield</span> {t("pages.post_requirement.txt_25")}</span>
</div>
</div>
{/* Step 2 */}
<div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow">
<div>
<div className="flex items-center justify-between mb-space-md">
<div className="w-10 h-10 rounded bg-primary-container text-secondary-container flex items-center justify-center font-headline-sm text-headline-sm font-bold">
                {t("pages.agent.txt_25")}</div>
<span className="material-symbols-outlined text-outline-variant text-[24px]">tune</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs font-bold">{t("pages.post_requirement.txt_26")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-sm">
              {t("pages.post_requirement.txt_27")}</p>
</div>
<div className="pt-space-sm bg-surface-container px-space-sm py-1.5 rounded">
<span className="font-label-sm text-label-sm text-primary flex items-center gap-1 font-semibold">
<span className="material-symbols-outlined text-[14px]">straighten</span> {t("pages.post_requirement.txt_28")}</span>
</div>
</div>
{/* Step 3 */}
<div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow">
<div>
<div className="flex items-center justify-between mb-space-md">
<div className="w-10 h-10 rounded bg-primary-container text-secondary-container flex items-center justify-center font-headline-sm text-headline-sm font-bold">
                {t("pages.admin.txt_39")}</div>
<span className="material-symbols-outlined text-outline-variant text-[24px]">policy</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs font-bold">{t("pages.post_requirement.txt_29")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-sm">
              {t("pages.post_requirement.txt_30")}</p>
</div>
<div className="pt-space-sm bg-surface-container px-space-sm py-1.5 rounded">
<span className="font-label-sm text-label-sm text-primary flex items-center gap-1 font-semibold">
<span className="material-symbols-outlined text-[14px]">fact_check</span> {t("pages.post_requirement.txt_31")}</span>
</div>
</div>
{/* Step 4 */}
<div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow">
<div>
<div className="flex items-center justify-between mb-space-md">
<div className="w-10 h-10 rounded bg-primary-container text-secondary-container flex items-center justify-center font-headline-sm text-headline-sm font-bold">
                {t("pages.buyer.txt_16")}</div>
<span className="material-symbols-outlined text-outline-variant text-[24px]">handshake</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary mb-space-xs font-bold">{t("pages.post_requirement.txt_32")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant mb-space-sm">
              {t("pages.post_requirement.txt_propertydesk_-")}</p>
</div>
<div className="pt-space-sm bg-surface-container px-space-sm py-1.5 rounded">
<span className="font-label-sm text-label-sm text-primary flex items-center gap-1 font-semibold">
<span className="material-symbols-outlined text-[14px]">apartment</span> {t("pages.post_requirement.txt_34")}</span>
</div>
</div>
</div>
</div>
</section>
{/* Detailed Exact Match vs Partial Match Explainer */}
<section className="w-full bg-surface px-margin-mobile lg:px-margin py-space-xl">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-lg">
<div className="max-w-3xl">
<span className="font-label-md text-label-md text-secondary uppercase tracking-wider block font-bold">Classification Engine</span>
<h2 className="font-headline-lg text-headline-lg text-primary font-bold">{t("pages.post_requirement.txt_exact_vs_partial_match")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
          {t("pages.post_requirement.txt_36")}</p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
{/* Exact Match Detailed Panel */}
<div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col justify-between relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-secondary-container"></div>
<div>
<div className="flex items-center justify-between pb-space-sm">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full text-label-sm font-label-sm bg-[#E8F8F0] text-[#1E8E5A]">
<span className="material-symbols-outlined text-[14px]" style={{"fontVariationSettings":"'FILL' 1"}}>check_circle</span>
<span>{t("pages.post_requirement.txt_exact_match_-")}</span>
</span>
<span className="font-label-sm text-label-sm text-outline font-semibold">{t("dashboard_extra.extra_13")}</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary font-bold mt-space-xs">
              {t("pages.post_requirement.txt_38")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
              {t("pages.post_requirement.txt_39")}</p>
<div className="space-y-space-xs mt-space-md">
<div className="flex items-start gap-space-xs p-space-xs rounded bg-surface-container-low">
<span className="material-symbols-outlined text-[18px] text-primary mt-0.5">verified</span>
<div>
<span className="font-label-md text-label-md text-primary">{t("pages.post_requirement.txt_40")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant"> {t("pages.post_requirement.txt_41")}</span>
</div>
</div>
<div className="flex items-start gap-space-xs p-space-xs rounded bg-surface-container-low">
<span className="material-symbols-outlined text-[18px] text-primary mt-0.5">straighten</span>
<div>
<span className="font-label-md text-label-md text-primary">{t("pages.post_requirement.txt_42")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant"> {t("pages.post_requirement.txt_43")}</span>
</div>
</div>
<div className="flex items-start gap-space-xs p-space-xs rounded bg-surface-container-low">
<span className="material-symbols-outlined text-[18px] text-primary mt-0.5">location_on</span>
<div>
<span className="font-label-md text-label-md text-primary">{t("pages.post_requirement.txt_44")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant"> {t("pages.post_requirement.txt_45")}</span>
</div>
</div>
</div>
</div>
<div className="mt-space-md pt-space-sm bg-surface-container px-space-md py-space-xs rounded flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.post_requirement.txt_46")}</span>
<span className="font-label-sm text-label-sm text-primary font-bold">{t("pages.post_requirement.txt_47")}</span>
</div>
</div>
{/* Partial Match Detailed Panel */}
<div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col justify-between relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-outline"></div>
<div>
<div className="flex items-center justify-between pb-space-sm">
<span className="inline-flex items-center gap-1.5 px-space-sm py-1 rounded-full text-label-sm font-label-sm bg-[#FEF7E8] text-[#B87708]">
<span className="material-symbols-outlined text-[14px]" style={{"fontVariationSettings":"'FILL' 1"}}>warning</span>
<span>{t("pages.post_requirement.txt_partial_match_-_-")}</span>
</span>
<span className="font-label-sm text-label-sm text-outline font-semibold">{t("dashboard_extra.extra_14")}</span>
</div>
<h3 className="font-headline-md text-headline-md text-primary font-bold mt-space-xs">
              {t("dashboard_extra.extra_15")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant mt-space-xs leading-relaxed">
              {t("pages.post_requirement.txt_49")}</p>
<div className="space-y-space-xs mt-space-md">
<div className="flex items-start gap-space-xs p-space-xs rounded bg-surface-container-low">
<span className="material-symbols-outlined text-[18px] text-primary mt-0.5">swap_horiz</span>
<div>
<span className="font-label-md text-label-md text-primary">{t("pages.post_requirement.txt_50")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant"> {t("dashboard_extra.extra_16")}</span>
</div>
</div>
<div className="flex items-start gap-space-xs p-space-xs rounded bg-surface-container-low">
<span className="material-symbols-outlined text-[18px] text-primary mt-0.5">near_me</span>
<div>
<span className="font-label-md text-label-md text-primary">{t("pages.post_requirement.txt_51")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant"> {t("dashboard_extra.extra_17")}</span>
</div>
</div>
<div className="flex items-start gap-space-xs p-space-xs rounded bg-surface-container-low">
<span className="material-symbols-outlined text-[18px] text-primary mt-0.5">rule</span>
<div>
<span className="font-label-md text-label-md text-primary">{t("pages.post_requirement.txt_52")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant"> {t("pages.post_requirement.txt_53")}</span>
</div>
</div>
</div>
</div>
<div className="mt-space-md pt-space-sm bg-surface-container px-space-md py-space-xs rounded flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.post_requirement.txt_46")}</span>
<span className="font-label-sm text-label-sm text-primary font-bold">{t("pages.post_requirement.txt_54")}</span>
</div>
</div>
</div>
{/* Critical Governance Banner */}
<div className="w-full bg-primary-container text-on-primary rounded p-space-md flex flex-col md:flex-row items-center justify-between gap-space-md shadow-sm">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[24px]">info</span>
</div>
<div>
<div className="font-headline-sm text-headline-sm font-bold text-on-primary">
              {t("pages.post_requirement.txt_55")}</div>
<div className="font-body-sm text-body-sm text-on-primary-container">
              Suggested algorithmic match is purely an analytical recommendation and does not constitute a legal transaction contract until field vetting &amp; deed verification are concluded.
            </div>
</div>
</div>
<div className="shrink-0 bg-primary px-space-md py-space-xs rounded text-right">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary-fixed block font-bold">PropertyDesk Compliance</span>
<span className="font-label-sm text-label-sm text-on-primary">Act CTG-RE/2024</span>
</div>
</div>
</div>
</section>
{/* Interactive Requirement Simulation & Coverage Grid */}
<section className="w-full bg-surface-container-low px-margin-mobile lg:px-margin py-space-xl">
<div className="max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-gutter">
{/* Institutional Zone Coverage Matrix */}
<div className="xl:col-span-7 flex flex-col gap-space-md">
<div>
<span className="font-label-md text-label-md text-secondary uppercase tracking-wider font-bold">Chattogram Geographic Footprint</span>
<h2 className="font-headline-lg text-headline-lg text-primary font-bold">{t("pages.post_requirement.txt_56")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant">
             {t("pages.post_requirement.txt_propertydesk_cda")}</p>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm">
<div className="flex items-center justify-between mb-1">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.buyer_requirements_new.txt_agrabad_ca")}</span>
<span className="material-symbols-outlined text-secondary text-[20px]">corporate_fare</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_18")}</p>
<div className="mt-space-sm flex justify-between font-label-sm text-label-sm text-primary">
<span>{t("pages.post_requirement.txt_58")}</span>
<span className="text-secondary font-bold">{t("dashboard_extra.extra_19")}</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm">
<div className="flex items-center justify-between mb-1">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_requirement.txt_nasirabad_amp_gec")}</span>
<span className="material-symbols-outlined text-secondary text-[20px]">location_city</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_20")}</p>
<div className="mt-space-sm flex justify-between font-label-sm text-label-sm text-primary">
<span>{t("pages.post_requirement.txt_60")}</span>
<span className="text-secondary font-bold">{t("dashboard_extra.extra_21")}</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm">
<div className="flex items-center justify-between mb-1">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_requirement.txt_khulshi_amp_panchlaish")}</span>
<span className="material-symbols-outlined text-secondary text-[20px]">villa</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_22")}</p>
<div className="mt-space-sm flex justify-between font-label-sm text-label-sm text-primary">
<span>{t("pages.post_requirement.txt_62")}</span>
<span className="text-secondary font-bold">{t("dashboard_extra.extra_23")}</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm">
<div className="flex items-center justify-between mb-1">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.post_requirement.txt_port_zone")}</span>
<span className="material-symbols-outlined text-secondary text-[20px]">directions_boat</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.post_requirement.txt_64")}</p>
<div className="mt-space-sm flex justify-between font-label-sm text-label-sm text-primary">
<span>{t("pages.post_requirement.txt_65")}</span>
<span className="text-secondary font-bold">{t("dashboard_extra.extra_24")}</span>
</div>
</div>
</div>
<div className="bg-surface-container p-space-sm rounded flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
<span>{t("pages.post_requirement.txt_66")}</span>
</div>
</div>
{/* Live Requirement Simulation Box */}
<div className="xl:col-span-5 bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-md text-label-md text-primary font-bold uppercase tracking-wider">{t("pages.post_requirement.txt_specimen_card")}</span>
<span className="font-label-sm text-label-sm bg-surface-container text-primary px-space-xs py-0.5 rounded font-semibold">Requirement #REQ-8831</span>
</div>
{/* Specimen Requirement Data Table */}
<div className="bg-surface-container-low rounded p-space-md space-y-space-xs mb-space-md">
<div className="flex justify-between py-1 font-body-sm text-body-sm">
<span className="text-on-surface-variant">{t("pages.post_requirement.txt_68")}</span>
<span className="font-bold text-primary">{t("pages.post_requirement.txt_69")}</span>
</div>
<div className="flex justify-between py-1 font-body-sm text-body-sm">
<span className="text-on-surface-variant">{t("pages.post_requirement.txt_70")}</span>
<span className="font-bold text-primary">{t("dashboard_extra.extra_25")}</span>
</div>
<div className="flex justify-between py-1 font-body-sm text-body-sm">
<span className="text-on-surface-variant">{t("pages.post_requirement.txt_71")}</span>
<span className="font-numerical-data text-numerical-data text-secondary font-bold">{t("pages.post_requirement.txt_72")}</span>
</div>
<div className="flex justify-between py-1 font-body-sm text-body-sm">
<span className="text-on-surface-variant">{t("pages.post_requirement.txt_73")}</span>
<span className="font-bold text-primary">{t("pages.post_requirement.txt_74")}</span>
</div>
<div className="flex justify-between py-1 font-body-sm text-body-sm">
<span className="text-on-surface-variant">{t("pages.post_requirement.txt_75")}</span>
<span className="font-bold text-primary">{t("pages.post_requirement.txt_76")}</span>
</div>
</div>
{/* Algorithmic Status Flow */}
<div className="p-space-sm bg-surface-container rounded flex flex-col gap-space-xs">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">{t("pages.post_requirement.txt_77")}</span>
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-[#1E8E5A] bg-[#E8F8F0] px-2 py-0.5 rounded-full font-bold">
                {t("pages.post_requirement.txt_78")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              {t("pages.post_requirement.txt_exact_match_partial_match")}</p>
</div>
</div>
<div className="mt-space-md pt-space-sm">
<Link href="/post-requirement" className="w-full inline-flex items-center justify-center gap-space-xs py-space-sm bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed text-label-lg font-label-lg rounded font-semibold transition-colors shadow-sm">
<span className="material-symbols-outlined text-[18px]">add_task</span>
<span>{t("pages.post_requirement.txt_80")}</span>
</Link></div>
</div>
</div>
</section>
{/* Buyer Privacy & Security Protocol Section */}
<section className="w-full bg-surface px-margin-mobile lg:px-margin py-space-xl">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-lg">
<div className="text-center max-w-2xl mx-auto">
<span className="font-label-md text-label-md text-secondary uppercase tracking-wider block font-bold">Fiduciary Protection Guarantee</span>
<h2 className="font-headline-lg text-headline-lg text-primary font-bold">{t("pages.post_requirement.txt_buyer_privacy_guarantee")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
          {t("pages.post_requirement.txt_propertydesk")}</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
{/* Privacy Point 1 */}
<div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col items-start gap-space-md">
<div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[28px]" style={{"fontVariationSettings":"'FILL' 1"}}>phonelink_lock</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold mb-space-xs">
              {t("pages.post_requirement.txt_82")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              {t("pages.post_requirement.txt_83")}</p>
</div>
<div className="mt-auto pt-space-sm">
<span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">{t("pages.post_requirement.txt_84")}</span>
</div>
</div>
{/* Privacy Point 2 */}
<div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col items-start gap-space-md">
<div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[28px]" style={{"fontVariationSettings":"'FILL' 1"}}>phone_disabled</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold mb-space-xs">
              {t("pages.post_requirement.txt_85")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              {t("pages.post_requirement.txt_-_propertydesk-")}</p>
</div>
<div className="mt-auto pt-space-sm">
<span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">{t("pages.post_requirement.txt_-")}</span>
</div>
</div>
{/* Privacy Point 3 */}
<div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col items-start gap-space-md">
<div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[28px]" style={{"fontVariationSettings":"'FILL' 1"}}>gavel</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold mb-space-xs">
              {t("pages.post_requirement.txt_87")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
              {t("pages.post_requirement.txt_cs_sa_rs_bs_propertydesk")}</p>
</div>
<div className="mt-auto pt-space-sm">
<span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider">{t("pages.post_requirement.txt_89")}</span>
</div>
</div>
</div>
</div>
</section>
{/* Support Desk & Direct Consultation Strip */}
<section className="w-full bg-surface px-margin-mobile lg:px-margin pb-space-xl">
<div className="max-w-[1600px] mx-auto">
<div className="bg-primary text-on-primary rounded-xl p-space-lg lg:p-space-xl shadow-md grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
<div className="lg:col-span-8 flex flex-col gap-space-xs">
<div className="flex items-center gap-space-xs text-secondary-fixed">
<span className="material-symbols-outlined text-[18px]">support_agent</span>
<span className="font-label-md text-label-md uppercase tracking-wider font-semibold">Chattogram Central Procurement Desk</span>
</div>
<h3 className="font-headline-lg text-headline-lg font-bold text-on-primary">
            {t("pages.post_requirement.txt_90")}</h3>
<p className="font-body-md text-body-md text-surface-container-highest max-w-2xl mt-1">
            {t("pages.post_requirement.txt_91")}</p>
<div className="flex flex-wrap items-center gap-space-md pt-space-sm">
<ContactItem
  type="address"
  value={contact.office_address}
  iconClassName="text-secondary-container text-[20px]"
  textClassName="font-body-sm text-body-sm text-surface-container-high"
/>
<ContactItem
  type="hours"
  value={contact.office_hours}
  iconClassName="text-secondary-container text-[20px]"
  textClassName="font-body-sm text-body-sm text-surface-container-high"
/>
</div>
</div>
<div className="lg:col-span-4 flex flex-col gap-space-sm">
<div className="bg-primary-container p-space-md rounded text-center shadow-sm">
<span className="font-label-sm text-label-sm text-on-primary-container uppercase tracking-wider block font-bold">{t("pages.post_requirement.txt_92")}</span>
<ContactItem
  type="phone"
  value={contact.phone}
  iconClassName="text-[20px] text-secondary-container"
  textClassName="font-headline-md text-headline-md text-secondary-container hover:text-secondary-fixed font-bold tracking-tight block my-1"
/>
<span className="font-body-sm text-body-sm text-surface-container-high">{t("pages.post_requirement.txt_93")}</span>
</div>
<div className="flex flex-col sm:flex-row items-center gap-space-sm">
{whatsappUrl && (
  <a
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="w-full inline-flex items-center justify-center gap-space-xs py-space-sm bg-[#25D366] hover:bg-[#20bd5a] text-white text-label-md font-label-md rounded font-semibold transition-colors shadow-sm"
  >
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.044c.101-.116.433-.506.549-.68.116-.173.232-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-10.416c-4.405 0-7.989 3.584-7.989 7.989 0 1.407.367 2.784 1.066 3.996l-1.134 4.14 4.238-1.111c1.173.64 2.496.977 3.818.977 4.405 0 7.99-3.584 7.99-7.989 0-4.405-3.585-7.99-7.989-7.99z" />
    </svg>
    <span>{t("pages.post_requirement.txt_94")}</span>
  </a>
)}
<Link href="/contact" className="w-full inline-flex items-center justify-center gap-space-xs py-space-sm bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed text-label-md font-label-md rounded font-semibold transition-colors shadow-sm">
<span className="material-symbols-outlined text-[16px]">mail</span>
<span>{t("pages.post_requirement.txt_95")}</span>
</Link>
</div>
</div>
</div>
</div>
</section>
{/* Interactive Modal / Tab Script Trigger for Client Simplicity */}

</div>
      </div>
    </PublicShell>
  );
}
