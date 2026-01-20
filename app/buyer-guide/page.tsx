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
  const alternates = buildAlternates("/buyer-guide", lang);
  const title =
    lang === "en"
      ? "Buyer Guide & Security Protocol | PropertyDesk"
      : "ক্রেতা গাইড ও নিরাপত্তা প্রটোকল | প্রপার্টিডেস্ক";
  const description =
    lang === "en"
      ? "Institutional guidelines for land and property buyers in Chattogram."
      : "চট্টগ্রামে জমি ও ফ্ল্যাট ক্রয়ের জন্য প্রাতিষ্ঠানিক নির্দেশিকা ও নিরাপত্তা নীতিমালা।";

  return {
    title,
    description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/buyer-guide", lang, title, description),
  };
}

export default async function BuyerGuidePage() {
  const lang = await getLang();
  const [contact, heroTitle, heroSubtitle, guideContent] = await Promise.all([
    getContactSettings(),
    getContent("buyer_guide_hero_title", lang),
    getContent("buyer_guide_hero_subtitle", lang),
    getContent("buyer_guide_content", lang),
  ]);

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full bg-surface-container-low py-space-xl px-margin-mobile lg:px-margin border-b border-surface-container">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-space-sm">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container flex items-center justify-center font-bold">
              <Icon name="menu_book" className="text-[18px]" />
            </span>
            <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
              {lang === "en"
                ? "Buyer Orientation & Security Protocol"
                : "ক্রেতা পরিচিতি ও প্রাতিষ্ঠানিক প্রটোকল"}
            </span>
            <AdminPencilLink contentKey="buyer_guide_hero_title" page="buyer-guide" />
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary font-bold">
            {heroTitle}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
            {heroSubtitle}
            <AdminPencilLink contentKey="buyer_guide_hero_subtitle" page="buyer-guide" />
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-margin-mobile lg:px-margin py-space-xl">
        <GuideRoleSwitcher currentRole="buyer" lang={lang} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          <div className="lg:col-span-8 bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-sm border border-surface-container">
            <div className="flex items-center justify-between mb-space-md border-b border-surface-container pb-space-sm">
              <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
                {lang === "en" ? "Buyer Guidelines" : "গাইড ও নিয়মাবলী (Verified Guidelines)"}
              </span>
              <AdminPencilLink contentKey="buyer_guide_content" page="buyer-guide" />
            </div>
            <SafeContent text={guideContent} />
          </div>

          <div className="lg:col-span-4 flex flex-col gap-space-md sticky top-20">
            <div className="bg-primary text-on-primary p-space-lg rounded-xl shadow-md flex flex-col gap-space-sm">
              <span className="text-xs uppercase tracking-wider text-secondary-container font-bold">
                {lang === "en" ? "Direct Requirement" : "সরাসরি রিকোয়ারমেন্ট দিন"}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-primary font-bold">
                {lang === "en"
                  ? "Looking for land or apartments matching your budget?"
                  : "আপনার বাজেট ও চাহিদামতো জমি বা ফ্ল্যাট খুঁজছেন?"}
              </h3>
              <p className="text-xs text-on-primary/80 leading-relaxed">
                {lang === "en"
                  ? "Connect directly with verified landowners and institutional developers without broker fees or unverified intermediaries."
                  : "কোনো ব্রোকার ফি বা মধ্যস্বত্বভোগী ঝামেলা ছাড়াই সরাসরি মালিক ও ডেভেলপারদের সাথে সংযোগ স্থাপন করুন।"}
              </p>
              <Link
                href="/post-requirement"
                className="mt-2 px-space-md py-2.5 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-all text-sm font-bold rounded-lg text-center shadow-xs"
              >
                {lang === "en" ? "Post Requirement" : "চাহিদা জমা দিন"}
              </Link>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-surface-container flex flex-col gap-space-xs text-xs text-on-surface-variant">
              <span className="font-bold text-primary flex items-center gap-1">
                <Icon name="support_agent" className="text-[16px] text-secondary" />
                <span>{lang === "en" ? "Direct Buyer Helpline" : "জরুরি বায়ার হেল্পলাইন"}</span>
              </span>
              <p>
                {lang === "en"
                  ? "For inquiries or Title Document verification, contact our desk:"
                  : "যেকোনো অনুসন্ধান বা দাগ ভেরিফিকেশনের জন্য সরাসরি যোগাযোগ করুন:"}
              </p>
              <ContactItem
                type="phone"
                value={contact.phone}
                iconClassName="text-[16px] text-primary"
                textClassName="font-numerical-data text-primary font-bold"
              />
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
