import { getLang, getT } from "@/lib/i18n/server";
import type { Metadata } from "next";
import { LocalizedLink as Link, ContactItem, Icon } from "@/components/ui";
import { revalidatePath } from "next/cache";
import { PublicShell } from "@/components/layout/public-shell";
import { getDb } from "@/lib/db";
import { contactMessages, properties } from "@/db/schema";
import { and, eq, inArray, isNull, or, like } from "drizzle-orm";
import { toPublic } from "@/lib/serializers/property";
import { normalizeBdMobile } from "@/lib/validators/phone";
import { getContactSettings } from "@/lib/contact-settings";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";
import { formatSize, toBengaliDigits } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const alternates = buildAlternates("/developers", lang);
  const title =
    lang === "en"
      ? "Developer Joint Venture & Institutional Partnerships | PropertyDesk"
      : "ডেভেলপার জয়েন্ট ভেঞ্চার ও প্রাতিষ্ঠানিক পার্টনারশিপ | প্রপার্টিডেস্ক";
  const description =
    lang === "en"
      ? "Land and joint venture development projects for Chattogram's top developers."
      : "চট্টগ্রামের শীর্ষ রিয়েল এস্টেট ডেভেলপারদের জন্য জমি ও যৌথ উন্নয়ন প্রকল্প।";

  return {
    title,
    description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/developers", lang, title, description),
  };
}

async function landownerProposalAction(formData: FormData) {
  "use server";
  const name = String(formData.get("name") || "");
  const rawMobile = String(formData.get("mobile") || "");
  const mobile = normalizeBdMobile(rawMobile) || rawMobile;
  const area = String(formData.get("area") || "");
  const size = String(formData.get("size") || "");
  const road = String(formData.get("road_width") || "");
  const signMoney = String(formData.get("sign_money") || "");

  const db = await getDb();
  const now = Date.now();
  await db.insert(contactMessages).values({
    id: `msg_land_${now}_${Math.random().toString(36).substring(2, 7)}`,
    name,
    mobile,
    subject: "জমির মালিকের JV প্রস্তাবনা",
    message: `এলাকা: ${area}, জমির পরিমাণ: ${size} কাঠা, রাস্তা: ${road}, সাইন মানি: ${signMoney}`,
    status: "new",
    created_at: now,
    updated_at: now,
  });

  revalidatePath("/developers");
}

async function developerPortalAction(formData: FormData) {
  "use server";
  const compName = String(formData.get("company_name") || "");
  const rehabNo = String(formData.get("rehab_no") || "");
  const officer = String(formData.get("officer_name") || "");
  const contact = String(formData.get("contact") || "");

  const db = await getDb();
  const now = Date.now();
  await db.insert(contactMessages).values({
    id: `msg_dev_${now}_${Math.random().toString(36).substring(2, 7)}`,
    name: `${compName} (${officer})`,
    mobile: contact,
    subject: "ডেভেলপার ইনভেন্টরি অ্যাক্সেস আবেদন",
    message: `কোম্পানি: ${compName}, REHAB নং: ${rehabNo}, অফিসার: ${officer}, যোগাযোগ: ${contact}`,
    status: "new",
    created_at: now,
    updated_at: now,
  });

  revalidatePath("/developers");
}

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const [db, contact] = await Promise.all([getDb(), getContactSettings()]);

  // Query verified development and land listings (strictly public safe via toPublic)
  const rawJvListings = await db
    .select()
    .from(properties)
    .where(
      and(
        inArray(properties.status, ["active", "approved"]),
        isNull(properties.deleted_at),
        or(
          eq(properties.purpose, "development"),
          like(properties.category, "%develop%"),
          like(properties.category, "%plot%"),
          like(properties.category, "%land%")
        )
      )
    )
    .limit(6)
    .all();

  const jvListings = rawJvListings.map((p) => toPublic(p, undefined, undefined, lang));

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full  bg-surface">
        <div className="flex flex-col w-full">
{/* Top Utility Context Bar / Breadcrumb Strip */}
<div className="w-full bg-surface-container-low px-margin-mobile lg:px-margin py-space-sm">
<div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-xs text-label-sm font-label-sm text-on-surface-variant">
<Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">home</span> {t("nav.home")}</Link><span className="text-outline-variant">/</span>
<span className="text-primary font-semibold">{t("pages.developers.txt_joint_venture_land_development")}</span>
</div>
<div className="flex items-center gap-space-md">
<div className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded bg-surface-container-highest text-primary font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[14px] text-secondary">verified_user</span>
<span>{t("dashboard_extra.extra_26")}</span>
</div>
<div className="hidden sm:inline-flex items-center gap-space-xs text-label-sm font-label-sm text-secondary font-semibold">
<span className="material-symbols-outlined text-[14px]">apartment</span>
<span>A-Category Developers Network</span>
</div>
</div>
</div>
</div>
{/* Hero Section: Institutional JV Architecture */}
<section className="w-full bg-surface-container-lowest px-margin-mobile lg:px-margin py-space-xl relative overflow-hidden">
<div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
<div className="lg:col-span-7 flex flex-col gap-space-md z-10">
<div className="inline-flex items-center gap-space-xs self-start px-space-md py-1 rounded bg-primary text-secondary-container font-label-sm text-label-sm tracking-wider uppercase shadow-sm">
<span className="material-symbols-outlined text-[16px] text-secondary-container">domain_verification</span>
<span>Chattogram Institutional Property Exchange • JV Desk</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">
          {t("pages.developers.txt_5")}<span className="text-secondary">{t("pages.developers.txt_6")}</span>
