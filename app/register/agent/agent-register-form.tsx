"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { registerAction } from "@/lib/actions/auth";
import { PhoneInput, Icon } from "@/components/ui";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { TurnstileWidget } from "@/components/auth/turnstile-widget";
import { useLanguage } from "@/lib/i18n";

interface Props {
  whatsappNumber?: string;
}

export function AgentRegisterForm({ whatsappNumber = "+8801788326333" }: Props) {
  const { locale } = useLanguage();
  const [state, formAction, isPending] = useActionState(registerAction, null);
  const [mobileValue, setMobileValue] = useState("");

  const whatsappMsg = mobileValue
    ? `Hello PropertyDesk, I need help with my account +880${mobileValue}`
    : "Hello PropertyDesk, I need help with my account";
  const whatsappUrl = buildWhatsAppLink(whatsappNumber, whatsappMsg);

  return (
    <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-md border border-outline-variant/30 flex flex-col gap-6 relative overflow-hidden">
      <div className="absolute left-0 top-0 right-0 h-1 bg-primary-container"></div>

      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-secondary font-bold">
          Step 2 of 2 • Agent Profile
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-primary">
          {locale === "en" ? "Certified Agent Registration" : "সার্টিফাইড এজেন্ট নিবন্ধন ফর্ম"}
        </h2>
        <p className="text-sm text-on-surface-variant">
          {locale === "en"
            ? "Provide accurate information and company credentials. Direct listing privileges are activated upon administrative audit."
            : "সঠিক তথ্য ও কোম্পানি অনুমোদন প্রদান করুন। অ্যাডমিন স্ক্রিনিংয়ের পর আপনার অ্যাকাউন্টে সরাসরি লিস্টিং ক্ষমতা যুক্ত হবে।"}
        </p>
      </div>

      <div className="bg-primary-container text-on-primary rounded-lg p-3.5 flex gap-3 items-start text-xs leading-relaxed">
        <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
          sms
        </span>
        <div>
          <span className="font-semibold text-secondary block mb-0.5">
            {locale === "en" ? "Post-Registration Verification" : "নিবন্ধন পরবর্তী প্রক্রিয়া"}
          </span>
          {locale === "en"
            ? "No OTP is required during registration. Upon admin verification, your 6-digit security password will be delivered via SMS."
            : "রেজিস্ট্রেশনের জন্য কোনো ওটিপি (OTP) প্রয়োজন নেই। অ্যাডমিন অনুমোদনের পর আপনার নিবন্ধিত মোবাইলে ৬-ডিজিট সিকিউরিটি পাসওয়ার্ড এসএমএস করা হবে।"}
        </div>
      </div>

      {state?.error && (
        <div
          role="alert"
          className="bg-error-container text-on-error-container p-4 rounded-lg flex items-start gap-3 shadow-sm border border-error/20"
        >
          <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">
            error
          </span>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">
              {locale === "en" ? "Registration Failed" : "আবেদন জমা ব্যর্থ হয়েছে"}
            </span>
            <span className="text-xs mt-0.5">{state.error}</span>
          </div>
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-5">
        <input type="hidden" name="role" value="agent" />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-primary" htmlFor="fullName">
            {locale === "en" ? "1. Full Name (as per NID)" : "১. পূর্ণ নাম (জাতীয় পরিচয়পত্র অনুযায়ী)"}{" "}
            <span className="text-error">*</span>
          </label>
          <input
            className="w-full h-12 px-4 rounded-lg bg-surface-container-low text-on-surface text-base focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container border border-outline-variant"
            id="fullName"
            name="full_name"
            required
            type="text"
            placeholder={locale === "en" ? "e.g. John Doe" : "যেমন: মোঃ জাহিদুল ইসলাম"}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-primary flex items-center justify-between" htmlFor="mobileNumber">
            <span>
              {locale === "en" ? "2. Mobile Number" : "২. মোবাইল নম্বর"} <span className="text-error">*</span>
            </span>
            <span className="text-xs text-on-surface-variant font-normal">
              {locale === "en" ? "Code +880" : "কোড +880"}
            </span>
          </label>
          <PhoneInput
            id="mobileNumber"
            name="mobile"
            required
            value={mobileValue}
            onChange={setMobileValue}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-primary" htmlFor="emailAddress">
            {locale === "en" ? "3. Business Email (Optional)" : "৩. ব্যবসায়িক ইমেইল (ঐচ্ছিক)"}
          </label>
          <input
            className="w-full h-12 px-4 rounded-lg bg-surface-container-low text-on-surface text-base focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container border border-outline-variant"
            id="emailAddress"
            name="email_address"
            type="email"
            placeholder="agent@company.com"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-primary">
            {locale === "en" ? "4. Affiliated Company" : "৪. সংশ্লিষ্ট প্রতিষ্ঠান / কোম্পানি"}{" "}
            <span className="text-error">*</span>
          </label>
          <select
            className="w-full h-12 px-4 bg-surface-container-low rounded-lg text-sm text-on-surface shadow-sm focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container transition-all border border-outline-variant cursor-pointer"
            id="affiliatedCompanySelect"
            name="affiliatedCompany"
            required
          >
            <option value="EPIC">EPIC Properties Ltd.</option>
            <option value="BTI">BTI (Building Technology &amp; Ideas)</option>
            <option value="CPDL">CPDL Builders</option>
            <option value="SANMAR">Sanmar Ocean Dev</option>
            <option value="OTHER">
              {locale === "en" ? "Other (Independent Broker / Agency)" : "Other (অন্যান্য কোম্পানি / ইন্ডিপেন্ডেন্ট)"}
            </option>
          </select>
        </div>

        {/* Cloudflare Turnstile */}
        <TurnstileWidget />

        <div className="flex items-start gap-3 bg-surface-container-low p-3.5 rounded-lg border border-outline-variant/30">
          <input
            defaultChecked={true}
            className="w-5 h-5 rounded text-primary focus:ring-0 accent-primary mt-0.5 shrink-0 cursor-pointer"
            id="terms_consent"
            name="terms_consent"
            type="checkbox"
            required
          />
          <label className="text-xs text-on-surface cursor-pointer select-none leading-relaxed" htmlFor="terms_consent">
            {locale === "en"
              ? "I agree to comply with PropertyDesk certified agent code of conduct and will not engage in misleading listings or unverified brokerage."
              : "আমি PropertyDesk এর সার্টিফাইড এজেন্ট নীতিমালা মেনে চলব এবং কোনো ভুয়া লিস্টিং বা অস্বচ্ছ মধ্যস্থতায় জড়িত হব না।"}
          </label>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            className="w-full sm:flex-1 h-12 rounded-lg bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            type="submit"
            disabled={isPending}
          >
            {isPending ? (
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                <span>{locale === "en" ? "Please wait..." : "অনুগ্রহ করে অপেক্ষা করুন..."}</span>
              </div>
            ) : (
              <>
                <span>{locale === "en" ? "Submit Application as Agent" : "এজেন্ট হিসেবে আবেদন জমা দিন"}</span>
                <span className="material-symbols-outlined text-[20px]">
                  arrow_forward
                </span>
              </>
            )}
          </button>
          <Link
            href="/register"
            className="w-full sm:w-auto h-12 px-6 rounded-lg bg-surface-container text-on-surface hover:bg-surface-container-high text-sm font-semibold flex items-center justify-center transition-colors"
          >
            {locale === "en" ? "Back" : "ফিরে যান"}
          </Link>
        </div>

        <div className="flex items-center justify-between text-xs pt-3 border-t border-outline-variant/30">
          <span className="text-on-surface-variant">
            {locale === "en" ? "Already registered on PropertyDesk?" : "ইতিমধ্যেই PropertyDesk-এ নিবন্ধিত?"}
          </span>
          <Link
            href="/login"
            className="font-bold text-primary hover:text-secondary hover:underline flex items-center gap-1"
          >
            <span>{locale === "en" ? "Sign In" : "লগইন করুন"}</span>
            <span className="material-symbols-outlined text-[14px]">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="flex items-center justify-center pt-2 text-xs text-on-surface-variant gap-1.5">
          <span>{locale === "en" ? "Need assistance?" : "সহায়তা প্রয়োজন?"}</span>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <Icon name="chat" className="text-[14px] text-[#25D366]" aria-hidden="true" />
              <span>{locale === "en" ? "Contact on WhatsApp" : "হোয়াটসঅ্যাপে যোগাযোগ করুন"}</span>
            </a>
          )}
        </div>
      </form>
    </div>
  );
}
