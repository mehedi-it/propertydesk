import type { Metadata } from "next";
import { LocalizedLink as Link, ContactItem } from "@/components/ui";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { getContent } from "@/lib/content/service";
import { SafeContent } from "@/lib/content/markup";
import { AdminPencilLink } from "@/components/content/admin-pencil-link";
import { getLang } from "@/lib/i18n/server";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const alternates = buildAlternates("/privacy", lang);
  const title =
    lang === "en"
      ? "Privacy Policy | PropertyDesk"
      : "গোপনীয়তা নীতিমালা | প্রপার্টিডেস্ক";
  const description =
    lang === "en"
      ? "Institutional data security and privacy policy for PropertyDesk platform."
      : "প্রপার্টিডেস্ক প্ল্যাটফর্মের প্রাতিষ্ঠানিক ডাটা নিরাপত্তা ও গোপনীয়তা নীতি।";

  return {
    title,
    description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/privacy", lang, title, description),
  };
}

export default async function Page() {
  const lang = await getLang();
  const [contact, privacyTitle, privacyBody] = await Promise.all([
    getContactSettings(),
    getContent("privacy_title", lang),
    getContent("privacy_body", lang),
  ]);

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full bg-surface">
        <div className="flex flex-col w-full">
          {/* Top Context & Utility Bar */}
          <section className="w-full bg-surface-container-low py-space-md border-b border-surface-container">
            <div className="max-w-[1400px] mx-auto px-margin-mobile lg:px-margin flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
              <nav aria-label="Breadcrumb" className="flex items-center gap-space-xs font-label-md text-label-md">
                <Link href="/" className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">home</span>
                  {lang === "en" ? "Home" : "হোম"}
                </Link>
                <span className="text-outline-variant">/</span>
                <span className="text-primary font-semibold">
                  {lang === "en" ? "Privacy Policy" : "গোপনীয়তা নীতিমালা"}
                </span>
              </nav>

              <div className="flex items-center gap-space-xs px-space-sm py-1 bg-surface-container rounded-full text-on-surface-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-secondary text-[14px]">shield</span>
                <span>{lang === "en" ? "Strict Privacy Protocol Active" : "কঠোর গোপনীয়তা কার্যকর"}</span>
                <AdminPencilLink contentKey="privacy_title" page="legal" />
              </div>
            </div>
          </section>

          {/* Title & Header Section */}
          <section className="w-full bg-surface-container py-space-xl">
            <div className="max-w-[1400px] mx-auto px-margin-mobile lg:px-margin">
              <div className="flex flex-col gap-space-sm max-w-3xl">
                <div className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm w-fit uppercase tracking-wider font-bold">
                  <span className="material-symbols-outlined text-[13px]">lock</span>
                  Data Privacy &amp; Cryptographic Security
                </div>
                <h1 className="font-headline-xl text-headline-xl text-primary font-bold">
                  {privacyTitle}
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {lang === "en"
                    ? "Institutional standard protecting your mobile number, password, and confidential property records on PropertyDesk."
                    : "PropertyDesk এ আপনার মোবাইল নম্বর, পাসওয়ার্ড, ও প্রপার্টির গোপন তথ্য সুরক্ষার সর্বোচ্চ প্রাতিষ্ঠানিক মানদণ্ড।"}
                </p>
              </div>
            </div>
          </section>

          {/* Body Section with Safe Markup */}
          <section className="w-full bg-surface py-space-xl">
            <div className="max-w-[1400px] mx-auto px-margin-mobile lg:px-margin">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
                <div className="lg:col-span-8 bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-sm border border-surface-container">
                  <div className="flex items-center justify-between pb-space-sm border-b border-surface-container mb-space-md">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                      {lang === "en" ? "Complete Privacy Policy" : "সম্পূর্ণ গোপনীয়তা নীতিমালা (Safe Rendered Policy)"}
                    </span>
                    <AdminPencilLink contentKey="privacy_body" page="legal" />
                  </div>
                  <SafeContent text={privacyBody} />
                </div>

                <div className="lg:col-span-4 flex flex-col gap-space-md sticky top-24">
                  <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-sm">
                    <div className="flex items-center gap-2 text-primary font-bold text-sm">
                      <span className="material-symbols-outlined text-secondary text-[20px]">security</span>
                      <span>{lang === "en" ? "Data Protection Cell" : "ডাটা নিরাপত্তা সেল"}</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {lang === "en"
                        ? "We never disclose plot numbers or landowner phone numbers to unauthorized third parties or public visitors."
                        : "আমরা কখনই জনসাধারণের কাছে কোনো প্রপার্টির ঠিকানা বা মালিকের ফোন নম্বর প্রদর্শন করি না।"}
                    </p>
                    <div className="mt-2 pt-2 border-t border-surface-container flex flex-col gap-1 text-xs">
                      <ContactItem
                        type="phone"
                        value={contact.phone}
                        label={lang === "en" ? "Helpline:" : "হেল্পলাইন:"}
                        iconClassName="text-[16px] text-primary"
                        textClassName="text-primary font-bold hover:underline"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PublicShell>
  );
}
