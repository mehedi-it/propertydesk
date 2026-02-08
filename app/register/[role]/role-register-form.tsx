"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { registerAction } from "@/lib/actions/auth";
import { PhoneInput, Icon } from "@/components/ui";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { TurnstileWidget } from "@/components/auth/turnstile-widget";
import { useLanguage } from "@/lib/i18n";

interface Props {
  role: string;
  whatsappNumber?: string;
}

export function RoleRegisterForm({ role, whatsappNumber = "+8801788326333" }: Props) {
  const { locale } = useLanguage();
  const isEn = locale === "en";
  const isSeller = role === "seller";
  const [state, formAction, isPending] = useActionState(registerAction, null);
  const [mobileValue, setMobileValue] = useState("");

  const whatsappMsg = mobileValue
    ? `Hello PropertyDesk, I need help with my account +880${mobileValue}`
    : "Hello PropertyDesk, I need help with my account";
  const whatsappUrl = buildWhatsAppLink(whatsappNumber, whatsappMsg);

  return (
    <div className="bg-surface-container-lowest rounded-xl shadow-md p-6 sm:p-8 relative overflow-hidden border border-outline-variant/30 flex flex-col gap-6">
      <div className="absolute left-0 top-0 right-0 h-1 bg-primary-container"></div>

      {/* Header */}
      <div className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wider text-secondary font-bold">
          {isSeller ? "Seller Registration" : "Buyer Registration"}
        </span>
        <h1 className="text-2xl font-bold text-primary">
          {isSeller
            ? isEn ? "Create Landowner / Seller Profile" : "জমির মালিক / বিক্রেতা প্রোফাইল তৈরি করুন"
            : isEn ? "Create Institutional Buyer Profile" : "প্রাতিষ্ঠানিক ক্রেতা প্রোফাইল তৈরি করুন"}
        </h1>
        <p className="text-sm text-on-surface-variant">
          {isSeller
            ? isEn ? "Register your land or property for verified direct sale." : "আপনার জমি বা প্রপার্টি অডিট-রেডি সরাসরি বিক্রয়ের জন্য নিবন্ধন করুন।"
            : isEn ? "Register directly to acquire verified land and properties in Chattogram." : "চট্টগ্রামের ভেরিফায়েড জমি ও প্রপার্টি ক্রয়ের জন্য সরাসরি নিবন্ধন করুন।"}
        </p>
      </div>

      {/* Admin SMS PIN Protocol Notice */}
      <div className="bg-primary-container text-on-primary rounded-lg p-3.5 flex gap-3 items-start text-xs leading-relaxed">
        <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
          sms
        </span>
        <div>
          <span className="font-semibold text-secondary block mb-0.5">
            {isEn ? "Post-Registration Verification" : "নিবন্ধন পরবর্তী প্রক্রিয়া"}
          </span>
          {isEn
            ? "No OTP required. Upon administrative approval, your 6-character permanent password will be dispatched via SMS."
            : "রেজিস্ট্রেশনের জন্য কোনো ওটিপি (OTP) প্রয়োজন নেই। অ্যাডমিন অনুমোদনের পর আপনার নিবন্ধিত মোবাইলে ৬-ডিজিট সিকিউরিটি পিন এসএমএস করা হবে।"}
        </div>
      </div>

      {/* Error Alert */}
      {state?.error && (
        <div
          role="alert"
          className="bg-error-container text-on-error-container p-4 rounded-lg flex items-start gap-3 shadow-sm border border-error/20"
        >
          <span className="material-symbols-outlined text-error text-[20px] shrink-0 mt-0.5">
            error
          </span>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">{isEn ? "Submission Failed" : "আবেদন জমা ব্যর্থ হয়েছে"}</span>
            <span className="text-xs mt-0.5">{state.error}</span>
          </div>
        </div>
      )}

      {/* Registration Form */}
      <form action={formAction} className="flex flex-col gap-5">
        <input type="hidden" name="role" value={role || "buyer"} />

        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-semibold text-on-surface"
            htmlFor="full_name"
          >
            {isEn ? "Your Full Name*" : "আপনার পূর্ণ নাম (Full Name)*"}
          </label>
          <input
            className="w-full h-12 px-4 rounded-lg bg-surface-container-low text-on-surface text-base focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container border border-outline-variant"
            id="full_name"
            name="full_name"
            required
            type="text"
            placeholder={isEn ? "e.g. John Doe" : "যেমন: মোহাম্মদ রফিকুল ইসলাম"}
          />
          <span className="text-xs text-on-surface-variant">
            {isEn ? "Enter as per National ID or deed documents." : "জাতীয় পরিচয়পত্র অথবা দলিলের নাম অনুযায়ী লিখুন।"}
          </span>
        </div>

        {/* Mobile Number */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-semibold text-on-surface flex items-center justify-between"
            htmlFor="mobile_number"
          >
            <span>{isEn ? "Mobile Number*" : "সচল মোবাইল নম্বর (Mobile Number)*"}</span>
            <span className="text-xs text-on-surface-variant font-normal">
              {isEn ? "Code +880" : "কোড +880"}
            </span>
          </label>
          <PhoneInput
            id="mobile_number"
            name="mobile"
            required
            value={mobileValue}
            onChange={setMobileValue}
          />
          <span className="text-xs text-on-surface-variant">
            {isEn ? "Your password will be sent to this number after approval." : "অনুমোদনের পর এই নম্বরে এসএমএসের মাধ্যমে পিন কোড পৌঁছাবে।"}
          </span>
        </div>

        {/* Email Address (Optional) */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-semibold text-on-surface flex items-center justify-between"
            htmlFor="email_address"
          >
            <span>{isEn ? "Email Address" : "ইমেইল ঠিকানা (Email Address)"}</span>
            <span className="text-xs text-on-surface-variant font-normal">
              {isEn ? "Optional" : "ঐচ্ছিক"}
            </span>
          </label>
          <input
            className="w-full h-12 px-4 rounded-lg bg-surface-container-low text-on-surface text-base focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container border border-outline-variant"
            id="email_address"
            name="email_address"
            type="email"
            placeholder="name@example.com"
          />
        </div>

        {/* Cloudflare Turnstile */}
        <TurnstileWidget />

        {/* Terms Checkbox */}
        <div className="flex items-start gap-3 bg-surface-container-low p-3.5 rounded-lg border border-outline-variant/30">
          <input
            defaultChecked={true}
            className="w-5 h-5 rounded text-primary focus:ring-0 accent-primary mt-0.5 shrink-0 cursor-pointer"
            id="terms_consent"
            name="terms_consent"
            type="checkbox"
            required
          />
          <label
            className="text-xs text-on-surface cursor-pointer select-none leading-relaxed"
            htmlFor="terms_consent"
          >
            {isEn
              ? "I agree to PropertyDesk terms of service and institutional privacy standards. Information is stored securely under data protection guidelines."
              : "আমি PropertyDesk এর প্রাতিষ্ঠানিক নীতি ও শর্তাবলী মেনে নিচ্ছি। আমি সম্মতি দিচ্ছি যে প্রদত্ত তথ্যসমূহ মধ্যস্থতাকারী ডাটাবেজের গোপনীয়তাবিধি অনুযায়ী সংরক্ষিত থাকবে।"}
          </label>
        </div>

        {/* Submit CTA Button */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            className="w-full sm:flex-1 h-12 rounded-lg bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            type="submit"
            disabled={isPending}
          >
            {isPending ? (
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                <span>{isEn ? "Please wait..." : "অনুগ্রহ করে অপেক্ষা করুন..."}</span>
              </div>
            ) : (
              <>
                <span>{isEn ? "Submit Registration Application" : "নিবন্ধন আবেদন জমা দিন (Submit)"}</span>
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
            {isEn ? "Back" : "ফিরে যান"}
          </Link>
        </div>

        {/* Existing Account Link */}
        <div className="flex items-center justify-between text-xs pt-3 border-t border-outline-variant/30">
          <span className="text-on-surface-variant">
            {isEn ? "Already have an account?" : "ইতিমধ্যেই নিবন্ধিত আছেন?"}
          </span>
          <Link
            href="/login"
            className="font-bold text-primary hover:text-secondary hover:underline flex items-center gap-1"
          >
            <span>{isEn ? "Log in" : "লগইন করুন"}</span>
            <span className="material-symbols-outlined text-[14px]">
              arrow_forward
            </span>
          </Link>
        </div>

        {/* Contextual WhatsApp Help Link */}
        <div className="flex items-center justify-center pt-2 text-xs text-on-surface-variant gap-1.5">
          <span>{isEn ? "Need assistance?" : "সহায়তা প্রয়োজন?"}</span>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#25D366] hover:underline font-semibold inline-flex items-center gap-1"
            >
              <Icon name="chat" className="text-[14px] text-[#25D366]" aria-hidden="true" />
              <span>{isEn ? "Contact WhatsApp Support" : "হোয়াটসঅ্যাপে যোগাযোগ করুন"}</span>
            </a>
          )}
        </div>
      </form>
    </div>
  );
}