</h1>
<p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          {t("pages.developers.txt_prime_land_development_amp_joi")}</p>
{/* Fast KPI Row */}
<div className="grid grid-cols-3 gap-space-sm sm:gap-space-md py-space-sm">
<div className="bg-surface-container-low p-space-sm sm:p-space-md rounded shadow-sm">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.developers.txt_8")}</span>
<span className="font-numerical-data text-headline-sm text-primary font-bold">{t("pages.admin.txt_77")}</span>
<span className="font-body-sm text-body-sm text-secondary block mt-0.5">{t("pages.developers.txt_9")}</span>
</div>
<div className="bg-surface-container-low p-space-sm sm:p-space-md rounded shadow-sm">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.developers.txt_10")}</span>
<span className="font-numerical-data text-headline-sm text-primary font-bold">{t("pages.developers.txt_11")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant block mt-0.5">{t("pages.developers.txt_12")}</span>
</div>
<div className="bg-surface-container-low p-space-sm sm:p-space-md rounded shadow-sm">
<span className="font-label-sm text-label-sm text-on-surface-variant block uppercase">{t("pages.developers.txt_13")}</span>
<span className="font-numerical-data text-headline-sm text-primary font-bold">{t("pages.agent.txt_15")}</span>
<span className="font-body-sm text-body-sm text-on-surface-variant block mt-0.5">{t("pages.developers.txt_csrsbs")}</span>
</div>
</div>
{/* Action CTAs inside Hero */}
<div className="flex flex-wrap items-center gap-space-md pt-space-xs">
<a className="px-space-lg py-space-sm bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors font-label-lg text-label-lg rounded font-bold shadow-sm flex items-center gap-space-xs" href="#submit-land">
<Icon name="add_location_alt" className="text-[18px]" />
<span>{lang === "en" ? "Submit My Land for Development" : "আমার জমি ডেভেলপমেন্টে দিতে চাই"}</span>
</a><a className="px-space-lg py-space-sm bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-lg text-label-lg rounded font-bold shadow-sm flex items-center gap-space-xs" href="#developer-portal">
<Icon name="business" className="text-[18px]" />
<span>{t("pages.developers.txt_16")}</span>
</a></div>
</div>
{/* Hero Visual: Visualizing Architectural Joint Venture & Institutional Ledger */}
<div className="lg:col-span-5 relative">
<div className="bg-primary text-on-primary p-space-lg rounded shadow-xl flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-xs bg-primary-container p-space-sm rounded">
<div className="flex items-center gap-space-xs">
<span className="w-2.5 h-2.5 rounded-full bg-secondary-container"></span>
<span className="font-label-md text-label-md tracking-wider uppercase text-surface-bright">JV Validation Protocol</span>
</div>
<span className="font-label-sm text-label-sm text-secondary-fixed">LIVE REGISTRY</span>
</div>
{/* Interactive Micro Data Widget */}
<div className="bg-surface-container-lowest text-on-surface p-space-md rounded flex flex-col gap-space-xs shadow-sm">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">Active JV Ingestion</span>
<span className="px-2 py-0.5 rounded-full text-label-sm font-label-sm bg-surface-container text-primary font-bold">Nasirabad C/A</span>
</div>
<p className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developers.txt_17")}</p>
<div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant pt-space-xs">
<span>{t("pages.developers.txt_18")}</span>
<span className="font-numerical-data text-numerical-data text-primary">{t("pages.developers.txt_negotiable")}</span>
</div>
<div className="w-full bg-surface-container rounded-full h-1.5 mt-space-xs overflow-hidden">
<div className="bg-secondary-container h-full rounded-full" style={{"width":"78%"}}></div>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant text-right">{t("pages.developers.txt_20")}</span>
</div>
{/* Developer Coalition Strip */}
<div className="flex flex-col gap-space-xs">
<span className="font-label-sm text-label-sm text-surface-container-high uppercase tracking-wider">{t("pages.developers.txt_21")}</span>
<div className="grid grid-cols-2 gap-space-xs text-label-md font-label-md">
<div className="bg-primary-container px-space-sm py-2 rounded flex items-center gap-space-xs text-on-primary">
<span className="material-symbols-outlined text-[16px] text-secondary-container">corporate_fare</span>
<span>EPIC Properties</span>
</div>
<div className="bg-primary-container px-space-sm py-2 rounded flex items-center gap-space-xs text-on-primary">
<span className="material-symbols-outlined text-[16px] text-secondary-container">corporate_fare</span>
<span>BTI Chattogram</span>
</div>
<div className="bg-primary-container px-space-sm py-2 rounded flex items-center gap-space-xs text-on-primary">
<span className="material-symbols-outlined text-[16px] text-secondary-container">corporate_fare</span>
<span>CPDL Builders</span>
</div>
<div className="bg-primary-container px-space-sm py-2 rounded flex items-center gap-space-xs text-on-primary">
<span className="material-symbols-outlined text-[16px] text-secondary-container">corporate_fare</span>
<span>Sanmar Ocean Dev</span>
</div>
</div>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm text-surface-container-high pt-space-xs">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[15px] text-secondary-container">gavel</span>
              {t("pages.developers.txt_22")}</span>
<span className="font-numerical-data text-label-sm font-label-sm text-secondary-container">REF: CH-JV-2024-88</span>
</div>
</div>
</div>
</div>
</section>
{/* Two Core Stakeholder Pillars: Land Owners vs Institutional Developers */}
<section className="w-full bg-surface px-margin-mobile lg:px-margin py-space-xl">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-xl">
<div className="flex flex-col gap-space-xs max-w-3xl">
<span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">{t("pages.developers.txt_dual_stakeholder_pillars")}</span>
<h2 className="font-headline-xl text-headline-xl text-primary tracking-tight">{t("pages.developers.txt_24")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant">{t("dashboard_extra.extra_27")}</p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
{/* Pillar 1: For Land Owners */}
<div className="bg-surface-container-lowest p-space-xl rounded shadow-sm flex flex-col justify-between relative overflow-hidden group">
<div className="flex flex-col gap-space-md">
<div className="flex items-start justify-between">
<div className="w-12 h-12 rounded bg-surface-container text-primary flex items-center justify-center">
<span className="material-symbols-outlined text-[28px]">real_estate_agent</span>
</div>
<span className="px-space-sm py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-label-sm">{t("pages.developers.txt_26")}</span>
</div>
<div className="flex flex-col gap-space-xs">
<h3 className="font-headline-lg text-headline-lg text-primary">{t("pages.developers.txt_for_land_owners")}</h3>
<p className="font-body-md text-body-md text-on-surface-variant">
                {t("dashboard_extra.extra_28")}</p>
</div>
<div className="flex flex-col gap-space-sm pt-space-xs">
<div className="flex items-start gap-space-sm text-body-md font-body-md text-on-surface">
<span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">check_circle</span>
<span><strong>{t("pages.developers.txt_28")}</strong> {t("dashboard_extra.extra_29")}</span>
</div>
<div className="flex items-start gap-space-sm text-body-md font-body-md text-on-surface">
<span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">check_circle</span>
<span><strong>{t("dashboard_extra.extra_30")}</strong> {t("pages.developers.txt_30")}</span>
</div>
<div className="flex items-start gap-space-sm text-body-md font-body-md text-on-surface">
<span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">check_circle</span>
<span><strong>{t("pages.developers.txt_31")}</strong> {t("pages.developers.txt_32")}</span>
</div>
<div className="flex items-start gap-space-sm text-body-md font-body-md text-on-surface">
<span className="material-symbols-outlined text-[18px] text-secondary mt-0.5">check_circle</span>
<span><strong>{t("pages.developers.txt_33")}</strong> {t("dashboard_extra.extra_31")}</span>
</div>
</div>
</div>
<div className="pt-space-lg flex flex-col gap-2">
<a className="w-full inline-flex items-center justify-center gap-space-xs py-space-sm px-space-md bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-label-lg text-label-lg rounded font-bold transition-colors shadow-sm" href="#submit-land">
<span>{lang === "en" ? "Submit My Land for Development" : "আমার জমি ডেভেলপমেন্টে দিতে চাই"}</span>
<Icon name="arrow_forward" className="text-[16px]" />
</a>
<Link className="w-full inline-flex items-center justify-center gap-space-xs py-2 px-space-md bg-surface-container hover:bg-surface-container-high text-primary font-label-md text-label-md rounded font-semibold transition-colors" href="/post-property">
<span>{lang === "en" ? "Or Post Land Listing" : "বা বিস্তারিত জমি পোস্ট করুন"}</span>
<Icon name="add_circle" className="text-[16px]" />
</Link>
</div>
</div>
{/* Pillar 2: For Institutional Developers */}
<div className="bg-primary text-on-primary p-space-xl rounded shadow-md flex flex-col justify-between relative overflow-hidden">
<div className="flex flex-col gap-space-md">
<div className="flex items-start justify-between">
<div className="w-12 h-12 rounded bg-primary-container text-secondary-container flex items-center justify-center">
<span className="material-symbols-outlined text-[28px]">domain_add</span>
</div>
<span className="px-space-sm py-0.5 rounded bg-primary-container text-secondary-container font-label-sm text-label-sm">{t("pages.developers.txt_35")}</span>
</div>
<div className="flex flex-col gap-space-xs">
<h3 className="font-headline-lg text-headline-lg text-on-primary">{t("pages.developers.txt_for_developers")}</h3>
<p className="font-body-md text-body-md text-surface-container-high">
                {t("pages.developers.txt_37")}</p>
</div>
<div className="flex flex-col gap-space-sm pt-space-xs">
<div className="flex items-start gap-space-sm text-body-md font-body-md text-surface-bright">
<span className="material-symbols-outlined text-[18px] text-secondary-container mt-0.5">verified</span>
<span><strong>{t("pages.developers.txt_38")}</strong> {t("dashboard_extra.extra_32")}</span>
</div>
<div className="flex items-start gap-space-sm text-body-md font-body-md text-surface-bright">
<span className="material-symbols-outlined text-[18px] text-secondary-container mt-0.5">verified</span>
<span><strong>{t("pages.developers.txt_39")}</strong> {t("pages.developers.txt_40")}</span>
</div>
<div className="flex items-start gap-space-sm text-body-md font-body-md text-surface-bright">
<span className="material-symbols-outlined text-[18px] text-secondary-container mt-0.5">verified</span>
<span><strong>{t("pages.developers.txt_41")}</strong> {t("pages.developers.txt_42")}</span>
</div>
<div className="flex items-start gap-space-sm text-body-md font-body-md text-surface-bright">
<span className="material-symbols-outlined text-[18px] text-secondary-container mt-0.5">verified</span>
<span><strong>{t("pages.developers.txt_43")}</strong> {t("pages.developers.txt_far")}</span>
</div>
</div>
</div>
<div className="pt-space-lg">
<a className="w-full inline-flex items-center justify-center gap-space-xs py-space-sm px-space-md bg-surface-container-lowest text-primary hover:bg-surface-bright font-label-lg text-label-lg rounded transition-colors shadow-sm" href="#developer-portal">
<span>{t("pages.developers.txt_45")}</span>
<span className="material-symbols-outlined text-[16px]">how_to_reg</span>
</a></div>
</div>
</div>
</div>
</section>
{/* 50:50 Joint Venture Model Explainer (৫০:৫০ যৌথ উন্নয়ন চুক্তি ও সাইন-মানি মডেল) */}
<section className="w-full bg-surface-container-low px-margin-mobile lg:px-margin py-space-xl">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-xl">
<div className="flex flex-col items-center text-center gap-space-xs max-w-3xl mx-auto">
<span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">{t("pages.developers.txt_46")}</span>
<h2 className="font-headline-xl text-headline-xl text-primary tracking-tight">{t("dashboard_extra.extra_33")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant">{t("pages.developers.txt_47")}</p>
</div>
{/* Visual Split Diagram Bento */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-stretch">
{/* Land Owner Allocation Card */}
<div className="lg:col-span-5 bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col justify-between">
<div className="flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-xs">
<span className="px-space-sm py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">{t("pages.developers.txt_landowner")}</span>
<span className="font-headline-lg text-headline-lg font-bold text-secondary">{t("pages.developers.txt_49")}</span>
</div>
<div className="flex flex-col gap-space-xs">
<h4 className="font-headline-sm text-headline-sm text-primary">{t("pages.developers.txt_50")}</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_51")}</p>
</div>
{/* Detailed breakdown list */}
<div className="bg-surface-container p-space-md rounded flex flex-col gap-space-xs text-body-sm font-body-sm text-on-surface">
<div className="flex items-center justify-between py-1">
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-secondary">apartment</span>{t("pages.developers.txt_52")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.developers.txt_53")}</span>
</div>
<div className="flex items-center justify-between py-1">
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-secondary">directions_car</span>{t("pages.developers.txt_54")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.developers.txt_55")}</span>
</div>
<div className="flex items-center justify-between py-1">
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-secondary">payments</span>{t("dashboard_extra.extra_34")}</span>
<span className="font-numerical-data text-primary font-bold">{t("dashboard_extra.extra_35")}</span>
</div>
<div className="flex items-center justify-between py-1">
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-secondary">home_repair_service</span>{t("pages.developers.txt_56")}</span>
<span className="font-numerical-data text-primary font-bold">{t("dashboard_extra.extra_36")}</span>
</div>
</div>
</div>
<div className="mt-space-md p-space-sm bg-surface-container-high rounded text-on-surface text-label-sm font-label-sm flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-secondary">info</span>
<span>{t("dashboard_extra.extra_37")}</span>
</div>
</div>
{/* Center Infographic Bridge */}
<div className="lg:col-span-2 flex flex-col items-center justify-center p-space-md bg-primary text-on-primary rounded text-center gap-space-md shadow-md">
<div className="w-14 h-14 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center shadow-sm">
<span className="material-symbols-outlined text-[28px]">handshake</span>
</div>
<div className="flex flex-col gap-1">
<span className="font-label-md text-label-md uppercase tracking-wider text-secondary-container">{t("pages.developers.txt_57")}</span>
<span className="font-headline-md text-headline-md font-bold">{t("pages.developers.txt_jv")}</span>
<span className="font-body-sm text-body-sm text-surface-container-high">{t("dashboard_extra.extra_38")}</span>
</div>
<div className="w-full bg-primary-container p-space-xs rounded text-label-sm font-label-sm text-surface-container-highest">
            {t("dashboard_extra.extra_39")}</div>
