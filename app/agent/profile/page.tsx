import { getLang, getT } from "@/lib/i18n/server";
import { getSession } from "@/lib/auth";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { MediaField } from "@/components/common/media-field";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const session = await getSession();
  const isEn = lang === "en";

  const user = session?.user;
  const displayName = user?.name || (isEn ? "Mohammad Kabir Hossain" : "মোহাম্মদ কবির হোসেন");
  const mobile = user?.mobile || "+880 1819-770912";
  const email = user?.email || "kabir.agent@propertydesk.mehediit.com";
  const agencyName = isEn ? "Epic Properties Ltd. (Authorized Agency)" : "এপিক প্রপার্টিজ লিমিটেড (অনুমোদিত এজেন্সি)";
  const locationText = isEn ? "Agrabad Commercial Area, Chattogram" : "আগ্রাবাদ বাণিজ্যিক এলাকা, চট্টগ্রাম";

  return (
    <DashboardShell role="agent" title={isEn ? "Agent Profile Settings" : "এজেন্ট প্রোফাইল সেটিংস"}>
      <div className="bg-surface w-full px-space-lg py-space-lg">
        <div className="flex flex-col w-full gap-space-lg">
          {/* Header Card: Agent Credential & Institutional Profile Ribbon */}
          <div className="relative bg-surface-container-lowest rounded-xl shadow-sm p-space-lg overflow-hidden border border-outline-variant/30">
            <div className="absolute -right-16 -top-16 w-64 h-64 bg-secondary-container/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute right-0 bottom-0 w-80 h-32 bg-primary/5 rounded-tl-full pointer-events-none"></div>
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
              <div className="flex items-start sm:items-center gap-space-md">
                {/* Initial Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-20 h-20 rounded-xl bg-primary text-secondary-container flex items-center justify-center font-headline-xl font-bold shadow-md">
                    {displayName.charAt(0)}
                  </div>
                  <span className="absolute -bottom-1 -right-1 bg-surface-container-lowest p-0.5 rounded-full shadow-sm">
                    <span className="material-symbols-outlined text-secondary-container text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      verified
                    </span>
                  </span>
                </div>
                {/* Identity Stack */}
                <div className="flex flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-space-xs">
                    <h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                      {displayName}
                    </h1>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-label-sm font-label-sm">
                    <span className="inline-flex items-center gap-1 bg-surface-container-low text-primary px-2.5 py-0.5 rounded-full font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {isEn ? "Approved Listing Agent" : "অনুমোদিত লিস্টিং এজেন্ট"}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-surface-container px-2.5 py-0.5 rounded-full text-on-surface-variant font-medium">
                      <span className="material-symbols-outlined text-[14px]">tag</span>
                      UID: CTG-AGT-7709
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1.5 pt-0.5">
                    <span className="material-symbols-outlined text-[15px] text-secondary">location_city</span>
                    {locationText}
                  </p>
                </div>
              </div>
              {/* Status Badges */}
              <div className="flex flex-row lg:flex-col items-end justify-between sm:justify-end gap-2 pt-2 lg:pt-0">
                <div className="text-right">
                  <span className="font-label-sm text-label-sm text-on-surface-variant block uppercase tracking-wider">
                    {isEn ? "Compliance Level" : "অনুমোদন স্ট্যাটাস"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-secondary-container font-headline-sm text-headline-sm font-bold bg-primary px-3 py-1 rounded-lg">
                    <span className="material-symbols-outlined text-[18px]">verified_user</span>
                    {isEn ? "Tier-1 Certified" : "টিয়ার-১ সার্টিফাইড"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Grid Main Workspace */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-lg">
            {/* Left Column (8 cols): Primary Configuration */}
            <div className="xl:col-span-8 flex flex-col gap-space-lg">
              {/* Section 1: Agent & Agency Information */}
              <div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md border border-outline-variant/30">
                <div className="flex items-center justify-between pb-2 border-b border-outline-variant/20">
                  <div className="flex items-center gap-space-xs">
                    <span className="w-1.5 h-5 bg-primary rounded-full"></span>
                    <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                      {isEn ? "Agent & Agency Details" : "এজেন্ট ও এজেন্সি সম্পর্কিত তথ্য"}
                    </h2>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low px-2 py-0.5 rounded">
                    {isEn ? "Verified Profile" : "যাচাইকৃত প্রোফাইল"}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-label-md text-on-surface font-semibold">
                      {isEn ? "Full Name" : "পূর্ণ নাম"}
                    </label>
                    <input
                      className="w-full bg-surface-container-low text-on-surface px-3 py-2 text-body-md font-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest transition-all"
                      type="text"
                      defaultValue={displayName}
                      readOnly
                    />
                  </div>

                  {/* Registered Mobile Number */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between">
                      <span>{isEn ? "Registered Mobile" : "নিবন্ধিত মোবাইল নম্বর"}</span>
                      <span className="bg-secondary-container/20 text-on-secondary-container font-label-sm text-[10px] px-1.5 py-0.2 rounded font-bold">
                        {isEn ? "Primary" : "প্রধান"}
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        className="w-full bg-surface-container text-on-surface-variant px-3 py-2 text-numerical-data font-numerical-data rounded-lg cursor-not-allowed select-none pl-9 font-medium"
                        readOnly
                        type="text"
                        defaultValue={mobile}
                      />
                      <span className="absolute left-2.5 top-2.5 material-symbols-outlined text-[18px] text-on-surface-variant">lock</span>
                      <span className="absolute right-2 top-2 bg-secondary/10 text-secondary font-label-sm text-[11px] px-2 py-0.5 rounded flex items-center gap-1 font-semibold">
                        <span className="material-symbols-outlined text-[13px]">verified</span>
                        {isEn ? "Verified" : "যাচাইকৃত"}
                      </span>
                    </div>
                  </div>

                  {/* Official Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-label-md text-on-surface font-semibold">
                      {isEn ? "Official Email" : "অফিসিয়াল ইমেইল"}
                    </label>
                    <div className="relative">
                      <input
                        className="w-full bg-surface-container-low text-on-surface px-3 py-2 text-body-md font-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest transition-all"
                        type="email"
                        defaultValue={email}
                      />
                      <span className="absolute right-3 top-2.5 material-symbols-outlined text-[18px] text-on-surface-variant pointer-events-none">mail</span>
                    </div>
                  </div>

                  {/* Agency Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="font-label-md text-label-md text-on-surface font-semibold">
                      {isEn ? "Affiliated Agency" : "সম্পৃক্ত এজেন্সি / কোম্পানি"}
                    </label>
                    <input
                      className="w-full bg-surface-container-low text-on-surface px-3 py-2 text-body-md font-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest transition-all"
                      type="text"
                      defaultValue={agencyName}
                    />
                  </div>

                  {/* Operating Areas */}
                  <div className="flex flex-col gap-1.5 md:col-span-2">
                    <label className="font-label-md text-label-md text-on-surface font-semibold">
                      {isEn ? "Assigned Operating Corridors" : "দায়িত্বপ্রাপ্ত অপারেটিং এলাকা"}
                    </label>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {["Agrabad C/A", "Nasirabad I/A", "GEC & Khulshi", "Halishahar", "Panchlaish"].map((area) => (
                        <span key={area} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md">
                          <span className="material-symbols-outlined text-[16px] text-secondary-container">check_circle</span>
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Preferences & Alerts */}
              <div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md border border-outline-variant/30">
                <div className="flex items-center justify-between pb-2 border-b border-outline-variant/20">
                  <div className="flex items-center gap-space-xs">
                    <span className="w-1.5 h-5 bg-secondary-container rounded-full"></span>
                    <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                      {isEn ? "Notification & Operational Alerts" : "নোটিফিকেশন ও অপারেশনাল অ্যালার্ট"}
                    </h2>
                  </div>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[20px] text-secondary">notifications_active</span>
                      <div>
                        <p className="font-label-md text-on-surface font-semibold">
                          {isEn ? "Site Visit Schedules & Inquiries" : "সাইট ভিজিট শিডিউল ও সরাসরি নোটিশ"}
                        </p>
                        <p className="font-body-sm text-[12px] text-on-surface-variant">
                          {isEn ? "Receive SMS alerts when an admin assigns a verified property visit" : "অ্যাডমিন নতুন সাইট ভিজিট দায়িত্ব অর্পণ করলে তাৎক্ষণিক এসএমএস অ্যালার্ট"}
                        </p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-secondary text-[24px]">toggle_on</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-[20px] text-secondary">rule</span>
                      <div>
                        <p className="font-label-md text-on-surface font-semibold">
                          {isEn ? "Property Review & Approval Alerts" : "লিস্টিং অনুমোদন ও স্ট্যাটাস নোটিশ"}
                        </p>
                        <p className="font-body-sm text-[12px] text-on-surface-variant">
                          {isEn ? "Instant alerts when your submitted property is approved or reviewed" : "আপনার দাখিলকৃত লিস্টিং অ্যাডমিন অনুমোদন বা পর্যবেক্ষণ জানালে অ্যালার্ট"}
                        </p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-secondary text-[24px]">toggle_on</span>
                  </div>
                </div>
              </div>

              {/* Section 3: Personal Media Library */}
              <div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md border border-outline-variant/30">
                <div className="flex items-center justify-between pb-2 border-b border-outline-variant/20">
                  <div className="flex items-center gap-space-xs">
                    <span className="w-1.5 h-5 bg-primary rounded-full"></span>
                    <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                      {isEn ? "My Media Library & Documents" : "আমার মিডিয়া লাইব্রেরি ও ডকুমেন্টস"}
                    </h2>
                  </div>
                </div>
                <MediaField
                  name="profile_media_ids"
                  labelBn="আপনার আপলোড করা ছবি ও নথি দেখুন বা নতুন আপলোড করুন"
                  labelEn="View Your Uploaded Media or Upload New Files"
                  multiple={true}
                />
              </div>
            </div>

            {/* Right Column (4 cols): Security, PIN & Protocols */}
            <div className="xl:col-span-4 flex flex-col gap-space-lg">
              {/* Security & Authentication */}
              <div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-lg flex flex-col gap-space-md border border-outline-variant/30">
                <div className="flex items-center justify-between pb-2 border-b border-outline-variant/20">
                  <div className="flex items-center gap-space-xs">
                    <span className="w-1.5 h-5 bg-primary rounded-full"></span>
                    <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                      {isEn ? "Security & PIN" : "নিরাপত্তা ও পিন"}
                    </h2>
                  </div>
                  <span className="material-symbols-outlined text-secondary text-[20px]">encrypted</span>
                </div>

                <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col gap-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary-container text-on-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-[18px]">pin</span>
                      </div>
                      <span className="font-label-md text-label-md text-primary font-bold">
                        {isEn ? "6-Digit Secure PIN" : "৬-সংখ্যার গোপন পিন"}
                      </span>
                    </div>
                    <span className="bg-secondary/10 text-secondary font-label-sm text-label-sm font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {isEn ? "Active" : "সক্রিয়"}
                    </span>
                  </div>
                  <p className="text-body-sm text-[12px] text-on-surface-variant">
                    {isEn ? "Used for fast role authentication and listing verification." : "দ্রুত লগইন ও লিস্টিং অনুমোদনে গোপন পিন ব্যবহৃত হয়।"}
                  </p>
                  <Link
                    href="/change-pin"
                    className="mt-2 w-full py-2 bg-primary text-on-primary hover:bg-primary-container transition-colors rounded-lg font-label-md text-label-md font-semibold flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[16px] text-secondary-container">lock_reset</span>
                    {isEn ? "Change Secret PIN" : "পিন পরিবর্তন করুন"}
                  </Link>
                </div>

                {/* Device Authorization */}
                <div className="flex flex-col gap-2 pt-2">
                  <span className="font-label-md text-label-md text-on-surface font-semibold">
                    {isEn ? "Current Active Session" : "বর্তমান সক্রিয় সেশন"}
                  </span>
                  <div className="p-space-sm rounded-lg bg-surface-container flex items-start gap-space-sm">
                    <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">desktop_windows</span>
                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-label-md text-label-md text-primary font-bold truncate">
                          {isEn ? "Authorized Agent Workstation" : "অনুমোদিত এজেন্ট ওয়ার্কস্টেশন"}
                        </span>
                        <span className="bg-secondary-container text-on-secondary-container font-label-sm text-[10px] px-1.5 py-0.2 rounded font-bold">
                          {isEn ? "Active" : "সক্রিয়"}
                        </span>
                      </div>
                      <span className="font-body-sm text-[12px] text-on-surface-variant">
                        IP: 103.205.112.xx (Chattogram Metro)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Confidentiality Notice */}
              <div className="bg-primary text-on-primary rounded-xl p-space-lg shadow-sm flex flex-col gap-space-sm relative overflow-hidden">
                <div className="flex items-center gap-2 text-secondary-container">
                  <span className="material-symbols-outlined text-[22px]">policy</span>
                  <h3 className="font-headline-sm text-headline-sm font-bold">
                    {isEn ? "Fiduciary Confidentiality" : "গোপনীয়তা ও কমপ্লায়েন্স নীতি"}
                  </h3>
                </div>
                <p className="font-body-sm text-body-sm text-on-primary-container leading-relaxed">
                  {isEn
                    ? "Agent activities, site visits, and client contact information are strictly monitored under PropertyDesk Institutional Exchange Protocol. Direct disintermediation or external disclosure of confidential owner details is strictly prohibited."
                    : "প্রপার্টিডেস্ক প্রাতিষ্ঠানিক এক্সচেঞ্জ নীতি অনুযায়ী এজেন্টদের সমস্ত সাইট ভিজিট এবং ক্লায়েন্ট তথ্য নিরীক্ষিত থাকে। মালিক বা ক্রেতার ব্যক্তিগত তথ্য বহিরাগতদের কাছে প্রকাশ করা সম্পূর্ণ নিষিদ্ধ।"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
