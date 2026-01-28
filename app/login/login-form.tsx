"use client";

import { useActionState, useState, useTransition } from "react";
import Link from "next/link";
import { loginAction } from "@/lib/actions/auth";
import { demoLoginAction } from "@/lib/actions/demo-auth";
import type { Role } from "@/lib/auth";
import { PhoneInput, PinInput, Icon } from "@/components/ui";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { TurnstileWidget } from "@/components/auth/turnstile-widget";
import { useLanguage } from "@/lib/i18n";

interface Props {
  whatsappNumber?: string;
}

export function LoginForm({ whatsappNumber = "+8801788326333" }: Props) {
  const { t, locale } = useLanguage();
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const [mobileValue, setMobileValue] = useState("");
  const [demoPending, startDemoTransition] = useTransition();
  const [demoRoleLoading, setDemoRoleLoading] = useState<Role | null>(null);
  const [demoError, setDemoError] = useState<string | null>(null);

  const handleDemoLogin = (role: Role) => {
    setDemoError(null);
    setDemoRoleLoading(role);
    startDemoTransition(async () => {
      try {
        const res = await demoLoginAction(role);
        if (res?.error) {
          setDemoError(res.error);
          setDemoRoleLoading(null);
        }
      } catch (err: any) {
        // Next.js redirect throws a NEXT_REDIRECT error internally, which is handled by the framework
        if (!err?.digest?.includes?.("NEXT_REDIRECT")) {
          setDemoError(err?.message || "Demo login failed");
          setDemoRoleLoading(null);
        }
      }
    });
  };

  const demoRoles: { role: Role; labelEn: string; labelBn: string; icon: string; badge: string }[] = [
    { role: "admin", labelEn: "Admin", labelBn: "অ্যাডমিন", icon: "admin_panel_settings", badge: "/admin" },
    { role: "buyer", labelEn: "Buyer", labelBn: "ক্রেতা", icon: "person_search", badge: "/buyer" },
    { role: "seller", labelEn: "Seller", labelBn: "বিক্রেতা", icon: "real_estate_agent", badge: "/seller" },
    { role: "agent", labelEn: "Agent", labelBn: "এজেন্ট", icon: "badge", badge: "/agent" },
    { role: "developer", labelEn: "Developer", labelBn: "ডেভেলপার", icon: "apartment", badge: "/developer" },
  ];

  const whatsappMsg = mobileValue
    ? `Hello PropertyDesk, I need help with my account +880${mobileValue}`
    : "Hello PropertyDesk, I need help with my account";
  const whatsappHelpUrl = buildWhatsAppLink(whatsappNumber, whatsappMsg);

  return (
    <div className="flex flex-col gap-6">
      {/* 1-Click Recruiter & HR Instant Demo Access */}
      <div className="bg-gradient-to-br from-[#0F2A4A] to-[#00152F] text-white rounded-xl shadow-lg p-5 sm:p-6 border border-[#0D9488]/40">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0D9488]/25 text-[#5EEAD4] border border-[#0D9488]/40 mb-1.5">
              <span className="material-symbols-outlined text-[14px]">bolt</span>
              {locale === "bn" ? "১-ক্লিক ডেমো লগইন" : "Instant Demo Access"}
            </span>
            <h2 className="text-base sm:text-lg font-bold text-white">
              {locale === "bn"
                ? "এইচআর ও রিক্রুটারদের জন্য তাৎক্ষণিক পোর্টাল অ্যাক্সেস"
                : "1-Click Role Portal Access for Recruiters & Evaluators"}
            </h2>
            <p className="text-xs text-[#DAE3F4] mt-0.5">
              {locale === "bn"
                ? "পাসওয়ার্ড ছাড়াই যেকোনো রোলের ড্যাশবোর্ডে সরাসরি প্রবেশ করুন।"
                : "Jump directly into any role dashboard without entering credentials."}
            </p>
          </div>
        </div>

        {demoError && (
          <div className="mb-3 p-2.5 rounded-lg bg-red-500/20 border border-red-400/40 text-xs text-red-100">
            {demoError}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {demoRoles.map((item) => {
            const isLoading = demoPending && demoRoleLoading === item.role;
            return (
              <button
                key={item.role}
                type="button"
                disabled={demoPending}
                onClick={() => handleDemoLogin(item.role)}
                className="flex flex-col items-center justify-center gap-1.5 px-3 py-3 rounded-lg bg-white/10 hover:bg-[#0D9488] border border-white/15 hover:border-[#5EEAD4] transition-all text-center cursor-pointer disabled:opacity-60 group"
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <span className="material-symbols-outlined text-[22px] text-[#5EEAD4] group-hover:text-white">
                    {item.icon}
                  </span>
                )}
                <span className="text-xs font-bold text-white">
                  {locale === "bn" ? item.labelBn : item.labelEn}
                </span>
                <span className="text-[10px] font-mono text-[#DAE3F4]/80 group-hover:text-white/90">
                  {item.badge}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-surface-container-lowest rounded-xl shadow-md p-6 sm:p-8 relative overflow-hidden border border-outline-variant/30">
      <div className="absolute left-0 top-0 right-0 h-1 bg-primary-container"></div>

      <form action={formAction} className="flex flex-col gap-5">
        {state?.error && (
          <div
            role="alert"
            className="bg-error-container text-on-error-container p-4 rounded-lg flex items-start gap-3 shadow-sm border border-error/20"
          >
            <span className="material-symbols-outlined text-error text-[22px] shrink-0 mt-0.5">
              error
            </span>
            <div className="flex flex-col">
              <span className="font-semibold text-sm">
                {locale === "bn" ? "লগইন ব্যর্থ হয়েছে" : "Login Failed"}
              </span>
              <span className="text-xs mt-0.5">{state.error}</span>
            </div>
          </div>
        )}

        {/* Mobile Number Input */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-semibold text-on-surface flex items-center justify-between"
            htmlFor="reg-phone"
          >
            <span>{locale === "bn" ? "নিবন্ধিত মোবাইল নম্বর (Mobile Number)*" : "Registered Mobile Number*"}</span>
            <span className="text-xs text-on-surface-variant font-normal">
              {locale === "bn" ? "কোড +880" : "Code +880"}
            </span>
          </label>
          <PhoneInput
            id="reg-phone"
            name="mobile"
            required
            value={mobileValue}
            onChange={setMobileValue}
          />
          <p className="text-xs text-on-surface-variant">
            {locale === "bn"
              ? "আপনার একাউন্টে ব্যবহৃত বায়োমেট্রিক সিম নম্বরটি লিখুন।"
              : "Enter your account mobile number."}
          </p>
        </div>

        {/* 6-Character Security Password */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label
              className="text-sm font-semibold text-on-surface"
              htmlFor="pinInput"
            >
              {locale === "bn" ? "৬-অক্ষরের পাসওয়ার্ড (Password)*" : "6-Character Password*"}
            </label>
            <div className="flex items-center gap-1 text-secondary text-xs">
              <span className="material-symbols-outlined text-[14px]">
                lock
              </span>
              <span>{locale === "bn" ? "এনক্রিপ্টেড (Encrypted)" : "Encrypted"}</span>
            </div>
          </div>
          <PinInput name="pin" id="pinInput" required />
          <div className="flex items-start gap-2 p-2.5 rounded bg-surface-container text-xs text-on-surface-variant mt-1">
            <span className="material-symbols-outlined text-[16px] shrink-0 mt-0.5">
              info
            </span>
            <span>
              {locale === "bn"
                ? "নিবন্ধনের পর অ্যাডমিন অনুমোদনের এসএমএসে প্রাপ্ত ৬-অক্ষরের স্থায়ী পাসওয়ার্ড ব্যবহার করুন।"
                : "Use the 6-character permanent password received in your approval SMS."}
            </span>
          </div>
        </div>

        {/* Bot Protection Widget */}
        <TurnstileWidget />

        {/* Resend Helper */}
        <div className="flex items-center justify-between text-xs pt-1">
          <span className="text-on-surface-variant">
            {locale === "bn" ? "পাসওয়ার্ড পাননি বা ভুলে গেছেন?" : "Forgot password?"}
          </span>
          <Link
            href="/resend-pin"
            className="font-semibold text-primary hover:text-secondary hover:underline flex items-center gap-1"
          >
            <span>{locale === "bn" ? "নতুন পাসওয়ার্ড চান (Reset Password)" : "Reset Password"}</span>
            <span className="material-symbols-outlined text-[14px]">
              chevron_right
            </span>
          </Link>
        </div>

        {/* Main Submit CTA */}
        <button
          className="w-full py-3.5 px-6 rounded-lg bg-secondary-container hover:bg-secondary-fixed-dim text-on-secondary-fixed font-bold text-base transition-all shadow-md flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          type="submit"
          disabled={isPending}
        >
          {isPending ? (
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
              <span>{locale === "bn" ? "অনুগ্রহ করে অপেক্ষা করুন..." : "Please wait..."}</span>
            </div>
          ) : (
            <>
              <span>{locale === "bn" ? "লগইন করুন (Secure Portal Login)" : "Log In (Secure Portal)"}</span>
              <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </>
          )}
        </button>

        {/* Bottom Register Link */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-1 text-center pt-2 text-sm">
          <span className="text-on-surface-variant">
            {locale === "bn" ? "নতুন ব্যবহারকারী?" : "New user?"}
          </span>
          <Link
            href="/register"
            className="font-semibold text-primary hover:text-secondary flex items-center gap-1"
          >
            <span>{locale === "bn" ? "একাউন্ট নিবন্ধন করুন" : "Register Account"}</span>
            <span className="material-symbols-outlined text-[16px]">
              arrow_forward
            </span>
          </Link>
        </div>

        {/* Contextual WhatsApp Help Link */}
        <div className="flex items-center justify-center pt-2 text-xs text-on-surface-variant gap-1.5 border-t border-outline-variant/30 mt-2">
          <span>{locale === "bn" ? "লগইন করতে সমস্যা হচ্ছে?" : "Having trouble logging in?"}</span>
          {whatsappHelpUrl && (
            <a
              href={whatsappHelpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <Icon name="chat" className="text-[14px] text-[#25D366]" aria-hidden="true" />
              <span>{locale === "bn" ? "হোয়াটসঅ্যাপে সহায়তা নিন" : "Get help on WhatsApp"}</span>
            </a>
          )}
        </div>
      </form>
      </div>
    </div>
  );
}

