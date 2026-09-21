import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/layout/public-shell";

export default function Page() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <PublicShell>
      <div className="w-full pt-20 bg-surface">
        <div className="pt-8 max-w-7xl mx-auto px-margin"><div className="flex flex-col w-full items-center justify-center py-6 px-margin-mobile md:px-margin relative">
{/* Subtle Architectural Fiduciary Backdrop Layer */}
<div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-40 overflow-hidden">
<div className="w-[620px] h-[620px] rounded-full bg-surface-container-high blur-3xl -translate-y-8"></div>
<div className="absolute w-[440px] h-[440px] rounded-full bg-secondary-container/10 blur-2xl translate-x-24 translate-y-12"></div>
</div>
{/* Main Security Modal Container */}
<div className="relative w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden z-10">
{/* Top Security State Header Stripe */}
<div className="h-1.5 w-full bg-gradient-to-r from-primary-container via-secondary-container to-primary-container"></div>
<div className="p-6 md:p-8 flex flex-col items-center text-center">
{/* Session Timeout Clock Halo Icon */}
<div className="relative flex items-center justify-center mb-5">
<div className="absolute w-20 h-20 rounded-full bg-secondary-container/20 animate-pulse"></div>
<div className="relative w-16 h-16 rounded-full bg-primary-container flex items-center justify-center shadow-md">
<span className="material-symbols-outlined text-secondary-container text-[34px]" style={{"fontVariationSettings":"'FILL' 1"}}>
            lock_clock
          </span>
</div>
{/* Small Micro Status Pill */}
<div className="absolute -bottom-1 -right-1 bg-surface-container-highest px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
<span className="w-2 h-2 rounded-full bg-error"></span>
<span className="font-label-sm text-label-sm text-on-surface font-semibold">15 MIN TIMEOUT</span>
</div>
</div>
{/* Header Typography */}
<div className="space-y-1.5 max-w-lg mb-6">
<div className="flex items-center justify-center gap-2">
<span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary px-2.5 py-0.5 rounded bg-secondary-fixed/50 font-bold">
            নিরাপত্তা সতর্কতা • FIDUCIARY LOCK
          </span>
</div>
<h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
          নিরাপত্তা সেশনের মেয়াদ শেষ হয়েছে
        </h1>
<p className="font-label-md text-label-md text-on-surface-variant font-semibold tracking-wide">
          (Session Expired • Security Timeout)
        </p>
<p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
          নিরাপত্তা সুরক্ষার স্বার্থে ১৫ মিনিট নিষ্ক্রিয় থাকার কারণে আপনার সেশনটি স্বয়ংক্রিয়ভাবে লগআউট করা হয়েছে।
        </p>
</div>
{/* User Context Lock Card */}
<div className="w-full bg-surface-container-low rounded-lg p-3.5 mb-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded bg-primary text-on-primary flex items-center justify-center flex-shrink-0 font-headline-sm font-bold shadow-sm">
            র
          </div>
<div className="min-w-0">
<div className="flex items-center gap-1.5">
<span className="font-label-lg text-label-lg text-on-surface font-bold truncate">মোহাম্মদ রফিকুল ইসলাম</span>
<span className="material-symbols-outlined text-secondary text-[16px]" title="যাচাইকৃত ব্যবহারকারী">verified</span>
</div>
<div className="font-label-sm text-label-sm text-on-surface-variant">
              ক্রেতা আইডি: <span className="font-numerical-data text-numerical-data text-primary">CTG-BYR-4091</span>
</div>
</div>
</div>
<div className="flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-2 sm:pt-0">
<span className="font-label-sm text-label-sm text-on-surface-variant">নিবন্ধিত মোবাইল:</span>
<span className="font-numerical-data text-numerical-data text-on-surface tracking-wider bg-surface-container px-2 py-0.5 rounded">
            +880 1819-•••429
          </span>
</div>
</div>
{/* Re-Authentication Form */}
<form className="w-full flex flex-col items-center" id="reauth-form">
<div className="w-full mb-2 flex items-center justify-between">
<label className="font-label-sm text-label-sm text-on-surface uppercase tracking-wider font-bold flex items-center gap-1">
<span className="material-symbols-outlined text-[16px] text-primary">pin</span>
            ৬-সংখ্যার নিরাপত্তা পিন (6-Digit Security PIN)
          </label>