</div>
{/* Developer Allocation Card */}
<div className="lg:col-span-5 bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col justify-between">
<div className="flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-xs">
<span className="px-space-sm py-0.5 rounded bg-primary text-on-primary font-label-sm text-label-sm">{t("pages.developers.txt_developer")}</span>
<span className="font-headline-lg text-headline-lg font-bold text-primary">{t("pages.developers.txt_49")}</span>
</div>
<div className="flex flex-col gap-space-xs">
<h4 className="font-headline-sm text-headline-sm text-primary">{t("pages.developers.txt_60")}</h4>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_61")}</p>
</div>
{/* Detailed breakdown list */}
<div className="bg-surface-container p-space-md rounded flex flex-col gap-space-xs text-body-sm font-body-sm text-on-surface">
<div className="flex items-center justify-between py-1">
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-primary">architecture</span>{t("pages.developers.txt_62")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.developers.txt_63")}</span>
</div>
<div className="flex items-center justify-between py-1">
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-primary">approval</span>{t("pages.developers.txt_cda")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.developers.txt_64")}</span>
</div>
<div className="flex items-center justify-between py-1">
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-primary">share</span>{t("pages.developers.txt_65")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.developers.txt_66")}</span>
</div>
<div className="flex items-center justify-between py-1">
<span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] text-primary">schedule</span>{t("pages.developers.txt_67")}</span>
<span className="font-numerical-data text-primary font-bold">{t("dashboard_extra.extra_40")}</span>
</div>
</div>
</div>
<div className="mt-space-md p-space-sm bg-surface-container-high rounded text-on-surface text-label-sm font-label-sm flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-primary">security</span>
<span>{t("pages.developers.txt_bnbc")}</span>
</div>
</div>
</div>
</div>
</section>
{/* Step-by-Step Partnership Lifecycle (যৌথ উন্নয়ন প্রক্রিয়ার ৫টি ধাপ) */}
<section className="w-full bg-surface px-margin-mobile lg:px-margin py-space-xl">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-xl">
<div className="flex flex-col gap-space-xs max-w-3xl">
<span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">{t("pages.developers.txt_5-stage_lifecycle")}</span>
<h2 className="font-headline-xl text-headline-xl text-primary tracking-tight">{t("pages.developers.txt_70")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant">{t("dashboard_extra.extra_41")}</p>
</div>
{/* Steps Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-md">
{/* Step 1 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="w-8 h-8 rounded bg-primary text-secondary-container font-numerical-data text-numerical-data font-bold flex items-center justify-center">{t("pages.buyer.txt_13")}</span>
<span className="material-symbols-outlined text-[20px] text-on-surface-variant">upload_file</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">{t("pages.developers.txt_71")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_cs_rs_bs")}</p>
</div>
<div className="pt-space-md">
<span className="font-label-sm text-label-sm text-secondary block font-semibold">{t("pages.developers.txt_73")}</span>
</div>
</div>
{/* Step 2 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="w-8 h-8 rounded bg-primary text-secondary-container font-numerical-data text-numerical-data font-bold flex items-center justify-center">{t("pages.agent.txt_25")}</span>
<span className="material-symbols-outlined text-[20px] text-on-surface-variant">fact_check</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">{t("pages.developers.txt_74")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_42")}</p>
</div>
<div className="pt-space-md">
<span className="font-label-sm text-label-sm text-secondary block font-semibold">{t("dashboard_extra.extra_43")}</span>
</div>
</div>
{/* Step 3 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="w-8 h-8 rounded bg-primary text-secondary-container font-numerical-data text-numerical-data font-bold flex items-center justify-center">{t("pages.admin.txt_39")}</span>
<span className="material-symbols-outlined text-[20px] text-on-surface-variant">calculate</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">{t("pages.developers.txt_75")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_-_far_-")}</p>
</div>
<div className="pt-space-md">
<span className="font-label-sm text-label-sm text-secondary block font-semibold">{t("pages.developers.txt_77")}</span>
</div>
</div>
{/* Step 4 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="w-8 h-8 rounded bg-primary text-secondary-container font-numerical-data text-numerical-data font-bold flex items-center justify-center">{t("pages.buyer.txt_16")}</span>
<span className="material-symbols-outlined text-[20px] text-on-surface-variant">groups</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">{t("pages.developers.txt_78")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_44")}</p>
</div>
<div className="pt-space-md">
<span className="font-label-sm text-label-sm text-secondary block font-semibold">{t("pages.developers.txt_79")}</span>
</div>
</div>
{/* Step 5 */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col justify-between relative group hover:shadow-md transition-shadow">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="w-8 h-8 rounded bg-secondary-container text-on-secondary-container font-numerical-data text-numerical-data font-bold flex items-center justify-center">{t("pages.admin.txt_37")}</span>
<span className="material-symbols-outlined text-[20px] text-primary">history_edu</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary">{t("pages.developers.txt_80")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_-_power_of_attorney")}</p>
</div>
<div className="pt-space-md">
<span className="font-label-sm text-label-sm text-primary font-bold block">{t("pages.developers.txt_82")}</span>
</div>
</div>
</div>
</div>
</section>
{/* Real Sample Institutional Showcase / Corridor Focus */}
<section className="w-full bg-surface-container-lowest px-margin-mobile lg:px-margin py-space-xl">
<div className="max-w-[1600px] mx-auto flex flex-col gap-space-lg">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
<div className="flex flex-col gap-space-xs max-w-2xl">
<span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">{t("pages.developers.txt_83")}</span>
<h2 className="font-headline-xl text-headline-xl text-primary tracking-tight">{t("pages.developers.txt_84")}</h2>
<p className="font-body-md text-body-md text-on-surface-variant">{t("pages.developers.txt_85")}</p>
</div>
<div className="flex items-center gap-space-xs text-label-md font-label-md">
<span className="w-3 h-3 rounded-full bg-secondary-container"></span>
<span className="text-on-surface-variant">{t("pages.developers.txt_86")}</span>
</div>
</div>
{/* Zone Cards Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
{/* Zone 1: Panchlaish */}
<div className="bg-surface-container-low p-space-md rounded flex flex-col justify-between shadow-sm">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.buyer.txt_32")}</span>
<span className="px-space-xs py-0.5 rounded text-label-sm font-label-sm bg-surface-container-highest text-primary">Class-A Residential</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_45")}</p>
<div className="flex flex-col gap-1 text-label-sm font-label-sm pt-space-xs">
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_87")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.developers.txt_88")}</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_89")}</span>
<span className="font-numerical-data text-primary font-bold">{t("dashboard_extra.extra_46")}</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_90")}</span>
<span className="font-numerical-data text-secondary font-bold">{t("pages.developers.txt_91")}</span>
</div>
</div>
</div>
<div className="pt-space-md">
<span className="w-full inline-block text-center py-1.5 rounded bg-surface-container text-primary font-label-sm text-label-sm">{t("pages.developers.txt_bti_amp_epic")}</span>
</div>
</div>
{/* Zone 2: Khulshi Hills */}
<div className="bg-surface-container-low p-space-md rounded flex flex-col justify-between shadow-sm">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developers.txt_93")}</span>
<span className="px-space-xs py-0.5 rounded text-label-sm font-label-sm bg-surface-container-highest text-primary">Ultra Luxury</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_94")}</p>
<div className="flex flex-col gap-1 text-label-sm font-label-sm pt-space-xs">
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_87")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.developers.txt_95")}</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_89")}</span>
<span className="font-numerical-data text-primary font-bold">{t("dashboard_extra.extra_47")}</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_90")}</span>
<span className="font-numerical-data text-secondary font-bold">{t("pages.developers.txt_96")}</span>
</div>
</div>
</div>
<div className="pt-space-md">
<span className="w-full inline-block text-center py-1.5 rounded bg-surface-container text-primary font-label-sm text-label-sm">{t("pages.developers.txt_cpdl_amp_sanmar")}</span>
</div>
</div>
{/* Zone 3: Nasirabad Housing */}
<div className="bg-surface-container-low p-space-md rounded flex flex-col justify-between shadow-sm">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developers.txt_98")}</span>
<span className="px-space-xs py-0.5 rounded text-label-sm font-label-sm bg-surface-container-highest text-primary">Mixed Utility</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_99")}</p>
<div className="flex flex-col gap-1 text-label-sm font-label-sm pt-space-xs">
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_87")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.developers.txt_100")}</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_89")}</span>
<span className="font-numerical-data text-primary font-bold">{t("dashboard_extra.extra_48")}</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_90")}</span>
<span className="font-numerical-data text-secondary font-bold">{t("pages.developers.txt_101")}</span>
</div>
</div>
</div>
<div className="pt-space-md">
<span className="w-full inline-block text-center py-1.5 rounded bg-surface-container text-primary font-label-sm text-label-sm">{t("pages.developers.txt_102")}</span>
</div>
</div>
{/* Zone 4: Mehedibag / Agrabad */}
<div className="bg-surface-container-low p-space-md rounded flex flex-col justify-between shadow-sm">
<div className="flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developers.txt_103")}</span>
<span className="px-space-xs py-0.5 rounded text-label-sm font-label-sm bg-surface-container-highest text-primary">Prime Downtown</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_104")}</p>
<div className="flex flex-col gap-1 text-label-sm font-label-sm pt-space-xs">
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_87")}</span>
<span className="font-numerical-data text-primary font-bold">{t("pages.developers.txt_105")}</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_89")}</span>
<span className="font-numerical-data text-primary font-bold">{t("dashboard_extra.extra_49")}</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.developers.txt_90")}</span>
<span className="font-numerical-data text-secondary font-bold">{t("pages.developers.txt_106")}</span>
</div>
</div>
</div>
<div className="pt-space-md">
<span className="w-full inline-block text-center py-1.5 rounded bg-surface-container text-primary font-label-sm text-label-sm">{t("pages.developers.txt_107")}</span>
</div>
</div>
</div>
</div>
</section>

