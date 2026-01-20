import type { Metadata } from "next";
import { LocalizedLink as Link, ContactItem } from "@/components/ui";
import { PublicShell } from "@/components/layout/public-shell";
import { ContactForm } from "./contact-form";
import { getContactSettings } from "@/lib/contact-settings";
import { getContent } from "@/lib/content/service";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { getLang } from "@/lib/i18n/server";
import { AdminPencilLink } from "@/components/content/admin-pencil-link";
import { buildAlternates, buildOpenGraph } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  const alternates = buildAlternates("/contact", lang);
  const title =
    lang === "en"
      ? "Contact & Executive Desk | PropertyDesk"
      : "যোগাযোগ ও কাস্টমার ডেস্ক | প্রপার্টিডেস্ক";
  const description =
    lang === "en"
      ? "PropertyDesk customer service, hotline, WhatsApp and Chattogram office."
      : "প্রপার্টিডেস্ক গ্রাহক সেবা, হটলাইন, হোয়াটসঅ্যাপ ও চট্টগ্রাম অফিস যোগাযোগ।";

  return {
    title,
    description,
    alternates: {
      canonical: alternates.canonical,
      languages: alternates.languages,
    },
    openGraph: buildOpenGraph("/contact", lang, title, description),
  };
}

export default async function Page() {
  const lang = await getLang();
  const [contact, heroTitle, heroSubtitle, formTitle, formDesc] = await Promise.all([
    getContactSettings(),
    getContent("contact_hero_title", lang),
    getContent("contact_hero_subtitle", lang),
    getContent("contact_form_title", lang),
    getContent("contact_form_desc", lang),
  ]);

  const whatsappUrl = buildWhatsAppLink(
    contact.whatsapp_number,
    lang === "en" ? "Hello PropertyDesk, I have an inquiry" : "আসসালামু আলাইকুম PropertyDesk, আমার একটি অনুসন্ধান রয়েছে"
  );

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full bg-surface">
        <div className="flex flex-col w-full">
          {/* Sub-navigation & Live Verification Status Ribbon */}
          <div className="bg-surface-container-low py-space-sm px-margin-mobile lg:px-margin">
            <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-space-sm">
              <nav className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface-variant">
                <Link href="/" className="hover:text-primary transition-colors">
                  {lang === "bn" ? "হোম" : "Home"}
                </Link>
                <span className="text-outline">/</span>
                <span className="text-primary font-bold">
                  {lang === "bn" ? "যোগাযোগ" : "Contact Desk"}
                </span>
              </nav>
              <div className="flex items-center gap-space-md">
                <span className="inline-flex items-center gap-1.5 px-space-sm py-0.5 rounded-full bg-surface-container text-primary font-label-sm text-label-sm">
                  <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                  {lang === "en"
                    ? "Chattogram Real Estate Advisory Desk"
                    : "চট্টগ্রাম প্রপার্টি অ্যাডভাইজরি ডেস্ক"}
                </span>
                <span className="hidden sm:inline-block font-numerical-data text-label-sm text-on-surface-variant">
                  {lang === "en" ? "Office Hours: 9:00 AM – 8:00 PM" : contact.office_hours}
                </span>
              </div>
            </div>
          </div>

          {/* Hero Header Section */}
          <section className="relative bg-primary text-on-primary py-space-xl px-margin-mobile lg:px-margin overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary-container/40 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute left-1/3 -top-20 w-80 h-80 bg-secondary-container/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="max-w-[1600px] mx-auto relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
                <div className="lg:col-span-8 flex flex-col gap-space-sm">
                  <div className="inline-flex items-center gap-space-xs text-secondary-container font-label-md text-label-md uppercase tracking-wider">
                    <span className="material-symbols-outlined text-[16px]">corporate_fare</span>
                    <span>
                      {lang === "en"
                        ? "Chattogram Real Estate Advisory Desk"
                        : "Institutional Real Estate Desk • চট্টগ্রাম এক্সিকিউটিভ ডেক্স"}
                    </span>
                  </div>
                  <h1 className="font-headline-xl text-headline-xl text-on-primary tracking-tight flex items-center flex-wrap gap-2">
                    <span>{heroTitle}</span>
                    <AdminPencilLink contentKey="contact_hero_title" page="contact" />
                  </h1>
                  <p className="font-body-lg text-body-lg text-surface-container-high max-w-3xl">
                    {heroSubtitle}
                    <AdminPencilLink contentKey="contact_hero_subtitle" page="contact" />
                  </p>
                </div>
                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-md lg:items-end justify-center">
                  <div className="bg-primary-container/80 backdrop-blur p-space-md rounded-xl shadow-sm text-left lg:text-right w-full sm:w-auto">
                    <div className="text-label-sm font-label-sm text-secondary-container uppercase">
                      {lang === "en" ? "Direct Hotline" : "তাৎক্ষণিক সহায়তা হটলাইন"}
                    </div>
                    <div className="mt-0.5">
                      <ContactItem
                        type="phone"
                        value={contact.phone}
                        iconClassName="text-[20px] text-[#FEBB2B]"
                        textClassName="font-headline-md text-headline-md text-on-primary font-numerical-data"
                      />
                    </div>
                    <div className="text-body-sm font-body-sm text-on-primary-container">
                      {lang === "en"
                        ? "Speak directly with a senior legal consultant"
                        : "সরাসরি কথা বলুন সিনিয়র লিগ্যাল কনসালটেন্টের সাথে"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Key Contact Grid: 4 Clean Institutional Cards */}
          <section className="max-w-[1600px] mx-auto w-full px-margin-mobile lg:px-margin -mt-8 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
              {/* Card 1: Office Address */}
              <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-md flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200">
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-[26px]">location_on</span>
                    </div>
                    <span className="px-space-xs py-0.5 rounded-full bg-surface-container text-secondary font-label-sm text-label-sm">
                      {lang === "en" ? "Headquarters" : "প্রধান কার্যালয়"}
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-primary">
                    {lang === "en" ? "Office Address" : "অফিস ঠিকানা (Head Office)"}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en" ? "Chandgaon Chawkbazar, Chattogram, Bangladesh." : contact.office_address}
                  </p>
                  <p className="text-xs text-primary font-bold mt-1">
                    {lang === "en" ? "Representative: " : "প্রতিনিধি: "}
                    {contact.client_representative}
                  </p>
                </div>
                <div className="mt-space-md pt-space-sm bg-surface-container-low p-space-sm rounded">
                  <span className="font-label-sm text-label-sm text-primary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-secondary">explore</span>
                    {lang === "en" ? "Chandgaon Pepsi Gate Desk" : "চাদঁগাও পেপসি মোড় ডেস্ক"}
                  </span>
                </div>
              </div>

              {/* Card 2: Executive Hotline */}
              <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-md flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200">
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-lg bg-secondary-container/20 flex items-center justify-center text-secondary">
                      <span className="material-symbols-outlined text-[26px]">support_agent</span>
                    </div>
                    <span className="px-space-xs py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      {lang === "en" ? "Hotline" : "হটলাইন"}
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-primary">
                    {lang === "en" ? "Executive Hotline" : "এক্সিকিউটিভ হটলাইন"}
                  </h2>
                  <div className="tracking-tight">
                    <ContactItem
                      type="phone"
                      value={contact.phone}
                      iconClassName="text-[20px] text-primary"
                      textClassName="font-numerical-data text-headline-sm text-primary font-bold"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 font-body-sm text-body-sm text-on-surface-variant">
                    <ContactItem
                      type="hours"
                      value={lang === "en" ? "Sunday – Thursday: 9:00 AM – 8:00 PM" : contact.office_hours}
                      iconClassName="text-[16px] text-secondary"
                    />
                  </div>
                </div>
                <div className="mt-space-md pt-space-sm bg-surface-container-low p-space-sm rounded flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-primary">
                    {lang === "en" ? "Direct Voice Call" : "ফোন কল সরাসরি"}
                  </span>
                  <span className="font-numerical-data text-label-sm text-secondary font-semibold">
                    {contact.phone}
                  </span>
                </div>
              </div>

              {/* Card 3: Large WhatsApp Card */}
              <div className="bg-[#E7F8EE] border-2 border-[#25D366] p-space-lg rounded-xl shadow-md flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200">
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-lg bg-[#25D366] text-white flex items-center justify-center">
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.275.072.376-.044c.101-.116.433-.506.549-.68.116-.173.232-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-10.416c-4.405 0-7.989 3.584-7.989 7.989 0 1.407.367 2.784 1.066 3.996l-1.134 4.14 4.238-1.111c1.173.64 2.496.977 3.818.977 4.405 0 7.99-3.584 7.99-7.989 0-4.405-3.585-7.99-7.989-7.99z" />
                      </svg>
                    </div>
                    <span className="px-space-xs py-0.5 rounded-full bg-[#25D366]/20 text-[#0f5c29] font-label-sm text-label-sm font-semibold">
                      {lang === "en" ? "Instant" : "তাৎক্ষণিক"}
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-[#0F2A4A] font-bold">Chat on WhatsApp</h2>
                  <p className="font-body-sm text-body-sm text-[#2b4c34]">
                    {lang === "en"
                      ? "Chat directly on WhatsApp for real-time land and property updates."
                      : "সরাসরি হোয়াটসঅ্যাপে কথা বলুন এবং তাত্ক্ষণিক জমি ও প্রপার্টি আপডেট জানুন।"}
                  </p>
                  <div className="text-xs font-semibold text-[#0f5c29] bg-white/80 px-2 py-1 rounded inline-block">
                    {lang === "en" ? "Usually replies in 15 minutes" : "সাধারণত ১৫ মিনিটে উত্তর দেওয়া হয়"}
                  </div>
                </div>
                <div className="mt-space-md pt-space-sm">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-2 px-4 rounded-lg font-semibold text-sm shadow transition-colors"
                    >
                      <span>{lang === "en" ? "Start WhatsApp Chat" : "হোয়াটসঅ্যাপে চ্যাট শুরু করুন"}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Card 4: Institutional Email */}
              <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-md flex flex-col justify-between transition-transform hover:-translate-y-1 duration-200">
                <div className="flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
                      <span className="material-symbols-outlined text-[26px]">mark_email_read</span>
                    </div>
                    <span className="px-space-xs py-0.5 rounded-full bg-surface-container text-primary font-label-sm text-label-sm">
                      {lang === "en" ? "Official Desk" : "অফিসিয়াল মেল"}
                    </span>
                  </div>
                  <h2 className="font-headline-sm text-headline-sm text-primary">
                    {lang === "en" ? "Institutional Email" : "প্রাতিষ্ঠানিক ইমেইল"}
                  </h2>
                  <div className="flex flex-col gap-1 font-body-md text-body-md">
                    <ContactItem
                      type="email"
                      value={contact.email}
                      iconClassName="text-[16px] text-secondary"
                      className="text-primary font-semibold"
                    />
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {lang === "en"
                      ? "Email our legal desk for deed audits, CDA clearances, and institutional inquiries."
                      : "সিডিএ প্ল্যান অনুমোদন, উত্তরাধিকার দলিল এবং ব্যাংক ঋণ সংক্রান্ত ভেরিফিকেশন ড্রাফটের জন্য লিগ্যাল ডেস্কে মেল করুন।"}
                  </p>
                </div>
                <div className="mt-space-md pt-space-sm bg-surface-container-low p-space-sm rounded">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    {lang === "en" ? "Response time: Within 2 business hours" : "রেসপন্স সময়: সর্বোচ্চ ২ কার্যঘণ্টা"}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Contact Form & Landmark Map Section */}
          <section className="max-w-[1600px] mx-auto w-full px-margin-mobile lg:px-margin py-space-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
              {/* Left Column: Official Contact Form (7 cols) */}
              <div className="lg:col-span-7 bg-surface-container-lowest p-space-lg lg:p-space-xl rounded-xl shadow-sm flex flex-col gap-space-lg">
                <div className="flex flex-col gap-space-xs">
                  <div className="flex items-center gap-space-xs text-secondary font-label-sm text-label-sm uppercase tracking-wide">
                    <span className="material-symbols-outlined text-[16px]">edit_note</span>
                    <span>Executive Communication Registry</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-primary">
                    {formTitle || (lang === "en" ? "Direct Site Visit & Inquiry Request" : "যোগাযোগ ফরম (Direct Site Visit Request)")}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {formDesc ||
                      (lang === "en"
                        ? "Submit your verified specifications. Our Chattogram specialist team will respond promptly."
                        : "আপনার সঠিক তথ্য প্রদান করে বার্তাটি পাঠান। আমাদের চট্টগ্রাম ভিত্তিক রিয়েল এস্টেট বিশেষজ্ঞ আপনার চাহিদা অনুযায়ী তাৎক্ষণিক সমাধান দেবেন।")}
                  </p>
                </div>
                {/* Contact Form */}
                <ContactForm />
              </div>

              {/* Right Column: Map Visual, Directions & Schedule (5 cols) */}
              <div className="lg:col-span-5 flex flex-col gap-space-lg">
                {/* Interactive Map Container */}
                <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden flex flex-col">
                  <div className="p-space-md bg-primary text-on-primary flex items-center justify-between">
                    <div className="flex items-center gap-space-xs">
                      <span className="material-symbols-outlined text-[20px] text-secondary-container">hub</span>
                      <span className="font-label-lg text-label-lg">
                        {lang === "en" ? "Location Map • Chandgaon Executive Hub" : "লোকেশন ম্যাপ • চাদঁগাও পেপসি মোড় হাব"}
                      </span>
                    </div>
                    <span className="px-space-xs py-0.5 rounded bg-primary-container text-secondary-container font-label-sm text-label-sm">
                      Chattogram
                    </span>
                  </div>
                  {/* Map View Canvas */}
                  <div className="w-full h-72 bg-surface-container-high bg-cover bg-center relative" data-location="Chawkbazar, Chattogram, Bangladesh.">
                    <div className="absolute inset-0 bg-primary/20 backdrop-blur-[1px] flex items-center justify-center p-space-md">
                      <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-xl flex items-center gap-space-md max-w-xs animate-bounce">
                        <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container flex-shrink-0">
                          <span className="material-symbols-outlined text-[22px]">pin_drop</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="font-headline-sm text-label-lg text-primary font-bold">PropertyDesk Head Office</span>
                          <span className="font-body-sm text-body-sm text-on-surface-variant">
                            {lang === "en" ? "Chandgaon Pepsi Gate, Chattogram" : "চাদঁগাও পেপসির মুখে, চট্টগ্রাম"}
                          </span>
                          <span className="text-xs text-primary font-semibold mt-0.5">
                            {lang === "en" ? "Representative: " : "প্রতিনিধি: "}
                            {contact.client_representative}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Directions and Transit Guide */}
                  <div className="p-space-md flex flex-col gap-space-sm bg-surface-container-low">
                    <div className="font-label-md text-label-md text-primary uppercase tracking-wide flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px] text-secondary">alt_route</span>
                      <span>{lang === "en" ? "Transit Directions" : "সহজ যাতায়াত নির্দেশিকা"}</span>
                    </div>
                    {/* Bahaddarhat Route */}
                    <div className="bg-surface-container-lowest p-space-sm rounded flex items-start gap-space-sm">
                      <span className="material-symbols-outlined text-primary text-[18px] mt-0.5">business</span>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-primary">
                          {lang === "en" ? "From Bahaddarhat Bus Terminal:" : "বহদ্দারহাট বাস টার্মিনাল থেকে:"}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {lang === "en"
                            ? "Head towards Kaptai Road to Chandgaon Pepsi Gate (Approx. 1.5 km, 5 min)."
                            : "কাপ্তাই রাস্তার মাথা অভিমুখী সড়ক ধরে চাদঁগাও পেপসির মোড় / পেপসি গেট সংলগ্ন প্রধান অফিস (দূরত্ব: আনুমানিক ১.৫ কিমি, ৫ মিনিট)।"}
                        </span>
                      </div>
                    </div>
                    {/* GEC / Agrabad Route */}
                    <div className="bg-surface-container-lowest p-space-sm rounded flex items-start gap-space-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">directions_car</span>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-primary">
                          {lang === "en" ? "From GEC Circle & Muradpur:" : "জিইসি মোড় ও মুরাদপুর থেকে:"}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {lang === "en"
                            ? "Cross Bahaddarhat Flyover to Chandgaon Pepsi Gate (Approx. 4.5 km, 15 min)."
                            : "মুরাদপুর হয়ে বহদ্দারহাট ফ্লাইওভার অতিক্রম করে চাদঁগাও পেপসি গেট সংলগ্ন (দূরত্ব: ৪.৫ কিমি, ১৫ মিনিট)।"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Working Hours & Legal Desk Schedule */}
                <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-md">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-space-xs text-primary">
                      <span className="material-symbols-outlined text-[22px] text-secondary">schedule</span>
                      <h3 className="font-headline-sm text-headline-sm">
                        {lang === "en" ? "Office & Legal Desk Hours" : "অফিস ও লিগ্যাল অডিট সময়সূচী"}
                      </h3>
                    </div>
                    <span className="px-space-xs py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm">
                      {lang === "en" ? "Weekly Schedule" : "সাপ্তাহিক রুটিন"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-space-xs">
                    {/* Regular Days */}
                    <div className="flex items-center justify-between p-space-sm rounded bg-surface-container-low">
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-primary">
                          {lang === "en" ? "Sunday – Thursday" : "রবিবার – বৃহস্পতিবার"}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {lang === "en" ? "Regular operations & deed vetting" : "নিয়মিত প্রাতিষ্ঠানিক কার্যক্রম ও দাগ নিরীক্ষা"}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-numerical-data text-label-lg text-primary font-bold">
                          {lang === "en" ? "9:00 AM – 8:00 PM" : "সকাল ৯:০০ – রাত ৮:০০"}
                        </span>
                        <div className="text-label-sm text-on-surface-variant font-label-sm">
                          {lang === "en" ? "Executive Desk Open" : "নির্বাহী ডেস্ক খোলা"}
                        </div>
                      </div>
                    </div>
                    {/* Weekends */}
                    <div className="flex items-center justify-between p-space-sm rounded bg-surface-container-low">
                      <div className="flex flex-col">
                        <span className="font-label-md text-label-md text-primary">
                          {lang === "en" ? "Friday & Saturday" : "শুক্রবার ও শনিবার"}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {lang === "en" ? "On-site visits & property audits" : "অন-সাইট পরিদর্শন ও জমি যাচাই"}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="font-label-md text-label-md text-secondary font-bold">
                          {lang === "en" ? "By Appointment" : "বিশেষ অ্যাপয়েন্টমেন্ট সাপেক্ষে"}
                        </span>
                        <div className="text-label-sm text-on-surface-variant font-label-sm">
                          {lang === "en" ? "Prior Booking Required" : "পূর্বানুমতি আবশ্যক"}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Emergency Advisory Note */}
                  <div className="p-space-sm rounded bg-secondary-fixed/30 flex items-start gap-space-xs text-on-secondary-fixed">
                    <span className="material-symbols-outlined text-[18px] text-secondary flex-shrink-0 mt-0.5">verified_user</span>
                    <p className="font-body-sm text-body-sm">
                      {lang === "en"
                        ? "For urgent Title Document verification or immediate deal signing, contact our executive team directly via phone."
                        : "জরুরি কাগজপত্র অডিট বা তাৎক্ষণিক চুক্তি স্বাক্ষরের জন্য আমাদের নির্বাহী টিমের সাথে সরাসরি ফোনে সময় নির্ধারণ করুন।"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Corporate Regional Jurisdiction Directory */}
          <section className="bg-surface-container-low py-space-xl px-margin-mobile lg:px-margin mt-space-md">
            <div className="max-w-[1600px] mx-auto flex flex-col gap-space-md">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">Metropolitan Coverage</span>
                  <h2 className="font-headline-md text-headline-md text-primary">
                    {lang === "en" ? "Chattogram Metropolitan Jurisdictions" : "চট্টগ্রাম মেট্রোপলিটন জুরিসডিকশন ও ল্যান্ড ক্লাস্টার"}
                  </h2>
                </div>
                <div className="font-body-sm text-body-sm text-on-surface-variant">
                  {lang === "en"
                    ? "Active institutional coordination with municipal and registry land bodies"
                    : "প্রশাসনিক ও ল্যান্ড রেজিস্ট্রি অফিসসমূহের সাথে নিয়মিত সমন্বয়"}
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
                <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col gap-1">
                  <span className="font-label-lg text-label-lg text-primary">
                    {lang === "en" ? "Agrabad Commercial Zone" : "আগ্রাবাদ বাণিজ্যিক জোন"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Agrabad C/A, Choumuhani, Badamtali</span>
                </div>
                <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col gap-1">
                  <span className="font-label-lg text-label-lg text-primary">
                    {lang === "en" ? "Nasirabad & GEC Corridor" : "নাসিরাবাদ ও জিইসি বেল্ট"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">GEC, OR Nizam Road, Zakir Hossain</span>
                </div>
                <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col gap-1">
                  <span className="font-label-lg text-label-lg text-primary">
                    {lang === "en" ? "Panchlaish & Khulshi Hub" : "পাঁচলাইশ ও খুলশী হাব"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Khulshi H/S, Panchlaish R/A</span>
                </div>
                <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex flex-col gap-1">
                  <span className="font-label-lg text-label-lg text-primary">
                    {lang === "en" ? "Port & Patenga Corridor" : "বন্দর ও পতেঙ্গা করিডোর"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">Customs, EPZ, Kathgarh Industrial Belt</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </PublicShell>
  );
}