<button className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 font-label-sm text-label-sm" id="toggle-pin-visibility" type="button">
<span className="material-symbols-outlined text-[16px]" id="eye-icon">visibility</span>
<span id="eye-label">পিন দেখুন</span>
</button>
</div>
{/* 6-Digit Interactive Inputs */}
<div className="flex items-center justify-between w-full gap-2 sm:gap-3 mb-4">
<input autoFocus className="pin-digit w-12 h-13 sm:w-14 sm:h-14 text-center font-headline-lg text-headline-lg bg-surface-container rounded-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-container focus:outline-none transition-all" inputMode="numeric" maxLength={1} pattern="[0-9]" type="password" />
<input className="pin-digit w-12 h-13 sm:w-14 sm:h-14 text-center font-headline-lg text-headline-lg bg-surface-container rounded-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-container focus:outline-none transition-all" inputMode="numeric" maxLength={1} pattern="[0-9]" type="password" />
<input className="pin-digit w-12 h-13 sm:w-14 sm:h-14 text-center font-headline-lg text-headline-lg bg-surface-container rounded-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-container focus:outline-none transition-all" inputMode="numeric" maxLength={1} pattern="[0-9]" type="password" />
<span className="text-on-surface-variant font-bold text-headline-sm">-</span>
<input className="pin-digit w-12 h-13 sm:w-14 sm:h-14 text-center font-headline-lg text-headline-lg bg-surface-container rounded-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-container focus:outline-none transition-all" inputMode="numeric" maxLength={1} pattern="[0-9]" type="password" />
<input className="pin-digit w-12 h-13 sm:w-14 sm:h-14 text-center font-headline-lg text-headline-lg bg-surface-container rounded-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-container focus:outline-none transition-all" inputMode="numeric" maxLength={1} pattern="[0-9]" type="password" />
<input className="pin-digit w-12 h-13 sm:w-14 sm:h-14 text-center font-headline-lg text-headline-lg bg-surface-container rounded-md focus:bg-surface-container-lowest focus:ring-2 focus:ring-secondary-container focus:outline-none transition-all" inputMode="numeric" maxLength={1} pattern="[0-9]" type="password" />
</div>
{/* Help Link */}
<div className="w-full flex items-center justify-end mb-6">
<a className="font-label-sm text-label-sm text-secondary hover:text-on-secondary-container font-semibold transition-colors flex items-center gap-1" href="#">
<span className="material-symbols-outlined text-[15px]">sms</span>
            পিন ভুলে গেছেন? (Forgot PIN / Resend via SMS)
          </a></div>
{/* Primary CTA Button (Golden Yellow Accent) */}
<button className="w-full py-3.5 px-6 rounded-md bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-lg text-label-lg font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group" id="submit-btn" type="submit">
<span className="material-symbols-outlined text-[20px] transition-transform group-hover:rotate-180">sync</span>
<span>পুনরায় লগইন ও সেশন পুনরুদ্ধার করুন (Re-authenticate &amp; Resume)</span>
</button>
</form>
{/* Fiduciary Data Preservation Note */}
<div className="w-full mt-6 bg-surface-container rounded-lg p-3.5 text-left flex items-start gap-3">
<span className="material-symbols-outlined text-primary text-[20px] flex-shrink-0 mt-0.5">restore_page</span>
<div className="space-y-0.5">
<span className="font-label-sm text-label-sm text-primary font-bold uppercase tracking-wider block">তথ্য সংরক্ষণ নোটিশ (Draft State Saved)</span>
<p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
            আপনার ড্রাফট ফর্ম বা সংরক্ষিত তথ্য নিরাপদে ড্রাফট অবস্থায় রাখা আছে। পিন যাচাইয়ের সাথে সাথে আপনি পূর্বের অবস্থানে ফিরে যাবেন।
          </p>
</div>
</div>
{/* Alternative Secondary Action */}
<div className="mt-6 pt-5 w-full flex items-center justify-center">
<Link href="/login" className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1.5 font-semibold">
<span className="material-symbols-outlined text-[18px]">switch_account</span>
<span>অন্য অ্যাকাউন্টে লগইন করুন (Log in to another account)</span>
</Link></div>
</div>
{/* Security Metadata Footer Bar */}
<div className="bg-surface-container-high px-6 py-2.5 flex items-center justify-between text-on-surface-variant">
<div className="flex items-center gap-1.5 font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[14px] text-secondary">verified_user</span>
<span>IP: 103.145.24.89 (CTG Node)</span>
</div>
<div className="font-label-sm text-label-sm font-numerical-data">
        TIME: 15:42:09 BST
      </div>
</div>
</div>
{/* Reassurance & Compliance Stamp */}
<div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-on-surface-variant font-label-sm text-label-sm">
<div className="flex items-center gap-1">
<span className="material-symbols-outlined text-[16px] text-primary">security</span>
<span>ISO 27001 Fiduciary Protocol</span>
</div>
<span className="hidden sm:inline">•</span>
<div className="flex items-center gap-1">
<span className="material-symbols-outlined text-[16px] text-primary">shield</span>
<span>Encrypted Session Vault #CTG-904</span>
</div>
</div>
</div>
</div>
      </div>
    </PublicShell>
  );
}