{/* Verified JV-Ready Land Showcase (প্রজেক্ট করার উপযোগী ভেরিফাইড জমির তালিকা) */}
<section className="w-full bg-surface-container-low px-margin-mobile lg:px-margin py-space-xl border-t border-b border-surface-container">
  <div className="max-w-[1600px] mx-auto flex flex-col gap-space-lg">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
      <div className="flex flex-col gap-1 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-secondary uppercase tracking-wider">
          <Icon name="verified_user" className="text-[16px]" />
          <span>{lang === "en" ? "Institutional Land Bank" : "প্রাতিষ্ঠানিক ল্যান্ড ব্যাংক"}</span>
        </div>
        <h2 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight">
          {lang === "en" ? "Verified JV-Ready Land Opportunities" : "প্রজেক্ট করার উপযোগী ভেরিফাইড জমির তালিকা"}
        </h2>
        <p className="font-body-md text-on-surface-variant">
          {lang === "en"
            ? "Fully audited, dispute-free prime land parcels available for immediate Joint Venture partnerships with accredited developer companies."
            : "স্বনামধন্য ডেভেলপার কোম্পানির সাথে যৌথ উন্নয়ন (JV) অংশীদারিত্বের জন্য সম্পূর্ণ যাচাইকৃত ও আইনি ঝামেলামুক্ত প্রাইম জমির তালিকা।"}
        </p>
      </div>
      <Link
        href="/properties?category=development-land"
        className="px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0"
      >
        <span>{lang === "en" ? "View All JV Listings" : "সকল জেভি জমি দেখুন"}</span>
        <Icon name="arrow_forward" className="text-[16px]" />
      </Link>
    </div>

    {/* JV Listings Grid */}
    {jvListings.length === 0 ? (
      <div className="p-8 text-center bg-surface-container-lowest rounded-xl shadow-xs border border-surface-container">
        <Icon name="landscape" className="text-[40px] text-outline mb-2" />
        <p className="text-sm font-semibold text-primary">
          {lang === "en" ? "No JV land listings currently listed. Submit your land proposal below." : "বর্তমানে কোনো জেভি লিস্টিং সক্রিয় নেই। নিচে আপনার জমির প্রস্তাবনা জমা দিন।"}
        </p>
      </div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
        {jvListings.map((prop) => {
          const autoLabel = prop.auto_label || `${prop.category_name || prop.category}, ${prop.size_value} ${prop.size_unit}, ${prop.area}`;
          const waHref = buildWhatsAppLink(
            contact.whatsapp_number || "+8801788326333",
            lang === "en"
              ? `Inquiry for JV Land ${prop.display_id} (${autoLabel})`
              : `আসসালামু আলাইকুম, আমি জেভি জমি আইডি ${prop.display_id} (${autoLabel}) নিয়ে যৌথ উন্নয়নের বিষয়ে আলোচনা করতে আগ্রহী।`
          );

          return (
            <div
              key={prop.id}
              className="bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow border border-surface-container flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed text-[11px] font-bold font-numerical-data">
                    ID: {prop.display_id}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
                    <Icon name="verified" className="text-[13px]" />
                    <span>{lang === "en" ? "Verified & Dispute-Free" : "ভেরিফাইড ও আইনি জটিলতামুক্ত"}</span>
                  </span>
                </div>
                <h3 className="font-bold text-sm text-primary leading-snug">
                  {autoLabel}
                </h3>
                <div className="flex items-center gap-1 text-xs text-on-surface-variant mt-1">
                  <Icon name="location_on" className="text-[14px] text-secondary" />
                  <span>{prop.area}, {prop.upazila}</span>
                </div>
              </div>

              {/* Spec Highlights */}
              <div className="grid grid-cols-2 gap-2 bg-surface-container-low p-2.5 rounded-lg text-xs">
                <div>
                  <span className="text-[10px] text-on-surface-variant uppercase block font-medium">
                    {lang === "en" ? "Land Size" : "জমির পরিমাণ"}
                  </span>
                  <span className="font-bold text-primary font-numerical-data">
                    {formatSize(prop.size_value, prop.size_unit, lang)}
                  </span>
                  <span className="text-[10px] text-on-surface-variant block font-numerical-data">
                    {formatSize(prop.size_sqft, "sqft", lang)}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-on-surface-variant uppercase block font-medium">
                    {lang === "en" ? "Front Road Width" : "সামনের রাস্তা"}
                  </span>
                  <span className="font-bold text-primary font-numerical-data">
                    {prop.road_width ? `${lang === "bn" ? toBengaliDigits(prop.road_width) : prop.road_width} ${lang === "en" ? "ft" : "ফুট"}` : "—"}
                  </span>
                  <span className="text-[10px] text-on-surface-variant block">
                    {lang === "en" ? "Direct Access" : "প্রধান সংযোগ"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-surface-container flex items-center gap-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
                >
                  <Icon name="chat" className="text-[15px]" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  href={`/properties/${prop.display_id || prop.id}`}
                  prefetch={false}
                  className="py-2 px-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold flex items-center justify-center gap-1 transition-colors"
                >
                  <span>{lang === "en" ? "Dossier" : "রেকর্ড"}</span>
                  <Icon name="arrow_forward" className="text-[14px]" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    )}
  </div>
</section>

{/* Interactive Action Section: Split Ingestion Panels */}
<section className="w-full bg-surface px-margin-mobile lg:px-margin py-space-xl">
<div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
{/* Panel 1: Land Owner Submission Form */}
<div className="lg:col-span-6 bg-surface-container-lowest p-space-lg rounded shadow-md flex flex-col gap-space-md relative" id="landowner-form">
<div id="submit-land" className="-top-24 absolute" />
<div className="flex items-center gap-space-xs pb-space-xs">
<span className="material-symbols-outlined text-secondary text-[24px]">real_estate_agent</span>
<div>
<h3 className="font-headline-md text-headline-md text-primary">{t("pages.developers.txt_108")}</h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_109")}</p>
</div>
</div>
<form action={landownerProposalAction} className="flex flex-col gap-space-sm">
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developers.txt_110")}</label>
<input name="name" className="h-[38px] px-space-sm py-1 bg-surface-container-low text-on-surface rounded font-body-sm text-body-sm outline-none focus:bg-surface-container-lowest" placeholder={t("pages.developers.placeholder_111")} required type="text" />
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developers.txt_112")}</label>
<input name="mobile" className="h-[38px] px-space-sm py-1 bg-surface-container-low text-on-surface rounded font-body-sm text-body-sm outline-none focus:bg-surface-container-lowest" placeholder={t("pages.developers.placeholder_-xxxxxx")} required type="tel" />
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developers.txt_chattogram_location")}</label>
<select name="area" className="h-[38px] px-space-sm py-1 bg-surface-container-low text-on-surface rounded font-body-sm text-body-sm outline-none focus:bg-surface-container-lowest">
<option value={t("pages.buyer.txt_32")}>{t("pages.buyer.txt_32")}</option>
<option value={t("pages.developers.value_115")}>{t("pages.developers.value_115")}</option>
<option value={t("pages.developers.value_116")}>{t("pages.developers.value_116")}</option>
<option value={t("pages.developers.value_117")}>{t("pages.developers.value_117")}</option>
<option value={t("pages.developers.value_118")}>{t("pages.developers.value_118")}</option>
<option value={t("pages.developers.value_119")}>{t("pages.developers.value_119")}</option>
<option value={t("pages.developers.value_120")}>{t("pages.developers.value_120")}</option>
<option value={t("pages.developers.value_121")}>{t("pages.developers.value_121")}</option>
</select>
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developers.txt_122")}</label>
<div className="flex">
<input name="size" className="h-[38px] w-full px-space-sm py-1 bg-surface-container-low text-on-surface rounded font-body-sm text-body-sm outline-none focus:bg-surface-container-lowest" placeholder={t("pages.developers.placeholder_123")} required step="0.1" type="number" />
<span className="h-[38px] px-3 bg-surface-container text-primary flex items-center font-label-sm text-label-sm rounded-r">{t("units.katha")}</span>
</div>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developers.txt_124")}</label>
<input name="road_width" className="h-[38px] px-space-sm py-1 bg-surface-container-low text-on-surface rounded font-body-sm text-body-sm outline-none focus:bg-surface-container-lowest" placeholder={t("pages.developers.placeholder_125")} type="text" />
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developers.txt_126")}</label>
<select name="legal_status" className="h-[38px] px-space-sm py-1 bg-surface-container-low text-on-surface rounded font-body-sm text-body-sm outline-none focus:bg-surface-container-lowest">
<option value={t("pages.developers.value_cs_rs_bs")}>{t("pages.developers.value_cs_rs_bs")}</option>
<option value={t("pages.developers.value_bs")}>{t("pages.developers.value_bs")}</option>
<option value={t("pages.developers.value_129")}>{t("pages.developers.value_129")}</option>
<option value={t("pages.developers.value_130")}>{t("pages.developers.value_130")}</option>
</select>
</div>
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developers.txt_-")}</label>
<input name="sign_money" className="h-[38px] px-space-sm py-1 bg-surface-container-low text-on-surface rounded font-body-sm text-body-sm outline-none focus:bg-surface-container-lowest" placeholder={t("pages.developers.placeholder_131")} type="text" />
</div>
<div className="pt-space-xs">
<button className="w-full py-space-sm bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors rounded font-label-lg text-label-lg shadow-sm flex items-center justify-center gap-space-xs" type="submit">
<span className="material-symbols-outlined text-[18px]">send</span>
<span>{t("pages.developers.txt_submit_land")}</span>
</button>
</div>
<div className="hidden p-space-sm rounded bg-surface-container text-primary font-body-sm text-body-sm flex items-center gap-space-xs" id="land-success-msg">
<span className="material-symbols-outlined text-secondary">check_circle</span>
<span>{t("pages.developers.txt_133")}</span>
</div>
</form>
</div>
{/* Panel 2: Developer Institutional Application */}
<div className="lg:col-span-6 bg-primary text-on-primary p-space-lg rounded shadow-md flex flex-col gap-space-md" id="developer-portal">
<div className="flex items-center gap-space-xs pb-space-xs">
<span className="material-symbols-outlined text-secondary-container text-[24px]">corporate_fare</span>
<div>
<h3 className="font-headline-md text-headline-md text-on-primary">{t("pages.developers.txt_134")}</h3>
<p className="font-body-sm text-body-sm text-surface-container-high">{t("dashboard_extra.extra_50")}</p>
</div>
</div>
<form action={developerPortalAction} className="flex flex-col gap-space-sm">
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-surface-container-high">{t("pages.developers.txt_136")}</label>
<input name="company_name" className="h-[38px] px-space-sm py-1 bg-primary-container text-surface-bright rounded font-body-sm text-body-sm outline-none placeholder:text-on-primary-container" placeholder={t("pages.developers.placeholder_cpdl_bti_epic")} required type="text" />
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-surface-container-high">{t("pages.developers.txt_rehab")}</label>
<input name="rehab_no" className="h-[38px] px-space-sm py-1 bg-primary-container text-surface-bright rounded font-body-sm text-body-sm outline-none placeholder:text-on-primary-container" placeholder={t("pages.developers.placeholder_rehab-ctg-104")} required type="text" />
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-surface-container-high">{t("pages.developers.txt_139")}</label>
<input name="officer_name" className="h-[38px] px-space-sm py-1 bg-primary-container text-surface-bright rounded font-body-sm text-body-sm outline-none placeholder:text-on-primary-container" placeholder={t("pages.developers.placeholder_140")} required type="text" />
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-surface-container-high">{t("pages.developers.txt_141")}</label>
<input name="contact" className="h-[38px] px-space-sm py-1 bg-primary-container text-surface-bright rounded font-body-sm text-body-sm outline-none placeholder:text-on-primary-container" placeholder={t("pages.developers.placeholder_landdevelopercom")} required type="text" />
</div>
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-surface-container-high">{t("pages.developers.txt_143")}</label>
<div className="grid grid-cols-2 gap-space-xs text-body-sm font-body-sm text-surface-bright pt-1">
<label className="flex items-center gap-1.5 cursor-pointer">
<input defaultChecked={true} className="accent-secondary-container" type="checkbox" />{t("pages.developers.txt_144")}</label>
<label className="flex items-center gap-1.5 cursor-pointer">
<input defaultChecked={true} className="accent-secondary-container" type="checkbox" /> {t("pages.developers.txt_145")}</label>
<label className="flex items-center gap-1.5 cursor-pointer">
<input className="accent-secondary-container" type="checkbox" /> {t("pages.developers.txt_146")}</label>
<label className="flex items-center gap-1.5 cursor-pointer">
<input className="accent-secondary-container" type="checkbox" /> {t("pages.developers.txt_147")}</label>
</div>
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-surface-container-high">{t("pages.developers.txt_148")}</label>
<select className="h-[38px] px-space-sm py-1 bg-primary-container text-surface-bright rounded font-body-sm text-body-sm outline-none">
<option>{t("pages.developers.txt_149")}</option>
<option>{t("pages.developers.txt_150")}</option>
<option>{t("pages.developers.txt_151")}</option>
<option>{t("pages.developers.txt_152")}</option>
</select>
</div>
<div className="pt-space-xs">
<button className="w-full py-space-sm bg-surface-container-lowest text-primary hover:bg-surface-bright transition-colors rounded font-label-lg text-label-lg shadow-sm flex items-center justify-center gap-space-xs" type="submit">
<span className="material-symbols-outlined text-[18px]">verified</span>
<span>{t("pages.developers.txt_153")}</span>
</button>
</div>
<div className="hidden p-space-sm rounded bg-primary-container text-secondary-container font-body-sm text-body-sm flex items-center gap-space-xs" id="dev-success-msg">
<span className="material-symbols-outlined text-secondary-container">mark_email_read</span>
<span>{t("pages.developers.txt_propertydesk")}</span>
</div>
</form>
</div>
</div>
</section>
{/* Institutional Helpdesk & Desk Verification Matrix Strip */}
<section className="w-full bg-surface-container-low px-margin-mobile lg:px-margin py-space-lg">
<div className="max-w-[1600px] mx-auto bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col lg:flex-row items-center justify-between gap-space-lg">
<div className="flex flex-col sm:flex-row items-start sm:items-center gap-space-md">
<div className="w-12 h-12 rounded-full bg-primary text-secondary-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[26px]">support_agent</span>
</div>
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developers.txt_jv_helpdesk")}</span>
<p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developers.txt_155")}</p>
</div>
</div>
<div className="flex flex-wrap items-center gap-space-md">
<div className="flex flex-col text-left lg:text-right">
<span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">{t("pages.contact.txt_12")}</span>
<ContactItem
  type="phone"
  value={contact.phone}
  iconClassName="text-[18px] text-primary"
  textClassName="font-numerical-data text-headline-sm text-primary font-bold hover:underline"
/>
</div>
<div className="h-8 w-px bg-outline-variant hidden sm:block"></div>
<div className="flex flex-col text-left">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-semibold">{t("pages.developers.txt_156")}</span>
<ContactItem
  type="address"
  value={contact.office_address}
  iconClassName="text-[16px] text-primary"
  textClassName="font-body-sm text-body-sm text-primary font-semibold"
/>
</div>
</div>
</div>
</section>
</div>
      </div>
    </PublicShell>
  );
}
