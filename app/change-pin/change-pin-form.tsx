"use client";

import { useActionState } from "react";
import Link from "next/link";
import { changePinAction } from "@/lib/actions/auth";
import { PinInput } from "@/components/ui";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { useLanguage } from "@/lib/i18n";

interface Props {
  whatsappNumber?: string;
}

export function ChangePinForm({ whatsappNumber = "+8801788326333" }: Props) {
  const { locale, t } = useLanguage();
  const [state, formAction, isPending] = useActionState(changePinAction, null);
  const whatsappUrl = buildWhatsAppLink(
    whatsappNumber,
    "Hello PropertyDesk, I need help changing my password"
  );

  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-lg md:p-space-xl flex flex-col gap-space-lg border border-surface-container">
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
                  ? "আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে।"
                  : "Your password has been updated successfully.")}
            </span>
          </div>
        )}

        {/* Current Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-on-surface" htmlFor="currentPin">
            {locale === "bn" ? "বর্তমান পাসওয়ার্ড (Current Password)*" : "Current Password*"}
          </label>
          <PinInput name="current_pin" id="currentPin" required />
        </div>

        {/* New Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-on-surface" htmlFor="newPin">
            {locale === "bn" ? "নতুন পাসওয়ার্ড (New Password)*" : "New Password*"}
          </label>
          <PinInput name="new_pin" id="newPin" required />
        </div>

        {/* Confirm Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-on-surface" htmlFor="confirmPin">
            {locale === "bn" ? "নতুন পাসওয়ার্ড নিশ্চিত করুন (Confirm Password)*" : "Confirm New Password*"}
          </label>
          <PinInput name="confirm_pin" id="confirmPin" required />
        </div>

        <div className="flex flex-col gap-space-sm pt-space-xs">
          <button
            type="submit"
            disabled={isPending}
            className="w-full py-space-md bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-lg text-label-lg font-bold rounded-lg transition-all shadow-sm flex items-center justify-center gap-space-xs disabled:opacity-50 cursor-pointer"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                <span>{locale === "bn" ? "আপডেট হচ্ছে..." : "Updating..."}</span>
              </span>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]">key</span>
                <span>{locale === "bn" ? "পাসওয়ার্ড পরিবর্তন করুন" : "Change Password"}</span>
              </>
            )}
          </button>

          <div className="flex items-center justify-between text-xs text-on-surface-variant pt-2">
            <Link href="/login" className="hover:text-primary transition-colors flex items-center gap-1 font-semibold">
              <span className="material-symbols-outlined text-[14px]">arrow_back</span>
              <span>{locale === "bn" ? "লগইন পেজে ফিরুন" : "Back to Login"}</span>
            </Link>
            <Link href="/resend-pin" className="hover:text-primary transition-colors font-semibold">
              {locale === "bn" ? "পাসওয়ার্ড ভুলে গেছেন?" : "Forgot Password?"}
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
}

