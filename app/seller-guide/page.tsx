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
  const alternates = buildAlternates("/seller-guide", lang);
  const title =
    lang === "en"
      ? "Seller Guide & Privacy Protocol | PropertyDesk"
      : "বিক্রেতা গাইড ও নিরাপত্তা প্রটোকল | প্রপার্টিডেস্ক";
  const description =
    lang === "en"
      ? "Institutional guidelines for land and property sellers in Chattogram."
      : "চট্টগ্রামে জমি ও প্রপার্টি বিক্রেতাদের জন্য প্রাতিষ্ঠানিক নির্দেশিকা ও গোপনীয়তা নীতিমালা।";

  return {
    title,
    description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/seller-guide", lang, title, description),
  };
}

export default async function SellerGuidePage() {
  const lang = await getLang();
  const [contact, heroTitle, heroSubtitle, guideContent] = await Promise.all([
    getContactSettings(),
    getContent("seller_guide_hero_title", lang),
    getContent("seller_guide_hero_subtitle", lang),
    getContent("seller_guide_body", lang),
  ]);

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full bg-surface-container-low py-space-xl px-margin-mobile lg:px-margin border-b border-surface-container">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-space-sm">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container flex items-center justify-center font-bold">
              <Icon name="real_estate_agent" className="text-[18px]" />
            </span>
            <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
              {lang === "en"
                ? "Seller Orientation & Confidentiality Protocol"
                : "বিক্রেতা পরিচিতি ও প্রাতিষ্ঠানিক প্রটোকল"}
            </span>
            <AdminPencilLink contentKey="seller_guide_hero_title" page="seller-guide" />
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary font-bold">
            {heroTitle}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
            {heroSubtitle}
            <AdminPencilLink contentKey="seller_guide_hero_subtitle" page="seller-guide" />
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-margin-mobile lg:px-margin py-space-xl">
        <GuideRoleSwitcher currentRole="seller" lang={lang} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
          <div className="lg:col-span-8 bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-sm border border-surface-container">
            <div className="flex items-center justify-between mb-space-md border-b border-surface-container pb-space-sm">
              <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
                {lang === "en" ? "Seller Guidelines" : "বিক্রেতা গাইড ও নিয়মাবলী (Verified Guidelines)"}
              </span>
              <AdminPencilLink contentKey="seller_guide_body" page="seller-guide" />
            </div>
            <SafeContent text={guideContent} />
          </div>

          <div className="lg:col-span-4 flex flex-col gap-space-md sticky top-20">
            <div className="bg-primary text-on-primary p-space-lg rounded-xl shadow-md flex flex-col gap-space-sm">
              <span className="text-xs uppercase tracking-wider text-secondary-container font-bold">
                {lang === "en" ? "Direct Property Listing" : "সরাসরি প্রপার্টি পোস্ট করুন"}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-primary font-bold">
                {lang === "en"
                  ? "Looking to sell verified property at true value?"
                  : "আপনার জমি বা প্রপার্টি সঠিক মূল্যে বিক্রি করতে চান?"}
              </h3>
              <p className="text-xs text-on-primary/80 leading-relaxed">
                {lang === "en"
                  ? "List directly without broker spam. Verified buyers, zero commission leakage, and total privacy guarantee."
                  : "কোনো ব্রোকার ঝামেলা ছাড়া সরাসরি ভেরিফাইড ক্রেতাদের সাথে সংযোগ। শতভাগ গোপনীয়তা ও আইনি সুরক্ষা।"}
              </p>
              <Link
                href="/post-property"
                className="mt-2 px-space-md py-2.5 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-all text-sm font-bold rounded-lg text-center shadow-xs"
              >
                {lang === "en" ? "List Your Property" : "প্রপার্টি পোস্ট করুন"}
              </Link>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-surface-container flex flex-col gap-space-xs text-xs text-on-surface-variant">
              <span className="font-bold text-primary flex items-center gap-1">
                <Icon name="support_agent" className="text-[16px] text-secondary" />
                <span>{lang === "en" ? "Direct Seller Helpline" : "জরুরি বিক্রেতা হেল্পলাইন"}</span>
              </span>
              <p>
                {lang === "en"
                  ? "For listing assistance or privacy verification, contact our executive desk:"
                  : "লিস্টিং সহায়তা বা প্রাতিষ্ঠানিক ভেরিফিকেশনের জন্য সরাসরি যোগাযোগ করুন:"}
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

