import type { Metadata } from "next";
import { LocalizedLink as Link, ContactItem, Icon } from "@/components/ui";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { getContent } from "@/lib/content/service";
import { SafeContent } from "@/lib/content/markup";
import { AdminPencilLink } from "@/components/content/admin-pencil-link";
import { GuideRoleSwitcher } from "@/components/content/guide-role-switcher";
import { getLang } from "@/lib/i18n/server";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const alternates = buildAlternates("/developer-guide", lang);
  const title =
    lang === "en"
      ? "Developer Guide & JV Protocol | PropertyDesk"
      : "ডেভেলপার গাইড ও জেভি প্রটোকল | প্রপার্টিডেস্ক";
  const description =
    lang === "en"
      ? "Institutional guidelines for joint venture land procurement and corporate developers in Chattogram."
      : "চট্টগ্রামে যৌথ উন্নয়ন (JV) ও প্রাতিষ্ঠানিক ল্যান্ড ব্যাংক সংগ্রহের পূর্ণাঙ্গ নির্দেশিকা।";

  return {
    title,
    description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/developer-guide", lang, title, description),
  };
}

export default async function DeveloperGuidePage() {
  const lang = await getLang();
  const [contact, heroTitle, heroSubtitle, guideContent] = await Promise.all([
    getContactSettings(),
    getContent("developer_guide_hero_title", lang),
    getContent("developer_guide_hero_subtitle", lang),
    getContent("developer_guide_content", lang),
  ]);

  const officeAddress =
    lang === "en"
      ? "Chawkbazar, Chattogram, Bangladesh."
      : contact.office_address;

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full bg-surface-container-low py-space-xl px-margin-mobile lg:px-margin border-b border-surface-container">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-space-sm">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container flex items-center justify-center font-bold">
              <Icon name="corporate_fare" className="text-[18px]" />
            </span>
            <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
              {lang === "en"
                ? "Developer Procurement & JV Protocol"
                : "ডেভেলপার প্রকিউরমেন্ট ও জেভি প্রটোকল"}
            </span>
            <AdminPencilLink contentKey="developer_guide_hero_title" page="developer-guide" />
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary font-bold">
            {heroTitle}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
            {heroSubtitle}
            <AdminPencilLink contentKey="developer_guide_hero_subtitle" page="developer-guide" />
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-margin-mobile lg:px-margin py-space-xl">
        <GuideRoleSwitcher currentRole="developer" lang={lang} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          <div className="lg:col-span-8 bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-sm border border-surface-container">
            <div className="flex items-center justify-between mb-space-md border-b border-surface-container pb-space-sm">
              <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
                {lang === "en" ? "JV & Procurement Directives" : "জেভি ও প্রকিউরমেন্ট গাইড (JV Guidelines)"}
              </span>
              <AdminPencilLink contentKey="developer_guide_content" page="developer-guide" />
            </div>
            <SafeContent text={guideContent} />
          </div>

          <div className="lg:col-span-4 flex flex-col gap-space-md sticky top-20">
            <div className="bg-primary text-on-primary p-space-lg rounded-xl shadow-md flex flex-col gap-space-sm">
              <span className="text-xs uppercase tracking-wider text-secondary-container font-bold">
                {lang === "en" ? "Corporate Access" : "কর্পোরেট এক্সেস"}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-primary font-bold">
                {lang === "en" ? "Join the Developer Network" : "ডেভেলপার নেটওয়ার্কে যুক্ত হন"}
              </h3>
              <p className="text-xs text-on-primary/80 leading-relaxed">
                {lang === "en"
                  ? "Collaborate on prime residential and commercial land parcels in Chattogram alongside top developers like EPIC, BTI, and CPDL."
                  : "EPIC, BTI, CPDL এর মতো চট্টগ্রামে বৃহৎ আবাসন ও বাণিজ্যিক জমি সংগ্রহে প্রাতিষ্ঠানিক সুবিধা নিন।"}
              </p>
              <Link
                href="/developers"
                className="mt-2 px-space-md py-2.5 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-all text-sm font-bold rounded-lg text-center shadow-xs"
              >
                {lang === "en" ? "View Developer Hub" : "ডেভেলপার হাব দেখুন"}
              </Link>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-surface-container flex flex-col gap-space-xs text-xs text-on-surface-variant">
              <span className="font-bold text-primary flex items-center gap-1">
                <Icon name="verified" className="text-[16px] text-secondary" />
                <span>{lang === "en" ? "Institutional JV Desk" : "প্রাতিষ্ঠানিক জেভি ডেস্ক"}</span>
              </span>
              <p>
                {lang === "en"
                  ? "For formal discussions or partnership inquiries, reach out to our headquarters:"
                  : "অফিসিয়াল আলোচনা বা পার্টনারশিপের জন্য হেড অফিসে যোগাযোগ করুন:"}
              </p>
              <ContactItem
                type="address"
                value={officeAddress}
                iconClassName="text-[16px] text-primary"
                textClassName="font-bold text-primary"
              />
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
