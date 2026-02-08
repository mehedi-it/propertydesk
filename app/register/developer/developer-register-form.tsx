"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerAction } from "@/lib/actions/auth";
import { PhoneInput } from "@/components/ui";
import { TurnstileWidget } from "@/components/auth/turnstile-widget";
import { useLanguage } from "@/lib/i18n";

export function DeveloperRegisterForm() {
  const { locale } = useLanguage();
  const [state, formAction, isPending] = useActionState(registerAction, null);

  return (
    <div className="bg-surface-container-lowest p-space-lg md:p-space-xl rounded-xl shadow-md border border-surface-container flex flex-col gap-space-lg">
      <header className="flex flex-col border-b border-surface-container pb-space-md">
        <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
          Corporate Onboarding • Phase 1
        </span>
        <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
          {locale === "en"
            ? "Institutional Developer Partner Registration"
            : "প্রাতিষ্ঠানিক ডেভেলপার পার্টনার নিবন্ধন"}
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
          {locale === "en"
            ? "Corporate registration for Joint Venture (JV) developments and land bank acquisitions in Chattogram."
            : "চট্টগ্রাম অঞ্চলে যৌথ উন্নয়ন (Joint Venture) ও ল্যান্ড ব্যাংক অধিগ্রহণের জন্য প্রাতিষ্ঠানিক তালিকাভুক্তি"}
        </p>
      </header>

      {state?.error && (
        <div className="p-space-md rounded-lg bg-error-container text-on-error-container flex items-start gap-space-sm">
          <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">error</span>
          <div className="flex flex-col">
            <span className="font-label-md text-label-md font-semibold">
              {locale === "en" ? "Registration Failed" : "নিবন্ধন ব্যর্থ হয়েছে"}
            </span>
            <span className="font-body-sm text-body-sm">{state.error}</span>
          </div>
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-space-lg" id="developerRegistrationForm">
        <input type="hidden" name="role" value="developer" />

        {/* Section 1: Corporate Identity */}
        <div className="flex flex-col gap-space-md">
          <div className="flex items-center gap-space-xs text-primary pb-space-xs border-b border-surface-container">
            <span className="material-symbols-outlined text-[20px]">apartment</span>
            <span className="font-label-lg text-label-lg uppercase tracking-wide">
              {locale === "en"
                ? "1. Corporate Identity & Organization"
                : "১. কোম্পানি ও প্রাতিষ্ঠানিক পরিচিতি"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            {/* Entity Name */}
            <div className="flex flex-col gap-space-xs md:col-span-2">
              <label className="font-label-md text-label-md text-on-surface flex items-center justify-between" htmlFor="companyName">
                <span>
                  {locale === "en" ? "Developer Company Name" : "ডেভেলপার কোম্পানির নাম"}{" "}
                  <span className="text-error">*</span>
                </span>
                <span className="text-on-surface-variant font-label-sm text-label-sm">
                  {locale === "en" ? "As per trade license" : "ট্রেড লাইসেন্স অনুযায়ী"}
                </span>
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-space-md text-on-surface-variant text-[18px]">business</span>
                <input
                  className="w-full h-11 pl-10 pr-space-md bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm"
                  id="companyName"
                  name="companyName"
                  placeholder={locale === "en" ? "e.g. Karnafuly Builders Ltd." : "যেমন: কর্ণফুলী বিল্ডার্স লিঃ"}
                  required
                  type="text"
                />
              </div>
            </div>

            {/* Contact Person */}
            <div className="flex flex-col gap-space-xs">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="contactPerson">
                {locale === "en" ? "Contact Person / Authorized Representative" : "দায়িত্বপ্রাপ্ত কর্মকর্তার নাম"}{" "}
                <span className="text-error">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-space-md text-on-surface-variant text-[18px]">badge</span>
                <input
                  className="w-full h-11 pl-10 pr-space-md bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm"
                  id="contactPerson"
                  name="contactPerson"
                  placeholder={locale === "en" ? "e.g. Arifur Rahman" : "যেমন: আরিফুর রহমান"}
                  required
                  type="text"
                />
              </div>
            </div>

            {/* Official Mobile */}
            <div className="flex flex-col gap-space-xs">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="officialMobile">
                {locale === "en" ? "Official Mobile Number" : "প্রাতিষ্ঠানিক মোবাইল নম্বর"}{" "}
                <span className="text-error">*</span>
              </label>
              <PhoneInput id="officialMobile" name="officialMobile" placeholder="1XXXXXXXXX" required />
            </div>

            {/* Corporate Email */}
            <div className="flex flex-col gap-space-xs">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="corporateEmail">
                {locale === "en" ? "Corporate Email" : "প্রাতিষ্ঠানিক ইমেইল"} <span className="text-error">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-space-md text-on-surface-variant text-[18px]">alternate_email</span>
                <input
                  className="w-full h-11 pl-10 pr-space-md bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm"
                  id="corporateEmail"
                  name="corporateEmail"
                  placeholder="contact@company.com"
                  required
                  type="email"
                />
              </div>
            </div>

            {/* REHAB Membership */}
            <div className="flex flex-col gap-space-xs">
              <label className="font-label-md text-label-md text-on-surface flex items-center justify-between" htmlFor="rehabNumber">
                <span>{locale === "en" ? "REHAB Membership Number" : "রিহ্যাব (REHAB) মেম্বারশিপ নম্বর"}</span>
                <span className="text-on-surface-variant font-label-sm text-label-sm">
                  {locale === "en" ? "(Optional)" : "(যদি থাকে)"}
                </span>
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-space-md text-secondary text-[18px]">workspace_premium</span>
                <input
                  className="w-full h-11 pl-10 pr-space-md bg-surface-container-low text-on-surface font-numerical-data text-numerical-data rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm"
                  id="rehabNumber"
                  name="rehabNumber"
                  placeholder={locale === "en" ? "Optional" : "ঐচ্ছিক"}
                  type="text"
                />
              </div>
            </div>

            {/* Office Address */}
            <div className="flex flex-col gap-space-xs md:col-span-2">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="officeAddress">
                {locale === "en" ? "Corporate Office Address" : "কর্পোরেট কার্যালয়ের ঠিকানা"}{" "}
                <span className="text-error">*</span>
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-space-md text-on-surface-variant text-[18px]">pin_drop</span>
                <input
                  className="w-full h-11 pl-10 pr-space-md bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm"
                  id="officeAddress"
                  name="officeAddress"
                  placeholder={
                    locale === "en"
                      ? "e.g. Level 8, Agrabad Commercial Area, Chattogram"
                      : "যেমন: লেভেল ৮, আগ্রাবাদ বাণিজ্যিক এলাকা, চট্টগ্রাম"
                  }
                  required
                  type="text"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Market Experience */}
        <div className="flex flex-col gap-space-md pt-space-xs">
          <div className="flex items-center gap-space-xs text-primary pb-space-xs border-b border-surface-container">
            <span className="material-symbols-outlined text-[20px]">history_edu</span>
            <span className="font-label-lg text-label-lg uppercase tracking-wide">
              {locale === "en" ? "2. Experience & Corporate Profile" : "২. অভিজ্ঞতা ও বিবরণ"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div className="flex flex-col gap-space-xs md:col-span-2">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="marketExp">
                {locale === "en" ? "Chattogram Real Estate Experience" : "চট্টগ্রাম বাজারে কাজের অভিজ্ঞতা"}
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-space-md text-on-surface-variant text-[18px]">timeline</span>
                <input
                  className="w-full h-11 pl-10 pr-space-md bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm"
                  id="marketExp"
                  name="marketExp"
                  placeholder={locale === "en" ? "e.g. 5+ years" : "যেমন: ৫+ বছর"}
                  type="text"
                />
              </div>
            </div>

            <div className="flex flex-col gap-space-xs md:col-span-2">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="companyProfile">
                {locale === "en" ? "Brief Company Profile" : "কোম্পানির সংক্ষিপ্ত বিবরণ"}
              </label>
              <textarea
                placeholder={
                  locale === "en"
                    ? "Summary of major past projects and current land requirements in Chattogram..."
                    : "কোম্পানির প্রধান প্রকল্প এবং বর্তমান ল্যান্ড ব্যাংকের সংক্ষিপ্ত বিবরণ দিন..."
                }
                className="w-full p-space-md bg-surface-container-low text-on-surface font-body-md text-body-md rounded-lg focus:outline-none focus:bg-surface-container-lowest shadow-sm leading-relaxed"
                id="companyProfile"
                name="companyProfile"
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Cloudflare Turnstile */}
        <TurnstileWidget />

        {/* Terms */}
        <div className="flex items-start gap-space-sm p-space-md bg-surface-container-high rounded-xl">
          <input
            defaultChecked
            className="mt-1 w-4 h-4 text-primary rounded focus:ring-0 cursor-pointer"
            id="termsConsent"
            name="termsConsent"
            required
            type="checkbox"
          />
          <label className="font-body-sm text-body-sm text-on-surface cursor-pointer select-none" htmlFor="termsConsent">
            {locale === "en"
              ? "We accept PropertyDesk data security and admin-governed facilitation framework. We acknowledge that landowner contact details are strictly confidential and governed under institutional protocols."
              : "আমরা PropertyDesk প্ল্যাটফর্মের তথ্য সুরক্ষা ও অ্যাডমিন-নিয়ন্ত্রিত মধ্যস্থতা কাঠামো গ্রহণ করছি। আমরা স্বীকার করি যে সরাসরি জমির মালিকদের তথ্য গোপনীয় ও প্রাতিষ্ঠানিক চুক্তির আওতাভুক্ত।"}
          </label>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
          <Link
            href="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs px-space-lg py-space-sm rounded-lg bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors font-label-md text-label-md"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            {locale === "en" ? "Back to Sign In" : "লগইন এ ফিরে যান"}
          </Link>
          <button
            disabled={isPending}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-space-sm px-space-xl py-space-md rounded-lg bg-primary text-on-primary hover:bg-primary-container disabled:opacity-50 transition-colors font-label-lg text-label-lg shadow-md cursor-pointer"
            type="submit"
          >
            {isPending ? (
              <>
                <span className="material-symbols-outlined text-[20px] animate-spin">progress_activity</span>
                <span>{locale === "en" ? "Submitting application..." : "আবেদন জমা হচ্ছে..."}</span>
              </>
            ) : (
              <>
                <span>{locale === "en" ? "Submit Developer Application" : "ডেভেলপার নিবন্ধন আবেদন জমা দিন"}</span>
                <span className="material-symbols-outlined text-secondary-fixed-dim text-[20px]">how_to_reg</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
