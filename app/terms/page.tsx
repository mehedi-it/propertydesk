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
  const alternates = buildAlternates("/terms", lang);
  const title =
    lang === "en"
      ? "Terms of Service | PropertyDesk"
      : "ব্যবহারের শর্তাবলী | প্রপার্টিডেস্ক";
  const description =
    lang === "en"
      ? "Institutional terms of service, governance policies and audit protocol for PropertyDesk."
      : "প্রপার্টিডেস্ক প্ল্যাটফর্ম ব্যবহারের প্রাতিষ্ঠানিক শর্তাবলী ও নীতিমালা।";

  return {
    title,
    description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/terms", lang, title, description),
  };
}

export default async function Page() {
  const lang = await getLang();
  const [contact, termsTitle, termsBody] = await Promise.all([
    getContactSettings(),
    getContent("terms_title", lang),
    getContent("terms_body", lang),
  ]);

  const officeAddress =
    lang === "en"
      ? "Chawkbazar, Chattogram, Bangladesh."
      : contact.office_address;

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
                <span className="text-primary font-semibold">{lang === "en" ? "Terms of Service" : "ব্যবহারের শর্তাবলী"}</span>
              </nav>

              <div className="flex items-center gap-space-xs px-space-sm py-1 bg-surface-container rounded-full text-on-surface-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-secondary text-[14px]">history</span>
                <span>{lang === "en" ? "Controlled Publication • Version 2.1" : "নিয়ন্ত্রিত প্রকাশনা • সংস্করণ ২.১"}</span>
                <AdminPencilLink contentKey="terms_title" page="legal" />
              </div>
            </div>
          </section>

          {/* Title & Header Section */}
          <section className="w-full bg-surface-container py-space-xl">
            <div className="max-w-[1400px] mx-auto px-margin-mobile lg:px-margin">
              <div className="flex flex-col gap-space-sm max-w-3xl">
                <div className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm w-fit uppercase tracking-wider font-bold">
                  <span className="material-symbols-outlined text-[13px]">gavel</span>
                  Institutional Governance &amp; Codex
                </div>
                <h1 className="font-headline-xl text-headline-xl text-primary font-bold">
                  {termsTitle}
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {lang === "en"
                    ? "Institutional terms of service, governance policies and audit protocol for direct real estate transactions on PropertyDesk."
                    : "PropertyDesk প্ল্যাটফর্মের মাধ্যমে সরাসরি জমি, ফ্ল্যাট ও বাণিজ্যিক সম্পত্তির প্রশাসনিক বিনিময় ও নীতিমালার আইনি কাঠামো।"}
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
                      {lang === "en" ? "Terms & Conditions" : "সম্পূর্ণ শর্তাবলী ও নীতিমালা (Rendered Safe Content)"}
                    </span>
                    <AdminPencilLink contentKey="terms_body" page="legal" />
                  </div>
                  <SafeContent text={termsBody} />
                </div>

                <div className="lg:col-span-4 flex flex-col gap-space-md sticky top-24">
                  <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-sm">
                    <div className="flex items-center gap-2 text-primary font-bold text-sm">
                      <span className="material-symbols-outlined text-secondary text-[20px]">verified_user</span>
                      <span>{lang === "en" ? "Legal & Judicial Jurisdiction" : "আইনি ও বিচারিক এখতিয়ার"}</span>
                    </div>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {lang === "en"
                        ? "All transactions and deed verification protocols on PropertyDesk are governed under the Registration Act of Bangladesh and Chattogram Metropolitan land administration."
                        : "PropertyDesk এর সকল বিনিময় চুক্তি ও বায়না বাংলাদেশ সরকারের দ্য রেজিস্ট্রেশন অ্যাক্ট এবং চট্টগ্রাম মেট্রোপলিটন জুরিসডিকশনের আওতাধীন।"}
                    </p>
                    <div className="mt-2 pt-2 border-t border-surface-container flex flex-col gap-1 text-xs">
                      <ContactItem
                        type="address"
                        value={officeAddress}
                        label={lang === "en" ? "Head Office:" : "হেড অফিস:"}
                        iconClassName="text-[16px] text-primary"
                        textClassName="text-on-surface-variant"
                      />
                      <span className="font-bold text-primary mt-1">
                        {lang === "en" ? "Representative: " : "প্রতিনিধি: "}
                        {contact.client_representative}
                      </span>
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
