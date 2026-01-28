import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { ChangePinForm } from "./change-pin-form";
import { getLang } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function ChangePinPage() {
  const lang = await getLang();
  const contact = await getContactSettings();

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-20 bg-surface flex flex-col items-center justify-center">
        <div className="flex flex-col w-full">
          <div className="w-full max-w-4xl mx-auto px-margin-mobile md:px-margin py-space-lg flex flex-col gap-space-lg">
            {/* Header */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm p-space-md md:p-space-lg flex items-center justify-between border-l-4 border-primary">
              <div className="flex items-center gap-space-md">
                <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center text-on-primary-container shrink-0">
                  <span className="material-symbols-outlined text-[26px]">lock</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <h1 className="font-headline-sm text-headline-sm text-primary tracking-tight">
                    {lang === "en" ? "Change Account Password" : "লগইন পাসওয়ার্ড পরিবর্তন"}
                  </h1>
                  <span className="text-on-surface-variant font-body-sm text-body-sm">
                    {lang === "en"
                      ? "Keep your account safe by updating your 6-character password regularly"
                      : "আপনার অ্যাকাউন্টের নিরাপত্তা বজায় রাখতে নিয়মিত পাসওয়ার্ড আপডেট করুন"}
                  </span>
                </div>
              </div>
            </div>

            <ChangePinForm whatsappNumber={contact.whatsapp_number} />
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
