"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { resendPinAction } from "@/lib/actions/auth";
import { PhoneInput, Icon } from "@/components/ui";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { TurnstileWidget } from "@/components/auth/turnstile-widget";
import { useLanguage } from "@/lib/i18n";

interface Props {
  whatsappNumber?: string;
}

export function ResendPinForm({ whatsappNumber = "+8801788326333" }: Props) {
  const { locale, t } = useLanguage();
  const [state, formAction, isPending] = useActionState(resendPinAction, null);
  const [mobileValue, setMobileValue] = useState("");
  const helpMsg = mobileValue
    ? `Hello PropertyDesk, I need help recovering my Password for ${mobileValue}`
    : "Hello PropertyDesk, I need help recovering my Password";
  const whatsappUrl = buildWhatsAppLink(whatsappNumber, helpMsg);

  return (
    <div className="bg-surface-container-lowest p-space-lg md:p-space-xl rounded-xl shadow-md flex flex-col gap-space-lg">
      <form action={formAction} className="flex flex-col gap-space-md">
        {state?.error && (
          <div className="p-space-md rounded-lg bg-error-container text-on-error-container text-body-sm font-body-sm border border-error/20 flex items-start gap-space-xs">
            <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">error</span>
            <span>{state.error}</span>
          </div>
        )}

        {state?.success && (
          <div className="p-space-md rounded-lg bg-secondary-fixed/30 text-on-surface text-body-sm font-body-sm border border-secondary flex items-start gap-space-xs">
            <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">check_circle</span>
            <span>
              {state.message ||
                (locale === "bn"
                  ? "আপনার রেজিস্টার্ড মোবাইল নম্বরে নতুন পাসওয়ার্ড পাঠানো হয়েছে।"
                  : "A new password has been sent to your registered mobile number.")}
            </span>
          </div>
        )}

        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface font-bold" htmlFor="mobile">
            {locale === "bn" ? "রেজিস্টার্ড মোবাইল নম্বর (Mobile Number)" : "Registered Mobile Number"}
          </label>
          <PhoneInput
            id="mobile"
            name="mobile"
            required
            value={mobileValue}
            onChange={setMobileValue}
          />
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {locale === "bn"
              ? "অ্যাকাউন্ট তৈরির সময় যে ১১ সংখ্যার নম্বরটি প্রদান করেছিলেন।"
              : "Enter the 11-digit mobile number provided during registration."}
          </span>
        </div>

        {/* Cloudflare Turnstile bot verification */}
        <TurnstileWidget />

        <div className="flex flex-col gap-space-sm pt-space-xs">
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-space-md bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-lg text-label-lg font-bold rounded-lg transition-all shadow-sm flex items-center justify-center gap-space-xs disabled:opacity-50 cursor-pointer"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                <span>{locale === "bn" ? "প্রসেস করা হচ্ছে..." : "Processing..."}</span>
              </span>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]">send</span>
                <span>
                  {locale === "bn"
                    ? "নতুন পাসওয়ার্ড পাঠান (Generate & Send Password)"
                    : "Generate & Send Password"}
                </span>
              </>
            )}
          </button>

          <div className="flex items-center justify-between text-xs text-on-surface-variant pt-2">
            <Link href="/login" className="hover:text-primary transition-colors flex items-center gap-1 font-semibold">
              <span className="material-symbols-outlined text-[14px]">arrow_back</span>
              <span>{locale === "bn" ? "লগইন পেজে ফিরুন" : "Back to Login"}</span>
            </Link>
            <Link href="/register" className="hover:text-primary transition-colors font-semibold">
              {locale === "bn" ? "নতুন অ্যাকাউন্ট রেজিস্ট্রেশন" : "Create New Account"}
            </Link>
          </div>
        </div>
      </form>

      <div className="border-t border-surface-container pt-space-md flex items-center justify-between text-xs text-on-surface-variant">
        <span>{locale === "bn" ? "এসএমএস পেতে সমস্যা হচ্ছে?" : "Having trouble receiving SMS?"}</span>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-secondary hover:underline font-bold inline-flex items-center gap-1"
        >
          <Icon name="chat" className="text-[14px]" aria-hidden="true" />
          <span>{locale === "bn" ? "হোয়াটসঅ্যাপে সহায়তা নিন" : "Get Support on WhatsApp"}</span>
        </a>
      </div>
    </div>
  );
}

