import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { getContent } from "@/lib/content/service";
import { AdminPencilLink } from "@/components/content/admin-pencil-link";
import { ResendPinForm } from "./resend-pin-form";
import { getLang } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function ResendPinPage() {
  const lang = await getLang();
  const [contact, title, subtitle] = await Promise.all([
    getContactSettings(),
    getContent("resend_pin_title", lang),
    getContent("resend_pin_subtitle", lang),
  ]);

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-20 bg-surface flex flex-col items-center justify-center">
        <div className="flex flex-col w-full">
          <div className="w-full max-w-4xl mx-auto px-margin-mobile md:px-margin py-space-xl">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-space-lg items-start">
              {/* Main Form Surface (8 cols) */}
              <div className="md:col-span-8 flex flex-col gap-space-md">
                <div className="bg-surface-container-lowest p-space-lg md:p-space-xl rounded-xl shadow-md flex flex-col gap-space-md">
                  {/* Card Header Lockup */}
                  <div className="flex items-start gap-space-md pb-space-xs">
                    <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-secondary-fixed-dim text-[28px]">lock_reset</span>
                    </div>
                    <div className="flex flex-col gap-space-xs">
                      <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight flex items-center gap-2">
                        <span>{title}</span>
                        <AdminPencilLink contentKey="resend_pin_title" page="auth" />
                      </h1>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {subtitle}
                        <AdminPencilLink contentKey="resend_pin_subtitle" page="auth" />
                      </p>
                    </div>
                  </div>
                </div>

                <ResendPinForm whatsappNumber={contact.whatsapp_number} />
              </div>

              {/* Sidebar Security Guidelines (4 cols) */}
              <div className="md:col-span-4 flex flex-col gap-space-md">
                <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col gap-space-sm border border-surface-container">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                    <span className="material-symbols-outlined text-[16px] text-secondary">verified_user</span>
                    <span>{lang === "en" ? "Security Policy" : "নিরাপত্তা নীতি"}</span>
                  </div>
                  <ul className="text-xs text-on-surface-variant space-y-2 list-disc list-inside">
                    <li>
                      {lang === "en"
                        ? "New password will be sent via SMS directly to your registered number."
                        : "নতুন পাসওয়ার্ড সরাসরি আপনার রেজিস্টার্ড নম্বরে এসএমএস এর মাধ্যমে পাঠানো হবে।"}
                    </li>
                    <li>
                      {lang === "en"
                        ? "For account security, max 3 password reset requests are allowed per day."
                        : "অ্যাকাউন্টের সুরক্ষায় দিনে সর্বোচ্চ ৩ বার পাসওয়ার্ড রিসেট অনুরোধ করা যাবে।"}
                    </li>
                    <li>
                      {lang === "en"
                        ? "Never share your password with anyone; PropertyDesk staff will never ask for it."
                        : "আপনার পাসওয়ার্ড অন্য কারো সাথে শেয়ার করবেন না; PropertyDesk প্রতিনিধি কখনই পাসওয়ার্ড চাইবেন না।"}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
