import Link from "next/link";
import { ContactItem } from "@/components/ui/contact-item";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { getLang } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [contact, lang] = await Promise.all([
    getContactSettings(),
    getLang(),
  ]);

  const whatsappUrl = buildWhatsAppLink(
    contact.whatsapp_number,
    lang === "en"
      ? "Hello PropertyDesk, I have submitted my registration and need information"
      : "আসসালামু আলাইকুম PropertyDesk, আমার নিবন্ধন আবেদন জমা দিয়েছি এবং তথ্য জানতে চাই"
  );

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-20 bg-surface flex flex-col items-center justify-center">
        <div className="flex flex-col w-full py-space-xl px-margin-mobile sm:px-margin max-w-3xl mx-auto">
          {/* Primary Security Confirmation Card */}
          <div className="bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden flex flex-col relative">
            {/* Top Institutional Banner */}
            <div className="bg-primary text-on-primary px-space-lg py-space-md flex flex-wrap items-center justify-between gap-space-sm">
              <div className="flex items-center gap-space-sm">
                <span className="material-symbols-outlined text-secondary-fixed-dim text-[20px]">policy</span>
                <span className="font-label-md text-label-md tracking-wider uppercase text-surface-variant">
                  {lang === "en" ? "Registration Confirmation" : "নিবন্ধন গ্রহণ নিশ্চিতকরণ"}
                </span>
              </div>
              <div className="flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-highest/20 font-label-sm text-label-sm text-secondary-fixed">
                <span className="material-symbols-outlined text-[14px]">lock</span>
                <span>{lang === "en" ? "Secure System" : "নিরাপদ সিস্টেম"}</span>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="p-space-lg sm:p-space-xl flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-[#1E8E5A]/15 text-[#1E8E5A] flex items-center justify-center mb-space-md shadow-sm">
                <span className="material-symbols-outlined text-[44px]">check_circle</span>
              </div>

              <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-secondary-fixed/50 text-on-secondary-fixed font-label-md text-label-md mb-space-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span>{lang === "en" ? "Pending Admin Approval" : "অ্যাডমিন পর্যালোচনার অপেক্ষায় (Pending Approval)"}</span>
              </div>

              <h1 className="font-headline-xl text-headline-xl text-primary tracking-tight max-w-xl mb-space-xs">
                {lang === "en" ? "Application Submitted Successfully" : "নিবন্ধন আবেদন সফলভাবে গৃহীত হয়েছে"}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-space-lg">
                {lang === "en"
                  ? "Your application has been received for verification. Once approved by admin, your 6-digit login password will be sent to your mobile via SMS."
                  : "আপনার আবেদনটি পর্যালোচনার জন্য জমা নেওয়া হয়েছে। অ্যাডমিন অনুমোদনের পর স্বয়ংক্রিয় এসএমএসের মাধ্যমে আপনার ৬-ডিজিট গোপন লগইন পাসওয়ার্ড পাঠিয়ে দেওয়া হবে।"}
              </p>

              {/* Policy Alert Box */}
              <div className="w-full bg-surface-container-low rounded-lg p-space-md mb-space-lg text-left shadow-sm">
                <div className="flex items-start gap-space-sm">
                  <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex-shrink-0 flex items-center justify-center mt-0.5">
                    <span className="material-symbols-outlined text-secondary-fixed-dim text-[20px]">sms</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-label-md text-label-md font-semibold text-primary">
                      {lang === "en" ? "Password Guidelines" : "লগইন পাসওয়ার্ড নির্দেশিকা"}
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface leading-relaxed">
                      {lang === "en"
                        ? "No OTP is required during registration. Once verified, you will receive your password via SMS to log in directly."
                        : "রেজিস্ট্রেশনের সময় কোনো ওটিপি (OTP) প্রয়োজন নেই। অ্যাডমিন যাচাই শেষে আপনার মোবাইলে পাসওয়ার্ড পেয়ে গেলে সরাসরি লগইন করতে পারবেন।"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Support Box */}
              <div className="w-full rounded-lg bg-surface-container p-space-md mb-space-xl flex flex-col sm:flex-row items-center justify-between gap-space-md text-left">
                <div className="flex items-center gap-space-md">
                  <div className="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-secondary-fixed-dim text-[20px]">support_agent</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-primary font-semibold">
                      {lang === "en" ? "Need Assistance?" : "সহায়তা প্রয়োজন?"}
                    </span>
                    <ContactItem
                      type="phone"
                      value={contact.phone}
                      label={lang === "en" ? "Call: " : "কল: "}
                      iconClassName="text-[15px] text-primary"
                      textClassName="font-numerical-data text-primary hover:underline font-semibold"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-space-xs flex-shrink-0">
                  {whatsappUrl && (
                    <a
                      className="px-space-md py-space-sm rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-label-md text-label-md shadow-sm transition-colors flex items-center gap-space-xs font-semibold"
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="material-symbols-outlined text-[18px]">chat</span>
                      <span>{lang === "en" ? "WhatsApp Support" : "WhatsApp সহায়তা"}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Action Button Controls */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-space-md w-full max-w-md">
                <Link
                  href="/login"
                  className="w-full sm:w-auto px-space-xl py-space-md rounded-lg bg-primary text-on-primary font-label-lg text-label-lg shadow-md hover:bg-primary-container transition-all flex items-center justify-center gap-space-sm text-center"
                >
                  <span>{lang === "en" ? "Go to Sign In" : "লগইন পেজে যান"}</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
                <Link
                  href="/"
                  className="w-full sm:w-auto px-space-xl py-space-md rounded-lg bg-surface-container-highest text-primary font-label-lg text-label-lg hover:bg-surface-container-high transition-all flex items-center justify-center gap-space-sm text-center"
                >
                  <span>{lang === "en" ? "Return to Home" : "হোমে ফিরে যান"}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
