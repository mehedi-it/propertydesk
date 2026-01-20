import type { Metadata } from "next";
import { LocalizedLink as Link, ContactItem, Icon } from "@/components/ui";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { getContent } from "@/lib/content/service";
import { AdminPencilLink } from "@/components/content/admin-pencil-link";
import { getLang } from "@/lib/i18n/server";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const alternates = buildAlternates("/about", lang);
  const title = lang === "en" ? "About Us | PropertyDesk" : "আমাদের সম্পর্কে | প্রপার্টিডেস্ক";
  const description =
    lang === "en"
      ? "PropertyDesk — Chattogram's trusted real estate platform overview and policies."
      : "প্রপার্টিডেস্ক — চট্টগ্রামের অ্যাডমিন-নিয়ন্ত্রিত প্রাতিষ্ঠানিক রিয়েল এস্টেট প্ল্যাটফর্মের রূপরেখা ও নীতিমালা।";

  return {
    title,
    description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/about", lang, title, description),
  };
}

export default async function Page() {
  const lang = await getLang();
  const [contact, heroTitle, heroSubtitle, missionTitle, missionDesc] = await Promise.all([
    getContactSettings(),
    getContent("about_hero_title", lang),
    getContent("about_hero_subtitle", lang),
    getContent("about_mission_title", lang),
    getContent("about_mission_desc", lang),
  ]);

  const officeAddress =
    lang === "en"
      ? "Chawkbazar, Chattogram, Bangladesh."
      : contact.office_address;

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full bg-surface">
        <div className="flex flex-col w-full">
          {/* Top Utility Context / Breadcrumb Bar */}
          <section className="w-full bg-surface-container-low py-space-sm px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-space-sm">
              <div className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                <Link href="/" className="hover:text-primary transition-colors flex items-center gap-0.5">
                  <Icon name="home" className="text-[15px]" />
                  <span>{lang === "en" ? "Home" : "হোম"}</span>
                </Link>
                <span>/</span>
                <span className="text-primary font-bold">
                  {lang === "en" ? "About PropertyDesk & Institutional Framework" : "আমাদের সম্পর্কে ও প্রাতিষ্ঠানিক রূপরেখা"}
                </span>
              </div>
              <div className="flex items-center gap-space-md">
                <div className="flex items-center gap-space-xs text-label-sm font-label-sm text-secondary bg-surface-container px-space-sm py-0.5 rounded-full font-semibold">
                  <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                  <span>{lang === "en" ? "Chattogram Property Platform" : "চট্টগ্রাম প্রপার্টি প্ল্যাটফর্ম"}</span>
                </div>
                <span className="text-label-sm font-label-sm text-on-surface-variant hidden md:inline"></span>
              </div>
            </div>
          </section>

          {/* Hero Section: Institutional Authority Deck */}
          <section className="w-full bg-surface py-space-xl px-margin-mobile lg:px-margin relative overflow-hidden">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center relative z-10">
              <div className="lg:col-span-8 flex flex-col gap-space-md">
                <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs bg-primary-container text-on-primary rounded font-label-sm text-label-sm w-fit uppercase tracking-wider">
                  <Icon name="shield" className="text-[14px] text-secondary-container" />
                  <span>ADMIN-GOVERNED CHATTOGRAM LAND REGISTRY</span>
                </div>
                <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight font-bold flex items-center flex-wrap gap-2">
                  <span>{heroTitle}</span>
                  <AdminPencilLink contentKey="about_hero_title" page="about" />
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
                  {heroSubtitle}
                  <AdminPencilLink contentKey="about_hero_subtitle" page="about" />
                </p>
                {/* Direct Action Anchors */}
                <div className="flex flex-wrap items-center gap-space-md mt-space-sm">
                  <Link
                    href="/properties"
                    className="px-space-xl py-space-md bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-all font-label-lg text-label-lg rounded font-bold shadow-md flex items-center gap-space-xs"
                  >
                    <span>{lang === "en" ? "Browse Verified Listings" : "যাচাইকৃত লিস্টিং সমূহ দেখুন"}</span>
                    <Icon name="arrow_forward" className="text-[18px]" />
                  </Link>
                  <Link
                    href="/developers"
                    className="px-space-xl py-space-md bg-surface-container text-primary hover:bg-surface-container-high transition-all font-label-lg text-label-lg rounded font-semibold flex items-center gap-space-xs"
                  >
                    <Icon name="domain_verification" className="text-[18px]" />
                    <span>{lang === "en" ? "Institutional Developer Model" : " প্রাতিষ্ঠানিক ডেভেলপার মডেল"}</span>
                  </Link>
                </div>
              </div>

              {/* Right Blueprint / Seal Panel */}
              <div className="lg:col-span-4 flex flex-col gap-space-md">
                <div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center justify-between pb-space-sm bg-surface-container-low p-space-sm rounded">
                    <div className="flex items-center gap-space-xs">
                      <Icon name="account_balance" className="text-primary text-[20px]" />
                      <span className="font-label-md text-label-md text-primary font-bold">
                        {lang === "en" ? "Governance Framework" : "আইনগত নিয়ন্ত্রণ রূপরেখা"}
                      </span>
                    </div>
                    <span className="font-label-sm text-label-sm text-secondary font-bold uppercase">Official Desk</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {lang === "en"
                      ? "PropertyDesk operates a verified land database in direct compliance with land administration and urban zoning regulations in Chaktai, Agrabad C/A, Nasirabad, and Panchlaish."
                      : "PropertyDesk সরাসরি চাক্তাই, আগ্রাবাদ সি/এ, নাসিরাবাদ এবং পাঁচলাইশ অঞ্চলের ভূমি প্রশাসন এবং উন্নয়ন বিধিমালা অনুসরণ করে সংরক্ষিত ডেটাবেজ দ্বারা পরিচালিত।"}
                  </p>
                  <div className="grid grid-cols-2 gap-space-sm pt-space-xs">
                    <div className="bg-surface-container p-space-sm rounded">
                      <span className="font-label-sm text-label-sm text-on-surface-variant block">
                        {lang === "en" ? "CS / RS / BS Records" : "সি.এস / আর.এস / বি.এস"}
                      </span>
                      <span className="font-numerical-data text-numerical-data text-primary font-bold">
                        {lang === "en" ? "100% Tripartite Audit" : "১০০% ত্রিমুখী অডিট"}
                      </span>
                    </div>
                    <div className="bg-surface-container p-space-sm rounded">
                      <span className="font-label-sm text-label-sm text-on-surface-variant block">
                        {lang === "en" ? "Public Photographs" : "পাবলিক ছবি প্রদর্শন"}
                      </span>
                      <span className="font-numerical-data text-numerical-data text-error font-bold">
                        {lang === "en" ? "Strictly Prohibited" : "সম্পূর্ণ নিষিদ্ধ"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Institutional Metrics Tape */}
          <section className="w-full bg-primary py-space-xl px-margin-mobile lg:px-margin text-on-primary">
            <div className="max-w-[1600px] mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
                <div className="bg-primary-container p-space-lg rounded flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-secondary-container uppercase font-bold tracking-wider">
                      Scrutinized Assets
                    </span>
                    <Icon name="verified" className="text-secondary-container text-[20px]" />
                  </div>
                  <span className="font-headline-xl text-headline-xl text-on-primary font-bold mt-space-xs">
                    {lang === "en" ? "BDT 540+ Cr" : "৳ ৫৪০+ কোটি"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-primary-container">
                    {lang === "en" ? "Vetted and audited land & commercial portfolios" : "যাচাইকৃত ও নিরীক্ষিত জমি এবং বাণিজ্যিক প্রকল্প"}
                  </span>
                </div>
                <div className="bg-primary-container p-space-lg rounded flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-secondary-container uppercase font-bold tracking-wider">
                      Active Portfolio
                    </span>
                    <Icon name="format_list_bulleted" className="text-secondary-container text-[20px]" />
                  </div>
                  <span className="font-headline-xl text-headline-xl text-on-primary font-bold mt-space-xs">
                    {lang === "en" ? "184+" : "১৮৪ টি"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-primary-container">
                    {lang === "en" ? "Direct admin-approved active listing matrix" : "সরাসরি অ্যাডমিন-অনুমোদিত সক্রিয় লিস্টিং ম্যাট্রিক্স"}
                  </span>
                </div>
                <div className="bg-primary-container p-space-lg rounded flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-secondary-container uppercase font-bold tracking-wider">
                      Legal Experience
                    </span>
                    <Icon name="gavel" className="text-secondary-container text-[20px]" />
                  </div>
                  <span className="font-headline-xl text-headline-xl text-on-primary font-bold mt-space-xs">
                    {lang === "en" ? "15+ Years" : "১৫+ বছর"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-primary-container">
                    {lang === "en" ? "Chattogram land registry specialists and legal team" : "চট্টগ্রাম ল্যান্ড রেকর্ডস বিশেষজ্ঞ ও সিনিয়র আইনজীবী দল"}
                  </span>
                </div>
                <div className="bg-primary-container p-space-lg rounded flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-secondary-container uppercase font-bold tracking-wider">
                      Fraud Margin
                    </span>
                    <Icon name="security" className="text-secondary-container text-[20px]" />
                  </div>
                  <span className="font-headline-xl text-headline-xl text-on-primary font-bold mt-space-xs">0%</span>
                  <span className="font-body-sm text-body-sm text-on-primary-container">
                    {lang === "en" ? "Zero fraudulent brokers and unverified listings" : "অসাধু মধ্যস্বত্বভোগী ও ফেক বিজ্ঞাপনমুক্ত নিশ্চয়তা"}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Core Mission & Operational Philosophy */}
          <section className="w-full bg-surface-container-low py-space-xl px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
              <div className="lg:col-span-6 flex flex-col gap-space-md">
                <span className="font-label-md text-label-md text-secondary font-bold uppercase tracking-wider">
                  OUR PHILOSOPHY &amp; OBJECTIVES
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary font-bold">
                  {missionTitle || (lang === "en" ? "Why PropertyDesk Was Founded to Replace Conventional Brokerages" : "কেন সনাতন ব্রোকারেজ বাতিল করে PropertyDesk প্রতিষ্ঠিত হলো?")}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {missionDesc || (lang === "en"
                    ? "For decades, property buyers and landowners in Chattogram suffered from artificial price inflation, disputed plot boundaries, and unauthorized advertisements by unvetted broker syndicates. PropertyDesk establishes direct institutional governance and complete transparency."
                    : "চট্টগ্রামের বাণিজ্যিক কেন্দ্র ও আবাসিক প্লট ক্রয়ে বহু দশক ধরে ক্রেতা ও জমিমালিকগণ সাধারণ ব্রোকার সিন্ডিকেটের কৃত্রিম দাম বৃদ্ধি, ভুল ঠিকানা, এবং অনুমতিহীন বিজ্ঞাপনের শিকার হয়েছেন। PropertyDesk প্রচলিত দালালতন্ত্রকে সম্পূর্ণ সরিয়ে প্রাতিষ্ঠানিক জবাবদিহিতা প্রতিষ্ঠা করেছে।")}
                </p>
                <div className="flex flex-col gap-space-sm pt-space-xs">
                  <div className="flex items-start gap-space-sm bg-surface-container-lowest p-space-md rounded shadow-sm">
                    <div className="w-8 h-8 rounded bg-primary-container text-secondary-container flex items-center justify-center shrink-0 font-bold">1</div>
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-primary font-bold">
                        {lang === "en" ? "Objective Data Verification" : "নিরপেক্ষ ডেটা যাচাই"}
                      </span>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {lang === "en"
                          ? "No misleading photographs. Only verified CS, RS, BS Title Documents, mutation documents, and urban planning FAR specifications."
                          : "পাবলিক প্ল্যাটফর্মে কোনো মনগড়া বা প্রলুব্ধকারী ফটো থাকবে না। শুধুমাত্র যাচাইকৃত সিএস, আরএস, বিএস কাগজপত্র ও আরবান প্ল্যানিং ডেটা পরিবেশন করা হয়।"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-space-sm bg-surface-container-lowest p-space-md rounded shadow-sm">
                    <div className="w-8 h-8 rounded bg-primary-container text-secondary-container flex items-center justify-center shrink-0 font-bold">2</div>
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-primary font-bold">
                        {lang === "en" ? "Zero Public Contact Leakage" : "কোনো পাবলিক ফোন নম্বর নেই"}
                      </span>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {lang === "en"
                          ? "Landowner and buyer identities are strictly confidential. Every transaction is coordinated through PropertyDesk's administrative desk."
                          : "মালিক কিংবা ক্রেতার পরিচয় পাবলিক করা হয় না। প্রতিটি ইনকোয়ারি PropertyDesk এর অফিশিয়াল কনসোর্টিয়াম ডেস্কের মাধ্যমে পরিচালিত হয়।"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="bg-surface-container-lowest p-space-lg rounded shadow-md flex flex-col gap-space-lg relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="font-label-lg text-label-lg text-primary font-bold">
                        {lang === "en" ? "Institutional Transaction Workflow" : "প্রাতিষ্ঠানিক লেনদেন পর্যবেক্ষণ ডাটাফ্লো"}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Admin Validation vs Conventional Broker Flow
                      </span>
                    </div>
                    <span className="px-space-sm py-0.5 rounded bg-surface-container text-secondary font-label-sm text-label-sm font-bold">
                      Audit Standard
                    </span>
                  </div>
                  <div className="w-full bg-surface-container-low p-space-md rounded flex flex-col gap-space-md">
                    <div className="flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant">
                      <span>{lang === "en" ? "1. Deed Submission" : "১. দলিল সাবমিশন"}</span>
                      <span>{lang === "en" ? "2. Admin Record Audit" : "২. অ্যাডমিন দাগ স্ক্রুটিনি"}</span>
                      <span>{lang === "en" ? "3. Supervised Site Visit" : "৩. অফিশিয়াল সাইট ভিজিট"}</span>
                      <span>{lang === "en" ? "4. Deal Completion" : "৪. ডিল সম্পন্ন"}</span>
                    </div>
                    <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden flex">
                      <div className="bg-primary w-1/4 h-full"></div>
                      <div className="bg-secondary-container w-1/4 h-full"></div>
                      <div className="bg-tertiary-container w-1/4 h-full"></div>
                      <div className="bg-secondary w-1/4 h-full"></div>
                    </div>
                    <div className="grid grid-cols-2 gap-space-md pt-space-xs text-body-sm font-body-sm text-on-surface-variant">
                      <div className="bg-surface-container-lowest p-space-sm rounded">
                        <span className="font-label-md text-label-md text-primary font-bold block mb-1">
                          {lang === "en" ? "Conventional Method" : "প্রচলিত পদ্ধতি"}
                        </span>
                        <span className="text-error font-medium">
                          {lang === "en"
                            ? "10+ unvetted middlemen, counterfeit deeds, unauthorized commissions."
                            : "১০+ মধ্যস্বত্বভোগী, নকল কাগজপত্র, অতিরিক্ত কমিশন দাবি।"}
                        </span>
                      </div>
                      <div className="bg-surface-container-lowest p-space-sm rounded">
                        <span className="font-label-md text-label-md text-primary font-bold block mb-1">
                          {lang === "en" ? "PropertyDesk Method" : "PropertyDesk পদ্ধতি"}
                        </span>
                        <span className="text-primary font-medium">
                          {lang === "en"
                            ? "Direct database, zero broker cartels, contractual legal protection."
                            : "সরাসরি ডেটাবেজ, জিরো দালাল সিন্ডিকেট, স্থায়ী লিগ্যাল সুরক্ষা।"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-space-sm text-label-sm font-label-sm text-on-surface-variant bg-surface-container p-space-sm rounded">
                    <Icon name="verified_user" className="text-[18px] text-secondary" />
                    <span>
                      {lang === "en"
                        ? "Governed according to Chattogram Land Registration Complex and CDA Masterplan standards."
                        : "চট্টগ্রাম জেলা রেজিস্ট্রেশন কমপ্লেক্স ও সিডিএ (CDA) মাস্টার প্ল্যানের মানদণ্ড অনুযায়ী পরিচালিত।"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4 Core Pillars of Trust */}
          <section className="w-full bg-surface py-space-xl px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto flex flex-col gap-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-md text-label-md text-secondary font-bold uppercase tracking-wider">
                    FOUNDATION OF INTEGRITY
                  </span>
                  <h2 className="font-headline-xl text-headline-xl text-primary font-bold">
                    {lang === "en" ? "4 Institutional Pillars of Trust" : "বিশ্বস্ততার ৪টি মূল প্রাতিষ্ঠানিক ভিত্তি"}
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-lg">
                  {lang === "en"
                    ? "Our foundational governance architecture ensuring risk-free and legally verified real estate transactions in Chattogram."
                    : "চট্টগ্রামের জমি ও বাণিজ্যিক রিয়েল এস্টেটে বিনিয়োগের শতভাগ ঝুঁকিহীন ও নিয়ন্ত্রিত পরিবেশ নিশ্চিত করতে আমাদের কাঠামোগত নীতিমালা।"}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
                {/* Pillar 1 */}
                <div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col gap-space-md hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <Icon name="policy" className="text-[24px]" />
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary font-bold">
                    {lang === "en" ? "Pillar 01" : "ভিত্তি ০১"}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    {lang === "en" ? "100% Deed & Title Document Scrutiny" : "১০০% মালিকানা দলিল ও নামজারি নিরীক্ষা"}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "CS, RS, and BS survey vetting, mutation records audit, and updated municipal land tax clearance verified by our legal desk."
                      : "প্রতিটি প্লটের সি.এস, আর.এস এবং বি.এস দাগ যাচাই, নামজারি (Mutation) পর্চা নিরীক্ষা এবং হালনাগাদ খাজনা রশিদ আমাদের লিগ্যাল ডেস্ক দ্বারা যাচাইকৃত।"}
                  </p>
                  <div className="mt-auto pt-space-sm bg-surface-container-low p-space-xs rounded text-label-sm font-label-sm text-primary font-semibold flex items-center gap-1">
                    <Icon name="check_circle" className="text-[14px] text-secondary" />
                    <span>{lang === "en" ? "3-Tier Data Verification" : "৩-স্তরের ডেটা ভেরিফিকেশন"}</span>
                  </div>
                </div>

                {/* Pillar 2 */}
                <div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col gap-space-md hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <Icon name="lock" className="text-[24px]" />
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary font-bold">
                    {lang === "en" ? "Pillar 02" : "ভিত্তি ০২"}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    {lang === "en" ? "Absolute Privacy & Principal Protection" : "সম্পূর্ণ গোপনীয়তা ও ক্রেতা সুরক্ষা"}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Landowner personal phone numbers are never made public. Zero unsolicited broker phone calls. Both parties operate under strict NDA."
                      : "মালিকের ব্যক্তিগত ফোন নম্বর উন্মুক্ত নয়। কোনো তৃতীয় পক্ষের ব্রোকার কল করে অযথা বিভ্রান্ত করতে পারবে না। ক্রেতা ও বিক্রেতার পরিচয় সম্পূর্ণ সুরক্ষিত।"}
                  </p>
                  <div className="mt-auto pt-space-sm bg-surface-container-low p-space-xs rounded text-label-sm font-label-sm text-primary font-semibold flex items-center gap-1">
                    <Icon name="check_circle" className="text-[14px] text-secondary" />
                    <span>{lang === "en" ? "Zero Cold Calling / Zero Spam" : "জিরো কোল্ড কলিং / জিরো স্প্যাম"}</span>
                  </div>
                </div>

                {/* Pillar 3 */}
                <div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col gap-space-md hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <Icon name="hub" className="text-[24px]" />
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary font-bold">
                    {lang === "en" ? "Pillar 03" : "ভিত্তি ০৩"}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    {lang === "en" ? "Algorithmic Matching Engine" : "অ্যালগরিদমিক ম্যাচিং সিস্টেম"}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Zero personal bias. Automated algorithmic property matching driven by location, budget, road frontage width, and FAR parameters."
                      : "কোনো ব্যক্তিগত পক্ষপাতিত্ব নয়। এলাকা, বাজেট, রাস্তা প্রশস্ততা এবং অনুমোদিত ফ্লোর এরিয়া রেশিও (FAR) অনুযায়ী স্বয়ংক্রিয় প্রপার্টি ম্যাচিং সমাধান।"}
                  </p>
                  <div className="mt-auto pt-space-sm bg-surface-container-low p-space-xs rounded text-label-sm font-label-sm text-primary font-semibold flex items-center gap-1">
                    <Icon name="check_circle" className="text-[14px] text-secondary" />
                    <span>{lang === "en" ? "Mathematical Equity Engine" : "নিরেপক্ষ গাণিতিক সমীকরণ"}</span>
                  </div>
                </div>

                {/* Pillar 4 */}
                <div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col gap-space-md hover:shadow-md transition-shadow relative overflow-hidden group">
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <Icon name="how_to_reg" className="text-[24px]" />
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary font-bold">
                    {lang === "en" ? "Pillar 04" : "ভিত্তি ০৪"}
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                    {lang === "en" ? "Admin-Supervised Site Visits" : "অ্যাডমিন-পরিচালিত সাইট ভিজিট"}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "No unauthorized visits or disturbance on-site. Scheduled physical inspections are supervised by official PropertyDesk field officers."
                      : "অনুমতিহীন কোনো লোক সাইটে যেয়ে বিশৃঙ্খলা তৈরি করতে পারে না। PropertyDesk এর অফিশিয়াল ফিল্ড অফিসারদের তত্ত্বাবধানে প্রপার্টি পরিদর্শন পরিচালিত হয়।"}
                  </p>
                  <div className="mt-auto pt-space-sm bg-surface-container-low p-space-xs rounded text-label-sm font-label-sm text-primary font-semibold flex items-center gap-1">
                    <Icon name="check_circle" className="text-[14px] text-secondary" />
                    <span>{lang === "en" ? "Scheduled & Secured Inspection" : "নির্ধারিত সময় ও নিরাপদ সমাপন"}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Document Verification Process (কাগজপত্র যাচাই প্রক্রিয়া) */}
          <section className="w-full bg-surface-container-low py-space-xl px-margin-mobile lg:px-margin border-y border-surface-container">
            <div className="max-w-[1600px] mx-auto flex flex-col gap-space-xl">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-wider">
                    <Icon name="fact_check" className="text-[18px]" />
                    <span>{lang === "en" ? "Rigorous Due Diligence" : "আইনি নিরাপত্তা ও নিরীক্ষা"}</span>
                  </div>
                  <h2 className="font-headline-xl text-headline-xl text-primary font-bold">
                    {lang === "en" ? "6-Step Legal Document Verification Process" : "কাগজপত্র যাচাইয়ের ৬টি অপরিহার্য ধাপ"}
                  </h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                  {lang === "en"
                    ? "Before any listing is published or transaction proceeds, our legal compliance team conducts exhaustive multi-tier verification."
                    : "কোনো প্রপার্টি তালিকাভুক্ত বা হস্তান্তরের পূর্বে আমাদের লিগ্যাল টিম ৬টি ধাপে মূল নথিপত্র পুঙ্খানুপুঙ্খভাবে যাচাই করে।"}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
                {/* Step 1 */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl border border-surface-container shadow-xs flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container font-bold text-sm flex items-center justify-center font-numerical-data">
                      {lang === "en" ? "1" : "১"}
                    </span>
                    <Icon name="description" className="text-secondary text-[22px]" />
                  </div>
                  <h3 className="font-bold text-base text-primary">
                    {lang === "en" ? "1. Original Title Deed & Baya Scrutiny" : "১. মূল দলিল ও বায়া দলিল পর্যালোচনা"}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Cross-checking the registered original title deed, chain deeds (baya), registration vol/page entries, and sub-registry index records."
                      : "রেজিস্ট্রি অফিসের বালাম বহি, মূল কবলা দলিল এবং পূর্ববর্তী বায়া দলিলের ধারাবাহিক মালিকানা সিলসিলা নিখুঁতভাবে মেলানো হয়।"}
                  </p>
                </div>

                {/* Step 2 */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl border border-surface-container shadow-xs flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container font-bold text-sm flex items-center justify-center font-numerical-data">
                      {lang === "en" ? "2" : "২"}
                    </span>
                    <Icon name="policy" className="text-secondary text-[22px]" />
                  </div>
                  <h3 className="font-bold text-base text-primary">
                    {lang === "en" ? "2. Khatiyan Chain (CS, RS & BS)" : "২. কাগজপত্র ধারাবাহিকতা (CS, RS ও BS)"}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Verifying historic CS, SA, RS and recent BS khatiyan records to confirm uninterrupted lineage, plot numbers, and exact shares."
                      : "সিএস, এসএ, আরএস থেকে শুরু করে সিটি/বিএস কাগজপত্র পর্যন্ত দাগ ও হিস্যার ধারাবাহিকতা যাচাই করে মালিকানা নিশ্চিতকরণ।"}
                  </p>
                </div>

                {/* Step 3 */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl border border-surface-container shadow-xs flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container font-bold text-sm flex items-center justify-center font-numerical-data">
                      {lang === "en" ? "3" : "৩"}
                    </span>
                    <Icon name="assignment_turned_in" className="text-secondary text-[22px]" />
                  </div>
                  <h3 className="font-bold text-base text-primary">
                    {lang === "en" ? "3. Mutation & DCR Audit (AC Land)" : "৩. নামজারি ও জমাভাগ (Mutation & DCR)"}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Auditing AC Land mutation Title Document, DCR (Duplicate Carbon Receipt), and current fiscal land tax receipts in the current owner's name."
                      : "সহকারী কমিশনার (ভূমি) কার্যালয়ের নামজারি কাগজপত্র, ডিসিআর ও হাল সনের ভূমি উন্নয়ন কর পরিশোধের সত্যতা নিরূপণ।"}
                  </p>
                </div>

                {/* Step 4 */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl border border-surface-container shadow-xs flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container font-bold text-sm flex items-center justify-center font-numerical-data">
                      {lang === "en" ? "4" : "৪"}
                    </span>
                    <Icon name="verified_user" className="text-secondary text-[22px]" />
                  </div>
                  <h3 className="font-bold text-base text-primary">
                    {lang === "en" ? "4. Non-Encumbrance Audit (NEC)" : "৪. নির্দায় সনদ ও দায়মুক্ততা (NEC)"}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Searching sub-registry records for 12 to 30 years to guarantee zero mortgages, court injunctions, bank liens, or prior sales."
                      : "সাব-রেজিস্ট্রি অফিসে ১২ থেকে ৩০ বছরের রেকর্ড তল্লাশি করে ব্যাংক দায়, লিয়েন, আদালতের স্থগিতাদেশ বা দ্বৈত বিক্রিমুক্ত নিশ্চিতকরণ।"}
                  </p>
                </div>

                {/* Step 5 */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl border border-surface-container shadow-xs flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container font-bold text-sm flex items-center justify-center font-numerical-data">
                      {lang === "en" ? "5" : "৫"}
                    </span>
                    <Icon name="map" className="text-secondary text-[22px]" />
                  </div>
                  <h3 className="font-bold text-base text-primary">
                    {lang === "en" ? "5. Physical Demarcation & Possession" : "৫. সরেজমিন সীমানা ও দখল যাচাই"}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Physical field inspection to verify actual site boundaries, road access width, neighboring property alignment, and peaceful possession."
                      : "দলিলের দাগ ও পরিমাপের সাথে বাস্তব সীমানা, রাস্তার বাস্তব প্রশস্ততা এবং বিক্রেতার নিরঙ্কুশ শান্তিময় দখল নিশ্চিতকরণ।"}
                  </p>
                </div>

                {/* Step 6 */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl border border-surface-container shadow-xs flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container font-bold text-sm flex items-center justify-center font-numerical-data">
                      {lang === "en" ? "6" : "৬"}
                    </span>
                    <Icon name="gavel" className="text-secondary text-[22px]" />
                  </div>
                  <h3 className="font-bold text-base text-primary">
                    {lang === "en" ? "6. CDA & Urban Zoning Compliance" : "৬. সিডিএ অনুমোদন ও মাস্টারপ্ল্যান কমপ্লায়েন্স"}
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "CDA masterplan road setback clearance, FAR (Floor Area Ratio) feasibility, and institutional joint-venture contract legality."
                      : "চট্টগ্রাম উন্নয়ন কর্তৃপক্ষ (CDA) মাস্টারপ্ল্যান, ড্রেনেজ বা রোড ওয়াইডেনিং অধিগ্রহণ ঝুঁকি ও নির্মাণ অনুমোদনের সম্ভাব্যতা যাচাই।"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Ecosystem Overview */}
          <section className="w-full bg-surface-container-low py-space-xl px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto flex flex-col gap-space-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
                <div className="lg:col-span-7 flex flex-col gap-space-md">
                  <span className="font-label-md text-label-md text-secondary font-bold uppercase tracking-wider">
                    ECOSYSTEM OVERVIEW
                  </span>
                  <h2 className="font-headline-xl text-headline-xl text-primary font-bold">
                    {lang === "en"
                      ? "Independent Agents & Corporate Developer Consortium"
                      : "ইন্ডিপেন্ডেন্ট এজেন্ট ও প্রাতিষ্ঠানিক ডেভেলপার কনসোর্টিয়াম"}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "PropertyDesk is not a property development firm itself; it is the joint operational governance platform connecting certified independent agents and Chattogram's premier corporate developers."
                      : "PropertyDesk সরাসরি কোনো ডেভেলপমেন্ট প্রতিষ্ঠান নয়, বরং এটি চট্টগ্রামের শীর্ষস্থানীয় স্বনামধন্য ডেভেলপার প্রতিষ্ঠানসমূহ এবং সার্টিফায়েড স্বাধীন এজেন্টদের যৌথ অপারেশনাল প্ল্যাটফর্ম।"}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md pt-space-xs">
                    <div className="bg-surface-container-lowest p-space-md rounded">
                      <span className="font-label-lg text-label-lg text-primary font-bold block mb-1">
                        {lang === "en" ? "Strict Administrative Oversight" : "কঠোর অ্যাডমিন নিরীক্ষা"}
                      </span>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {lang === "en"
                          ? "Every certified agent operates under strict institutional codes of conduct and the Chattogram Land Administration Act."
                          : "প্রত্যেক সার্টিফায়েড এজেন্টকে প্রাতিষ্ঠানিক কোড অফ কন্ডাক্ট এবং চট্টগ্রাম ল্যান্ড অ্যাক্ট মেনে লিস্টিং পরিচালনা করতে হয়।"}
                      </p>
                    </div>
                    <div className="bg-surface-container-lowest p-space-md rounded">
                      <span className="font-label-lg text-label-lg text-primary font-bold block mb-1">
                        {lang === "en" ? "Encrypted Document Vault" : "সংবেদনশীল নথি সুরক্ষা"}
                      </span>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        {lang === "en"
                          ? "Deed copies and ownership records remain locked from public view. Only verified institutional buyers are granted inspection access upon administrative clearance."
                          : "পাবলিক ভিউতে দলিলসমূহ লকড থাকে। কেবল যাচাইকৃত বায়িং পার্টিকে অ্যাডমিন কনফার্মেশনের মাধ্যমে দেখার অনুমোদন দেওয়া হয়।"}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-5 flex flex-col gap-space-md">
                  <div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col gap-space-md">
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-bold tracking-wider">
                      Aligned Developer Giants
                    </span>
                    <div className="grid grid-cols-2 gap-space-sm">
                      <div className="bg-surface-container p-space-md rounded flex flex-col items-center justify-center text-center gap-space-xs">
                        <span className="font-headline-sm text-headline-sm text-primary font-bold">EPIC</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Properties Ltd.</span>
                      </div>
                      <div className="bg-surface-container p-space-md rounded flex flex-col items-center justify-center text-center gap-space-xs">
                        <span className="font-headline-sm text-headline-sm text-primary font-bold">BTI</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Building Technology</span>
                      </div>
                      <div className="bg-surface-container p-space-md rounded flex flex-col items-center justify-center text-center gap-space-xs">
                        <span className="font-headline-sm text-headline-sm text-primary font-bold">CPDL</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Building Joy</span>
                      </div>
                      <div className="bg-surface-container p-space-md rounded flex flex-col items-center justify-center text-center gap-space-xs">
                        <span className="font-headline-sm text-headline-sm text-primary font-bold">Equity</span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">Property Mgmt.</span>
                      </div>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant text-center pt-space-xs">
                      {lang === "en"
                        ? "Our institutional data matrix facilitates joint ventures (JV) and corporate land banking acquisitions."
                        : "যৌথ উদ্যোগ (Joint Venture) ও ল্যান্ড ব্যাংক অধিগ্রহণে আমাদের ডেটা ম্যাট্রিক্স ব্যবহৃত হয়।"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Sourcing & Real Estate Mediation Track Record */}
          <section className="w-full bg-surface py-space-xl px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
              <div className="lg:col-span-7 flex flex-col gap-space-md">
                <div className="flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-wider">
                  <Icon name="handshake" className="text-[18px]" />
                  <span>{lang === "en" ? "Proven Field Expertise" : "চট্টগ্রামে মাঠপর্যায়ের অভিজ্ঞতা"}</span>
                </div>
                <h2 className="font-headline-xl text-headline-xl text-primary font-bold">
                  {lang === "en"
                    ? "Sourcing & Institutional Real Estate Mediation Track Record"
                    : "সোর্সিং ও রিয়েল এস্টেট মিডিয়েশন অভিজ্ঞতা"}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {lang === "en"
                    ? "Over 15+ years of dedicated on-the-ground real estate facilitation across Chattogram's prime commercial and residential sectors. We specialize in uniting genuine landowners with leading corporate developers and authenticated institutional buyers without intermediary harassment."
                    : "চট্টগ্রামের বাণিজ্যিক ও আবাসিক খাতে ১৫ বছরেরও বেশি সময় ধরে সরাসরি জমি ও প্রপার্টি সোর্সিং এবং সফল মিডিয়েশনের বিশ্বস্ত ট্র্যাক রেকর্ড। কোনো অননুমোদিত ব্রোকার সিন্ডিকেট ছাড়া জমি মালিক এবং কর্পোরেট ডেভেলপারদের মধ্যে স্বচ্ছ দ্বি-পাক্ষিক সমঝোতা প্রতিষ্ঠা করাই আমাদের বিশেষত্ব।"}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-2">
                  <div className="bg-surface-container-low p-space-md rounded-xl border border-surface-container flex flex-col gap-1">
                    <span className="font-bold text-primary text-sm">
                      {lang === "en" ? "Direct JV Deal Structuring" : "স্বচ্ছ জেভি (JV) মডেল প্রণয়ন"}
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      {lang === "en"
                        ? "Balanced ratio structuring, verified signing money agreements, and strict handover compliance with top developers."
                        : "মালিক ও ডেভেলপারের সুষম অংশীদারিত্ব, সাইনিং মানি ও সময়মতো হস্তান্তর নিশ্চিত করে চুক্তি প্রণয়ন।"}
                    </span>
                  </div>
                  <div className="bg-surface-container-low p-space-md rounded-xl border border-surface-container flex flex-col gap-1">
                    <span className="font-bold text-primary text-sm">
                      {lang === "en" ? "Commercial Land Banking" : "বাণিজ্যিক ও শিল্প ল্যান্ড ব্যাংক"}
                    </span>
                    <span className="text-xs text-on-surface-variant">
                      {lang === "en"
                        ? "Large parcel aggregation and title clearance across Agrabad, Nasirabad, Halishahar, and the Port corridor."
                        : "আগ্রাবাদ, নাসিরাবাদ, খুলশী, হালিশহর ও পোর্ট বেল্টে বৃহৎ পরিসরে নিষ্কণ্টক জমি সোর্সিং ও অধিগ্রহণ।"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-space-md">
                <div className="bg-surface-container-lowest p-space-lg rounded-xl border border-surface-container shadow-sm flex flex-col gap-4">
                  <div className="flex items-center justify-between pb-2 border-b border-surface-container">
                    <span className="font-bold text-primary text-sm">
                      {lang === "en" ? "Mediation Milestones" : "মিডিয়েশন সাফল্য সূচক"}
                    </span>
                    <span className="text-xs bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full">
                      Chattogram Focus
                    </span>
                  </div>
                  <div className="space-y-3 text-xs text-on-surface-variant">
                    <div className="flex items-start gap-2">
                      <Icon name="check_circle" className="text-secondary text-[16px] shrink-0 mt-0.5" />
                      <span>{lang === "en" ? "100+ successfully screened land titles and developmental proposals." : "১০০+ সফলভাবে অডিটকৃত জমির স্বত্ব ও ডেভেলপমেন্ট প্রস্তাবনা।"}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="check_circle" className="text-secondary text-[16px] shrink-0 mt-0.5" />
                      <span>{lang === "en" ? "Direct coordination with EPIC, BTI, CPDL and regional pioneers." : "শীর্ষস্থানীয় কর্পোরেট ডেভেলপারদের সাথে সরাসরি অফিসিয়াল যোগাযোগ।"}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="check_circle" className="text-secondary text-[16px] shrink-0 mt-0.5" />
                      <span>{lang === "en" ? "Complete mitigation of third-party extortion, fake deed fraud, and dispute risks." : "তৃতীয় পক্ষের চাঁদা, ভুয়া দলিল ও বিতর্কিত স্বত্বের ঝুঁকি শতভাগ নির্মূল।"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Leadership & Advisory Council */}
          <section className="w-full bg-surface py-space-xl px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto flex flex-col gap-space-xl">
              <div className="flex flex-col gap-space-xs text-center max-w-2xl mx-auto">
                <span className="font-label-md text-label-md text-secondary font-bold uppercase tracking-wider">
                  BOARD OF ADVISORS &amp; GOVERNANCE
                </span>
                <h2 className="font-headline-xl text-headline-xl text-primary font-bold">
                  {lang === "en" ? "Board of Advisors & Governance Panel" : "উপদেষ্টা পরিষদ ও গভর্ন্যান্স প্যানেল"}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {lang === "en"
                    ? "Regulatory oversight panel composed of land law authorities, structural engineers, and institutional registration consultants in Chattogram."
                    : "চট্টগ্রামের জমি আইন, স্ট্রাকচারাল মূল্যায়ন এবং প্রাতিষ্ঠানিক রেজিস্ট্রি বিশেষজ্ঞগণের সমন্বয়ে গঠিত নিয়ন্ত্রক প্যানেল।"}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {/* Advisor 1 */}
                <div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col gap-space-md hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-space-md">
                    <div className="w-14 h-14 rounded-full bg-primary-container text-secondary-container flex items-center justify-center font-headline-sm text-headline-sm font-bold">
                      MA
                    </div>
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-primary font-bold">
                        {lang === "en" ? "Barrister Mahfuzul Alam" : "ব্যারিস্টার মাহফুজুল আলম"}
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary font-semibold">
                        {lang === "en" ? "Senior Legal Consultant" : "সিনিয়র লিগ্যাল কনসালট্যান্ট"}
                      </span>
                    </div>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Chattogram District Court and Supreme Court of Bangladesh. 23 years of legal expertise in land governance, CS/RS dispute litigation, and deed authentication."
                      : "চট্টগ্রাম জজ কোর্ট এবং সুপ্রিম কোর্ট বাংলাদেশ। ভূমি ব্যবস্থাপনা আইন, সি.এস/আর.এস রেকর্ড মামলা এবং দলিলের সত্যতা নিরূপণে ২৩ বছরের আইনি অভিজ্ঞতা।"}
                  </p>
                  <div className="mt-auto pt-space-sm bg-surface-container p-space-xs rounded text-label-sm font-label-sm text-primary">
                    <span>
                      {lang === "en" ? "Portfolio: Deed Scrutiny & Legal Vetting Policy" : "দায়িত্ব: দলিল অডিট ও লিগ্যাল ভেটিং পলিসি"}
                    </span>
                  </div>
                </div>

                {/* Advisor 2 */}
                <div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col gap-space-md hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-space-md">
                    <div className="w-14 h-14 rounded-full bg-primary-container text-secondary-container flex items-center justify-center font-headline-sm text-headline-sm font-bold">
                      SR
                    </div>
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-primary font-bold">
                        {lang === "en" ? "Engr. Shafiqur Rahman (FIEB)" : "প্রকৌ. শফিকুর রহমান (FIEB)"}
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary font-semibold">
                        {lang === "en" ? "Structural & Valuation Specialist" : "স্ট্রাকচারাল ও ভ্যালুয়েশন স্পেশালিস্ট"}
                      </span>
                    </div>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Former Executive Engineer (CDA). Pioneer in soil bearing capacity audits, urban master planning, and commercial viability assessments for high-rise projects."
                      : "সাবেক নির্বাহী প্রকৌশলী (সিডিএ)। মাটির ভারবহন ক্ষমতা, আরবান প্ল্যানিং এবং হাই-রাইজ ডেভেলপার প্রকল্পের বাণিজ্যিক সম্ভাব্যতা যাচাইয়ে অগ্রণী ভূমিকা পালন করেন।"}
                  </p>
                  <div className="mt-auto pt-space-sm bg-surface-container p-space-xs rounded text-label-sm font-label-sm text-primary">
                    <span>
                      {lang === "en" ? "Portfolio: Land Valuation & FAR Feasibility" : "দায়িত্ব: ল্যান্ড ভ্যালুয়েশন ও FAR সম্ভাব্যতা"}
                    </span>
                  </div>
                </div>

                {/* Advisor 3 */}
                <div className="bg-surface-container-lowest p-space-lg rounded shadow-sm flex flex-col gap-space-md hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-space-md">
                    <div className="w-14 h-14 rounded-full bg-primary-container text-secondary-container flex items-center justify-center font-headline-sm text-headline-sm font-bold">
                      NC
                    </div>
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-headline-sm text-primary font-bold">
                        {lang === "en" ? "Nasiruddin Chowdhury" : "নাসিরুদ্দিন চৌধুরী"}
                      </span>
                      <span className="font-label-sm text-label-sm text-secondary font-semibold">
                        {lang === "en" ? "Registry Compliance Director" : "রেজিস্ট্রি কমপ্লায়েন্স ডিরেক্টর"}
                      </span>
                    </div>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Institutional investor & land aggregation strategist. Specialist in mega-project contracts and development agreements across Agrabad, Nasirabad, and the Port corridor."
                      : "বৃহৎ প্রাতিষ্ঠানিক বিনিয়োগকারী ও ল্যান্ড অ্যাগ্রিগেশন স্ট্র্যাটেজিস্ট। আগ্রাবাদ, নাসিরাবাদ ও বন্দর এলাকার মেগা প্রকল্পের চুক্তি বাস্তবায়নে বিশেষজ্ঞ।"}
                  </p>
                  <div className="mt-auto pt-space-sm bg-surface-container p-space-xs rounded text-label-sm font-label-sm text-primary">
                    <span>
                      {lang === "en" ? "Portfolio: Consortium Governance & Deal Security" : "দায়িত্ব: প্রাতিষ্ঠানিক কনসোর্টিয়াম ও ডিল সিকিউরিটি"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Physical Registry Office */}
          <section className="w-full bg-surface-container-low py-space-xl px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
              <div className="lg:col-span-5 flex flex-col gap-space-md">
                <span className="font-label-md text-label-md text-secondary font-bold uppercase tracking-wider">
                  PHYSICAL PRESENCE
                </span>
                <h2 className="font-headline-lg text-headline-lg text-primary font-bold">
                  {lang === "en" ? "Chattogram Executive Headquarters" : "চট্টগ্রাম এক্সিকিউটিভ হেডকোয়ার্টার"}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                  {lang === "en"
                    ? "PropertyDesk maintains physical institutional offices and legal conference suites located in the central commercial corridor of Chattogram."
                    : "PropertyDesk কোনো ভার্চুয়াল অস্তিত্বহীন সাইট নয়। আমাদের স্থায়ী প্রাতিষ্ঠানিক দপ্তর ও লিগ্যাল কাউন্সিল রুম রয়েছে চট্টগ্রামের কেন্দ্রীয় অর্থনৈতিক পয়েন্টে।"}
                </p>
                <div className="bg-surface-container-lowest p-space-md rounded flex flex-col gap-space-sm shadow-sm">
                  <div className="flex items-start gap-space-sm">
                    <ContactItem
                      type="custom"
                      icon="person"
                      value={contact.client_representative || "Mehedi IT Solution"}
                      label={lang === "en" ? "Client Representative:" : "ক্লায়েন্ট প্রতিনিধি:"}
                      iconClassName="text-primary text-[20px] shrink-0 mt-0.5"
                      className="items-start"
                      textClassName="font-body-sm text-body-sm text-on-surface-variant font-semibold"
                    />
                  </div>
                  <div className="flex items-start gap-space-sm">
                    <ContactItem
                      type="address"
                      value={officeAddress}
                      label={lang === "en" ? "Office Address:" : "অফিস ঠিকানা:"}
                      iconClassName="text-primary text-[20px] shrink-0 mt-0.5"
                      className="items-start"
                      textClassName="font-body-sm text-body-sm text-on-surface-variant"
                    />
                  </div>
                  <div className="flex items-start gap-space-sm">
                    <ContactItem
                      type="hours"
                      value={lang === "en" ? "Sunday – Thursday: 9:00 AM – 8:00 PM" : contact.office_hours}
                      label={lang === "en" ? "Official Office Hours:" : "অফিসিয়াল সময়সূচী:"}
                      iconClassName="text-primary text-[20px] shrink-0 mt-0.5"
                      className="items-start"
                      textClassName="font-body-sm text-body-sm text-on-surface-variant"
                    />
                  </div>
                  <div className="flex items-start gap-space-sm">
                    <ContactItem
                      type="phone"
                      value={contact.phone}
                      label={lang === "en" ? "Direct Admin Hotline:" : "সরাসরি অ্যাডমিন হটলাইন:"}
                      iconClassName="text-primary text-[20px] shrink-0 mt-0.5"
                      className="items-start"
                      textClassName="font-numerical-data text-numerical-data text-primary font-bold hover:underline"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-space-sm pt-space-xs">
                  <Link
                    href="/contact"
                    className="px-space-lg py-space-sm bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg rounded font-semibold transition-all flex items-center gap-space-xs"
                  >
                    <span>{lang === "en" ? "Contact Us Directly" : "সরাসরি যোগাযোগ করুন"}</span>
                    <Icon name="arrow_forward" className="text-[16px]" />
                  </Link>
                </div>
              </div>

              {/* Map / Spatial Representation */}
              <div className="lg:col-span-7">
                <div className="bg-surface-container-lowest p-space-sm rounded shadow-md flex flex-col gap-space-xs">
                  <div className="flex items-center justify-between px-space-sm py-space-xs bg-surface-container rounded">
                    <span className="font-label-md text-label-md text-primary font-bold flex items-center gap-1">
                      <Icon name="my_location" className="text-[16px] text-secondary" />
                      <span>{lang === "en" ? "Chandgaon Executive Zone" : "চাদঁগাও পেপসি মোড় জোন"}</span>
                    </span>
                    <span className="text-label-sm text-label-sm text-on-surface-variant font-semibold">Chattogram</span>
                  </div>
                  <div
                    className="w-full h-80 bg-cover bg-center rounded relative overflow-hidden flex flex-col justify-end p-space-md"
                    data-alt="PropertyDesk Head Office Desk at Chandgaon Pepsi Gate, Chattogram"
                    data-location={officeAddress}
                  >
                    <div className="bg-primary/95 text-on-primary p-space-md rounded shadow-lg backdrop-blur flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-secondary-container font-bold">
                          {contact.company_name || "PropertyDesk"}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-primary">
                          {lang === "en" ? "Representative: " : "প্রতিনিধি: "}
                          {contact.client_representative || "Mehedi IT Solution"} • {officeAddress}
                        </span>
                      </div>
                      <div className="flex items-center gap-space-xs bg-surface-container-lowest/10 px-space-sm py-space-xs rounded">
                        <Icon name="verified" className="text-secondary-container text-[18px]" />
                        <span className="text-label-sm text-label-sm text-on-primary font-bold">Authorized Desk</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Final Institutional Commitment CTA */}
          <section className="w-full bg-primary-container text-on-primary py-space-xl px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-space-lg">
              <div className="flex flex-col gap-space-xs max-w-2xl">
                <span className="font-label-md text-label-md text-secondary-container font-bold uppercase tracking-wider">
                  FAIR &amp; DIRECT TRANSACTIONS
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-primary font-bold">
                  {lang === "en"
                    ? "Register Your Land or Developer Requirement Today"
                    : "আপনার প্রপার্টি কিংবা ডেভেলপার চাহিদা সরাসরি নথিভুক্ত করুন"}
                </h2>
                <p className="font-body-md text-body-md text-on-primary-container">
                  {lang === "en"
                    ? "Join our institutional exchange to engage in verified, middleman-free, and legally audited real estate transactions."
                    : "বিশ্বস্ত, শতভাগ যাচাইকৃত ও নিরাপদ লেনদেনে যুক্ত হতে আমাদের প্ল্যাটফর্মে আজই রেজিস্ট্রেশন সম্পন্ন করুন।"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-space-md shrink-0">
                <Link
                  href="/post-property"
                  className="px-space-xl py-space-md bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-all font-label-lg text-label-lg rounded font-bold shadow-md"
                >
                  {lang === "en" ? "Post Property" : "প্রপার্টি পোস্ট করুন"}
                </Link>
                <Link
                  href="/post-requirement"
                  className="px-space-xl py-space-md bg-surface text-primary hover:bg-surface-container transition-all font-label-lg text-label-lg rounded font-bold"
                >
                  {lang === "en" ? "Post Requirement" : "চাহিদা জমা দিন"}
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PublicShell>
  );
}
