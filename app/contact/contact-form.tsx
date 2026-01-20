"use client";

import { useActionState } from "react";
import { submitContactMessageAction, type ContactFormState } from "@/lib/actions/contact";
import { PhoneInput } from "@/components/ui";
import { TurnstileWidget } from "@/components/auth/turnstile-widget";
import { useLanguage } from "@/lib/i18n";

export function ContactForm() {
  const { locale } = useLanguage();
  const [state, formAction, isPending] = useActionState<ContactFormState, FormData>(
    submitContactMessageAction,
    {}
  );

  return (
    <div className="flex flex-col gap-space-md">
      {state?.success && (
        <div className="bg-surface-container-low p-space-md rounded-lg flex items-start gap-space-sm shadow-sm transition-all duration-300">
          <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container flex-shrink-0 mt-0.5">
            <span className="material-symbols-outlined text-[20px]">check_circle</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-label-lg text-label-lg text-primary">
              {locale === "en" ? "Message Received Successfully!" : "বার্তা সফলভাবে গৃহীত হয়েছে!"}
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              {locale === "en"
                ? "Your message has been received. Our executive desk will reach out to you promptly."
                : "আপনার বার্তা সফলভাবে গৃহীত হয়েছে। আমাদের এক্সিকিউটিভ টিম শীঘ্রই আপনার প্রদত্ত নম্বরে যোগাযোগ করবে।"}
            </span>
          </div>
        </div>
      )}

      {state?.error && (
        <div className="bg-error-container/40 border border-error p-space-md rounded-lg flex items-start gap-space-sm shadow-sm">
          <div className="w-8 h-8 rounded-full bg-error text-on-error flex items-center justify-center flex-shrink-0 mt-0.5">
            <span className="material-symbols-outlined text-[20px]">error</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-label-lg text-label-lg text-error font-bold">
              {locale === "en" ? "Could Not Send Message" : "বার্তা পাঠানো যায়নি"}
            </span>
            <span className="font-body-sm text-body-sm text-on-error-container">
              {state.error}
            </span>
          </div>
        </div>
      )}

      <form action={formAction} className="flex flex-col gap-space-md" id="propertydeskContactForm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-label-md text-primary" htmlFor="fullName">
              {locale === "en" ? "Full Name" : "আপনার পূর্ণ নাম"} <span className="text-error">*</span>
            </label>
            <div className="relative">
              <input
                name="name"
                className="w-full h-11 px-space-md rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_#0f2a4a] transition-all"
                id="fullName"
                placeholder={locale === "en" ? "e.g. John Doe" : "যেমন: মোঃ জহিরুল ইসলাম"}
                required
                type="text"
              />
            </div>
            {state?.fieldErrors?.name && (
              <span className="text-xs text-error font-bold">{state.fieldErrors.name}</span>
            )}
          </div>

          {/* Mobile Phone */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-label-md text-primary" htmlFor="mobileNo">
              {locale === "en" ? "Mobile Phone (Bangladesh)" : "সচল মোবাইল নম্বর"} <span className="text-error">*</span>
            </label>
            <PhoneInput
              id="mobileNo"
              name="mobile"
              required
            />
            {state?.fieldErrors?.mobile && (
              <span className="text-xs text-error font-bold">{state.fieldErrors.mobile}</span>
            )}
            <span className="font-body-sm text-body-sm text-on-surface-variant/70 text-right">
              {locale === "en" ? "Enter 11-digit mobile number" : "১১ ডিজিটের নম্বর দিন"}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          {/* Email (Optional) */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-label-md text-primary" htmlFor="emailAddr">
              {locale === "en" ? "Email Address (Optional)" : "ইমেইল ঠিকানা (ঐচ্ছিক)"}
            </label>
            <input
              name="email"
              className="w-full h-11 px-space-md rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_#0f2a4a] transition-all"
              id="emailAddr"
              placeholder="example@domain.com"
              type="email"
            />
            {state?.fieldErrors?.email && (
              <span className="text-xs text-error font-bold">{state.fieldErrors.email}</span>
            )}
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-label-md text-primary" htmlFor="msgSubject">
              {locale === "en" ? "Subject" : "বিষয়"} <span className="text-error">*</span>
            </label>
            <input
              name="subject"
              className="w-full h-11 px-space-md rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_#0f2a4a] transition-all"
              id="msgSubject"
              placeholder={locale === "en" ? "e.g. Land verification request" : "যেমন: নাসিরাবাদ প্লটের কাগজপত্র যাচাই"}
              required
              type="text"
            />
          </div>
        </div>

        {/* Message Body */}
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className="font-label-md text-label-md text-primary" htmlFor="msgBody">
              {locale === "en" ? "Detailed Message" : "আপনার বার্তা বা জিজ্ঞাসা"} <span className="text-error">*</span>
            </label>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              {locale === "en" ? "Include plot or deed numbers" : "কাগজপত্র/প্লট নম্বরসহ উল্লেখ করুন"}
            </span>
          </div>
          <textarea
            name="message"
            className="w-full p-space-md rounded bg-surface-container-low text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_#0f2a4a] transition-all"
            id="msgBody"
            placeholder={
              locale === "en"
                ? "Provide your preferred location, target budget, land area or plot details..."
                : "আপনার আগ্রহের এলাকা, সম্ভাব্য বাজেট, কাঠার পরিমাণ বা জমির ঠিকানা বিস্তারিত লিখুন..."
            }
            required
            rows={4}
          ></textarea>
          {state?.fieldErrors?.message && (
            <span className="text-xs text-error font-bold">{state.fieldErrors.message}</span>
          )}
        </div>

        {/* Bot Protection Widget */}
        <TurnstileWidget />

        {/* Submit CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-space-md pt-space-xs">
          <div className="flex items-center gap-space-xs text-on-surface-variant font-body-sm text-body-sm">
            <span className="material-symbols-outlined text-[18px] text-secondary">security</span>
            <span>
              {locale === "en"
                ? "Inquiries are encrypted and routed directly to the legal desk"
                : "তথ্য সরাসরি এনক্রিপ্ট করে লিগ্যাল ডেস্কে সংরক্ষিত হয়"}
            </span>
          </div>
          <button
            disabled={isPending}
            className="w-full sm:w-auto px-space-xl py-3 rounded-lg bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed hover:text-on-secondary-fixed font-label-lg text-label-lg font-bold flex items-center justify-center gap-space-xs transition-colors shadow-sm cursor-pointer disabled:opacity-60"
            type="submit"
          >
            <span>{isPending ? (locale === "en" ? "Sending..." : "পাঠানো হচ্ছে...") : (locale === "en" ? "Send Message" : "বার্তা পাঠান")}</span>
            <span className="material-symbols-outlined text-[18px]">send</span>
          </button>
        </div>
      </form>
    </div>
  );
}
