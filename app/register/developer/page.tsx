import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { DeveloperRegisterForm } from "./developer-register-form";
import { getLang } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [contact, lang] = await Promise.all([
    getContactSettings(),
    getLang(),
  ]);

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-20 bg-surface flex flex-col items-center justify-center">
        <div className="flex flex-col w-full">
          <div className="w-full max-w-7xl mx-auto px-margin py-space-xl">
            {/* Top Context Breadcrumb */}
            <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-lg">
              <div className="flex items-center gap-space-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]">domain_add</span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider">
                  {lang === "en" ? "Institutional Onboarding" : "প্রাতিষ্ঠানিক অনবোর্ডিং"}
                </span>
                <span className="text-outline-variant">/</span>
                <span className="font-label-sm text-label-sm text-primary font-headline-sm">
                  {lang === "en" ? "Developer Enrollment" : "ডেভেলপার তালিকাভুক্তি"}
                </span>
              </div>
              <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-high text-primary">
                <span className="material-symbols-outlined text-[16px] text-secondary">verified</span>
                <span className="font-label-sm text-label-sm">
                  {lang === "en"
                    ? "CDA Masterplan & Chattogram Jurisdiction Protocol"
                    : "CDA মাস্টারপ্ল্যান ও চট্টগ্রাম জুরিসডিকশন অন্তর্ভুক্ত"}
                </span>
              </div>
            </div>

            <DeveloperRegisterForm />
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
