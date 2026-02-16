import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { getContent } from "@/lib/content/service";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { getLang } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function Page() {
  const lang = await getLang();
  const [contact, title, subtitle] = await Promise.all([
    getContactSettings(),
    getContent("register_title", lang),
    getContent("register_subtitle", lang),
  ]);

  const whatsappUrl = buildWhatsAppLink(
    contact.whatsapp_number,
    lang === "en"
      ? "Hello PropertyDesk, I need help with my account"
      : "আসসালামু আলাইকুম PropertyDesk, আমার অ্যাকাউন্ট খুলতে সহায়তা প্রয়োজন"
  );

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-20 bg-surface flex flex-col items-center justify-center">
        <div className="flex flex-col w-full">
          <div className="w-full max-w-7xl mx-auto px-margin py-space-xl flex flex-col gap-space-xl">
            {/* Top Progress & Header Bar */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-lg bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
              <div className="flex flex-col gap-space-xs max-w-3xl">
                <div className="flex items-center gap-space-sm">
                  <span className="inline-flex items-center gap-space-xs px-space-sm py-0.5 rounded-full bg-surface-container font-label-sm text-label-sm text-secondary">
                    <span className="material-symbols-outlined text-[14px]">how_to_reg</span>
                    <span>REGISTRATION PROTOCOL V4.2</span>
                  </span>
                  <span className="text-outline-variant">•</span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                    CDA &amp; Chattogram Land Jurisdiction
                  </span>
                </div>
                <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight">
                  {title || (lang === "en" ? "Create an Institutional Account" : "PropertyDesk প্ল্যাটফর্মে অ্যাকাউন্ট খুলুন")}
                </h1>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {subtitle ||
                    (lang === "en"
                      ? "Select your institutional real estate account type from the 4 categories below"
                      : "নিচের ৪টি ক্যাটাগরি থেকে আপনার উপযুক্ত ভূমিকা নির্বাচন করুন")}
                </p>
              </div>

              {/* Step Indicator Module */}
              <div className="flex flex-col gap-space-xs min-w-[240px] bg-surface-container-low p-space-sm rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-primary font-semibold">
                    {lang === "en" ? "Step 1: Role Selection" : "ধাপ ১: ভূমিকা নির্বাচন"}
                  </span>
                  <span className="font-numerical-data text-numerical-data text-secondary">
                    {lang === "en" ? "Step 1 of 2" : "ধাপ ১ / ২"}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden flex">
                  <div className="h-full bg-secondary-fixed-dim w-1/2 rounded-full transition-all duration-300"></div>
                  <div className="h-full bg-transparent w-1/2"></div>
                </div>
                <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
                  <span className="flex items-center gap-1 text-primary">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>{" "}
                    {lang === "en" ? "Role Selection" : "ভূমিকা যাচাই"}
                  </span>
                  <span className="opacity-60">
                    {lang === "en" ? "Mobile & Password" : "মোবাইল ও পাসওয়ার্ড যাচাই"}
                  </span>
                </div>
              </div>
            </div>

            {/* Jurisdictional Trust Banner */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
              <div className="flex items-center gap-space-sm p-space-sm bg-surface-container-lowest rounded-lg shadow-sm">
                <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md text-on-surface truncate">
                    {lang === "en" ? "Zero Fake Brokers & Spam Calls" : "শূন্য ভুয়া ব্রোকার ও স্প্যাম কল"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Strict Direct-to-Principal Policy
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-space-sm p-space-sm bg-surface-container-lowest rounded-lg shadow-sm">
                <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-[18px]">gavel</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md text-on-surface truncate">
                    {lang === "en" ? "CS / RS / BS Records Audited" : "CS / RS / BS ও নামজারি অডিট"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    100% Legal Ownership Vetting
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-space-sm p-space-sm bg-surface-container-lowest rounded-lg shadow-sm">
                <div className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant shrink-0">
                  <span className="material-symbols-outlined text-[18px]">lock</span>
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-label-md text-label-md text-on-surface truncate">
                    {lang === "en" ? "Encrypted Financial Ledger" : "এনক্রিপ্টেড ফিন্যান্সিয়াল লেজার"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant truncate">
                    Zero Public Contact Leak
                  </span>
                </div>
              </div>
            </div>

            {/* 4 Institutional Account Selection Cards (2x2 Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg" id="roleSelectionContainer">
              {/* Role 1: Buyer */}
              <div
                className="role-card group relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden"
                data-role="buyer"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary transition-all group-hover:w-2"></div>
                <div className="flex flex-col gap-space-md">
                  <div className="flex items-start justify-between gap-space-sm">
                    <div className="flex items-center gap-space-md">
                      <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                        <span className="material-symbols-outlined text-[26px]">account_balance_wallet</span>
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-space-xs">
                          <span className="font-headline-md text-headline-md text-on-surface">
                            {lang === "en" ? "Buyer" : "ক্রেতা"}
                          </span>
                          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                            (Institutional Buyer)
                          </span>
                        </div>
                        <span className="font-label-sm text-label-sm text-secondary">
                          Individual &amp; Corporate Investors
                        </span>
                      </div>
                    </div>
                    <span className="px-space-sm py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm shrink-0">
                      CODE: BYR-01
                    </span>
                  </div>

                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Institutional account for purchasing vetted land and apartments. Zero fake broker calls. 100% verified deeds with direct site visits."
                      : "কাগজপত্র-যাচাইকৃত জমি ও ফ্ল্যাট ক্রয়ের জন্য প্রাতিষ্ঠানিক একাউন্ট। কোনো ভুয়া ব্রোকার কল নেই। শতভাগ নির্ভুল দলিল এবং সরাসরি সাইট ভিজিটের সুযোগ।"}
                  </p>

                  {/* Core Feature Bullets */}
                  <div className="flex flex-col gap-space-xs bg-surface-container-low p-space-md rounded-lg">
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Text-Only Verified Listings:</strong>{" "}
                        {lang === "en"
                          ? "Audit-verified Title & Deed legal data without deceptive photographs."
                          : "বিভ্রান্তিকর ছবি মুক্ত শুধু যাচাইকৃত Title & Deed ডাটা"}
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Direct Site Visit Request:</strong>{" "}
                        {lang === "en"
                          ? "Supervised on-site plot inspection requests."
                          : "প্রশাসন-তদারকিকৃত সরাসরি প্লট পরিদর্শন"}
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Algorithmic Matching:</strong>{" "}
                        {lang === "en"
                          ? "Instant notifications matched by budget and location specifications."
                          : "বাজেট ও লোকেশন ভিত্তিক তাৎক্ষণিক নোটিফিকেশন"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-space-lg flex items-center justify-between gap-space-md mt-auto">
                  <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                    <span>Agrabad, Panchlaish, Nasirabad &amp; CCC</span>
                  </div>
                  <Link
                    href="/register/buyer"
                    className="action-btn px-space-md py-space-sm rounded-lg bg-primary text-on-primary font-label-md text-label-md flex items-center gap-space-xs hover:bg-primary-container transition-colors shadow-sm"
                  >
                    <span>{lang === "en" ? "Continue as Buyer" : "ক্রেতা হিসেবে শুরু করুন"}</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </div>

              {/* Role 2: Seller */}
              <div
                className="role-card group relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden"
                data-role="seller"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-fixed-dim transition-all group-hover:w-2"></div>
                <div className="flex flex-col gap-space-md">
                  <div className="flex items-start justify-between gap-space-sm">
                    <div className="flex items-center gap-space-md">
                      <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-secondary group-hover:bg-secondary-container group-hover:text-on-secondary-container transition-colors">
                        <span className="material-symbols-outlined text-[26px]">foundation</span>
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-space-xs">
                          <span className="font-headline-md text-headline-md text-on-surface">
                            {lang === "en" ? "Seller / Land Owner" : "বিক্রেতা / জমির মালিক"}
                          </span>
                          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                            (Land Owner)
                          </span>
                        </div>
                        <span className="font-label-sm text-label-sm text-secondary">Verified Title Holders</span>
                      </div>
                    </div>
                    <span className="px-space-sm py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm shrink-0">
                      CODE: OWN-02
                    </span>
                  </div>

                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "List your land or commercial property in total confidentiality directly to genuine institutional buyers."
                      : "আপনার জমি বা বাণিজ্যিক প্লট সম্পূর্ণ গোপনীয়তায় সঠিক ক্রেতার কাছে তালিকাভুক্ত করুন। মধ্যস্বত্বভোগী ছাড়া সরাসরি প্রাতিষ্ঠানিক ও নিরাপদ বিক্রয়।"}
                  </p>

                  {/* Core Feature Bullets */}
                  <div className="flex flex-col gap-space-xs bg-surface-container-low p-space-md rounded-lg">
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Admin-Only Media Vault:</strong>{" "}
                        {lang === "en"
                          ? "Deed copies and property records kept strictly within administrative oversight."
                          : "দলিলের কপি ও ছবি কেবল প্রশাসনিক অডিটরদের নিয়ন্ত্রণে"}
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>100% Direct Deal:</strong>{" "}
                        {lang === "en"
                          ? "Direct transaction with verified, funded institutional buyers."
                          : "সরাসরি প্রকৃত প্রাতিষ্ঠানিক ফান্ডেড ক্রেতার সাথে সমঝোতা"}
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Zero Contact Leakage:</strong>{" "}
                        {lang === "en"
                          ? "Owner personal phone numbers are never published on public channels."
                          : "মালিকের ব্যক্তিগত ফোন নম্বর পাবলিক সাইটে প্রকাশহীন"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-space-lg flex items-center justify-between gap-space-md mt-auto">
                  <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">verified_user</span>
                    <span>Title-Deed Privacy Protocol Active</span>
                  </div>
                  <Link
                    href="/register/seller"
                    className="action-btn px-space-md py-space-sm rounded-lg bg-primary text-on-primary font-label-md text-label-md flex items-center gap-space-xs hover:bg-primary-container transition-colors shadow-sm"
                  >
                    <span>{lang === "en" ? "Continue as Seller" : "বিক্রেতা হিসেবে শুরু করুন"}</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </div>

              {/* Role 3: Agent */}
              <div
                className="role-card group relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden"
                data-role="agent"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-outline transition-all group-hover:w-2"></div>
                <div className="flex flex-col gap-space-md">
                  <div className="flex items-start justify-between gap-space-sm">
                    <div className="flex items-center gap-space-md">
                      <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                        <span className="material-symbols-outlined text-[26px]">badge</span>
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-space-xs">
                          <span className="font-headline-md text-headline-md text-on-surface">
                            {lang === "en" ? "Certified Agent" : "অনুমোদিত এজেন্ট"}
                          </span>
                          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                            (Certified Broker)
                          </span>
                        </div>
                        <span className="font-label-sm text-label-sm text-secondary">Licensed Area Specialists</span>
                      </div>
                    </div>
                    <span className="px-space-sm py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm shrink-0">
                      CODE: AGT-03
                    </span>
                  </div>

                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Authorized partnership with Chattogram developers and land owners. Contractual commission guarantees and verified leads."
                      : "চট্টগ্রামের শীর্ষ ডেভেলপার (EPIC, BTI, CPDL) ও ল্যান্ড ওনারদের সাথে অনুমোদিত পার্টনারশিপ। কমিশন নিশ্চয়তা এবং প্রাতিষ্ঠানিক লিড ডেসপ্যাচ।"}
                  </p>

                  {/* Core Feature Bullets */}
                  <div className="flex flex-col gap-space-xs bg-surface-container-low p-space-md rounded-lg">
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Corporate Partnerships:</strong>{" "}
                        {lang === "en"
                          ? "Direct collaboration access on prime real estate portfolios."
                          : "প্রথম সারির কর্পোরেট রিয়েল এস্টেট প্রজেক্টে সরাসরি অ্যাক্সেস"}
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Verified Commission Security:</strong>{" "}
                        {lang === "en"
                          ? "Contractual escrow-backed commission guarantee structure."
                          : "চুক্তিবদ্ধ এসক্রো ভিত্তিক কমিশন নিরাপত্তা"}
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Admin Lead Allocation:</strong>{" "}
                        {lang === "en"
                          ? "Vetted buyer inquiries assigned by police station and mouza."
                          : "থানা ও মৌজা ভিত্তিক ভেরিফাইড ইনকোয়ারি অ্যাসাইনমেন্ট"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-space-lg flex items-center justify-between gap-space-md mt-auto">
                  <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">assignment_turned_in</span>
                    <span>NID &amp; Trade License Mandatory</span>
                  </div>
                  <Link
                    href="/register/agent"
                    className="action-btn px-space-md py-space-sm rounded-lg bg-primary text-on-primary font-label-md text-label-md flex items-center gap-space-xs hover:bg-primary-container transition-colors shadow-sm"
                  >
                    <span>{lang === "en" ? "Continue as Agent" : "এজেন্ট হিসেবে শুরু করুন"}</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </div>

              {/* Role 4: Developer */}
              <div
                className="role-card group relative bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden"
                data-role="developer"
              >
                <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-container transition-all group-hover:w-2"></div>
                <div className="flex flex-col gap-space-md">
                  <div className="flex items-start justify-between gap-space-sm">
                    <div className="flex items-center gap-space-md">
                      <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                        <span className="material-symbols-outlined text-[26px]">apartment</span>
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-space-xs">
                          <span className="font-headline-md text-headline-md text-on-surface">
                            {lang === "en" ? "Institutional Developer" : "প্রাতিষ্ঠানিক ডেভেলপার"}
                          </span>
                          <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">
                            (REHAB Member)
                          </span>
                        </div>
                        <span className="font-label-sm text-label-sm text-secondary">
                          Joint Venture &amp; Commercial
                        </span>
                      </div>
                    </div>
                    <span className="px-space-sm py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm shrink-0">
                      CODE: DEV-04
                    </span>
                  </div>

                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                    {lang === "en"
                      ? "Joint venture (50:50 JV) and commercial land bank pipeline in prime Chattogram areas. Full legal and urban planning verification."
                      : "চট্টগ্রাম মহানগরীর প্রাইম লোকেশনে যৌথ উন্নয়ন (50:50 JV) ও বাণিজ্যিক ল্যান্ড ব্যাংক পাইপলাইন। আইনি ও আরবান প্ল্যানিং সাপোর্ট সমৃদ্ধ কর্পোরেট সার্ভিস।"}
                  </p>

                  {/* Core Feature Bullets */}
                  <div className="flex flex-col gap-space-xs bg-surface-container-low p-space-md rounded-lg">
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Direct Landowner Proposals:</strong>{" "}
                        {lang === "en"
                          ? "Direct joint signing transactions with verified title owners."
                          : "মধ্যস্থতাকারীবিহীন সরাসরি যৌথ সাইনিং ডিল"}
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>FAR &amp; Dag Vetting:</strong>{" "}
                        {lang === "en"
                          ? "Integrated CDA masterplan and road-width database compliance."
                          : "সিডিএ মাস্টারপ্ল্যান ও রোড-উইডথ ডাটাবেজ ইন্টিগ্রেশন"}
                      </span>
                    </div>
                    <div className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-secondary text-[18px]">check_circle</span>
                      <span>
                        <strong>Mega Land Procurement:</strong>{" "}
                        {lang === "en"
                          ? "Bayezid, Halishahar and Patenga EPZ industrial development corridors."
                          : "বায়েজিদ, হালিশহর ও পতেঙ্গা ইপিজেড বেল্ট অ্যাকুইজিশন"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-space-lg flex items-center justify-between gap-space-md mt-auto">
                  <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">domain_verification</span>
                    <span>REHAB / CDA Registration Required</span>
                  </div>
                  <Link
                    href="/register/developer"
                    className="action-btn px-space-md py-space-sm rounded-lg bg-primary text-on-primary font-label-md text-label-md flex items-center gap-space-xs hover:bg-primary-container transition-colors shadow-sm"
                  >
                    <span>{lang === "en" ? "Continue as Developer" : "ডেভেলপার হিসেবে শুরু করুন"}</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Institutional Footer & Quick Access Bar */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-space-md p-space-lg bg-surface-container-lowest rounded-xl shadow-sm">
              <div className="flex items-center gap-space-md text-center md:text-left">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-[20px]">admin_panel_settings</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface">
                    {lang === "en" ? "Legal & Administrative Audit Notice" : "আইনি ও প্রশাসনিক অডিট নোটিশ"}
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {lang === "en"
                      ? "All applications are audited against Chattogram land records. False submissions are punishable under law."
                      : "সকল আবেদন চট্টগ্রামের ল্যান্ড রেকর্ডস ও প্রশাসনিক অডিট সাপেক্ষে অনুমোদিত হয়। ভুয়া আবেদন আইনত দণ্ডনীয়।"}
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-space-sm shrink-0">
                <span className="font-body-md text-body-md text-on-surface-variant">
                  {lang === "en" ? "Already registered?" : "ইতিমধ্যেই নিবন্ধিত অ্যাকাউন্ট আছে?"}
                </span>
                <Link
                  href="/login"
                  className="px-space-md py-space-xs rounded-lg bg-surface-container-high text-primary font-label-md text-label-md hover:bg-primary hover:text-on-primary transition-colors flex items-center gap-space-xs"
                >
                  <span>{lang === "en" ? "Sign In" : "লগইন করুন"}</span>
                  <span className="material-symbols-outlined text-[16px]">login</span>
                </Link>
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline text-xs font-semibold flex items-center gap-1"
                  >
                    <span>{lang === "en" ? "WhatsApp Support" : "WhatsApp সহায়তা"}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
