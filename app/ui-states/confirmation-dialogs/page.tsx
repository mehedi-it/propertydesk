import { notFound } from "next/navigation";
import { PublicShell } from "@/components/layout/public-shell";

export default function Page() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }
  return (
    <PublicShell>
      <div className="w-full pt-20 bg-surface">
        <div className="pt-8 max-w-7xl mx-auto px-margin"><div className="flex flex-col w-full pb-16">
{/* Top Command & Showcase Header */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
<div className="flex flex-col gap-space-xs">
<div className="flex items-center gap-space-xs">
<span className="px-space-xs py-0.5 rounded bg-primary-container text-on-primary font-label-sm text-label-sm tracking-widest uppercase">REGISTRY PROTOCOL SEC-23</span>
<span className="text-outline text-label-sm font-label-sm">|</span>
<span className="text-on-surface-variant font-label-sm text-label-sm">Administrative Action Modals (নিশ্চিতকরণ ডায়ালগ কনসোল)</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-on-surface tracking-tight font-bold">প্রাতিষ্ঠানিক কনফার্মেশন ও অনুমোদন মডিউল</h1>
<p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
        All fiduciary state-mutations within the Chattogram Land Exchange require dual-language audit confirmation. Review modal behaviors below or trigger individual interactive prompts.
      </p>
</div>
{/* Quick Launch Triggers Pill-Bar */}
<div className="flex items-center flex-wrap gap-space-xs bg-surface-container-high p-space-xs rounded-lg">
<button className="px-space-sm py-space-xs rounded bg-surface-container-lowest text-primary hover:bg-primary hover:text-on-primary font-label-md text-label-md transition-all flex items-center gap-1 shadow-sm">
<span className="material-symbols-outlined text-[16px]">send</span> সাধারণ দাখিল
      </button>
<button className="px-space-sm py-space-xs rounded bg-surface-container-lowest text-error hover:bg-error hover:text-on-error font-label-md text-label-md transition-all flex items-center gap-1 shadow-sm">
<span className="material-symbols-outlined text-[16px]">delete_sweep</span> ট্র্যাশে স্থানান্তর
      </button>
<button className="px-space-sm py-space-xs rounded bg-surface-container-lowest text-secondary hover:bg-secondary-container hover:text-on-secondary-container font-label-md text-label-md transition-all flex items-center gap-1 shadow-sm">
<span className="material-symbols-outlined text-[16px]">visibility_off</span> আনপাবলিশ
      </button>
<button className="px-space-sm py-space-xs rounded bg-surface-container-lowest text-primary-container hover:bg-primary-container hover:text-on-primary font-label-md text-label-md transition-all flex items-center gap-1 shadow-sm">
<span className="material-symbols-outlined text-[16px]">task_alt</span> চাহিদা সমাপ্তি
      </button>
<button className="px-space-sm py-space-xs rounded bg-surface-container-lowest text-tertiary-container hover:bg-tertiary-container hover:text-on-tertiary font-label-md text-label-md transition-all flex items-center gap-1 shadow-sm">
<span className="material-symbols-outlined text-[16px]">event_busy</span> ভিজিট বাতিল
      </button>
</div>
</div>
{/* Operational Overview & Audit Metrics */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-space-md mb-space-xl">
<div className="bg-surface-container-lowest p-space-md rounded-lg flex flex-col justify-between shadow-sm">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Registry Desk Status</span>
<span className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse"></span>
</div>
<div className="mt-space-sm">
<span className="font-headline-lg text-headline-lg text-primary font-bold">Agrabad Node #04</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Fiduciary Ledger Operational</p>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-lg flex flex-col justify-between shadow-sm">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Pending Confirmations</span>
<span className="material-symbols-outlined text-primary text-[20px]">assignment_turned_in</span>
</div>
<div className="mt-space-sm">
<span className="font-headline-lg text-headline-lg text-primary font-bold">14 Deeds</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Awaiting 2FA signature match</p>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-lg flex flex-col justify-between shadow-sm">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Trash Recovery Limit</span>
<span className="material-symbols-outlined text-secondary text-[20px]">history</span>
</div>
<div className="mt-space-sm">
<span className="font-headline-lg text-headline-lg text-on-surface font-bold">30 Days</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">Statutory purge buffer period</p>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded-lg flex flex-col justify-between shadow-sm">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Site Visit Notice Window</span>
<span className="material-symbols-outlined text-error text-[20px]">timer</span>
</div>
<div className="mt-space-sm">
<span className="font-headline-lg text-headline-lg text-primary font-bold">24 Hours</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">বাধ্যতামূলক অবহিতকরণ শর্ত</p>
</div>
</div>
</div>
{/* SHOWCASE CANVAS: All 5 Institutional Modals Displayed in Clean Grid Context */}
<div className="flex flex-col gap-space-xl">
<div className="flex items-center justify-between border-b pb-space-sm">
<div>
<h2 className="font-headline-md text-headline-md text-on-surface font-bold">প্রাতিষ্ঠানিক ৫টি কনফার্মেশন ইন্টারফেস (Modal Showcase Grid)</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">Each dialog preserves institutional rigor with explicit liability and audit warnings.</p>
</div>
<span className="px-space-sm py-1 bg-surface-container-high rounded text-on-surface font-label-sm text-label-sm">High-Dpi Specimen Mode</span>
</div>
{/* DIALOG 1: Generic Submission Confirmation */}
<div className="w-full bg-surface-container-high/60 p-space-lg rounded-xl flex items-center justify-center">
<div className="w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden flex flex-col">
{/* Header */}
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
<span className="material-symbols-outlined text-[24px]">verified</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-2">
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm uppercase">CTG-REG-FORM #892</span>
<span className="font-label-sm text-label-sm text-outline">Stage: Desk Transmission</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">আপনি কি আবেদনটি জমা দিতে নিশ্চিত?</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Are you sure you want to submit this land aggregation file?</span>
</div>
</div>
{/* Body / Legal Disclaimer */}
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            এই আবেদনটি দাখিল করার পর সকল নথিপত্র এবং রেকর্ড সরাসরি <strong className="text-on-surface">চট্টগ্রাম জেলা সাব-রেজিস্ট্রি কন্ট্রোল ডেস্কে (Agrabad Registry Node)</strong> অনুমোদনের জন্য প্রেরণ করা হবে। একবার জমা দেওয়ার পর অভ্যন্তরীণ বিএস/আরএস খতিয়ান বিবরণী সংশোধন করতে প্রশাসনিক রিভিউ প্রয়োজন হবে।
          </p>
<div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[20px]">account_balance</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface font-semibold">Chattogram Registry Unit #440-CTG</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Queue clearance: ~2 business hours</span>
</div>
</div>
<span className="font-numerical-data text-numerical-data text-primary">BDT 0.00 Fee</span>
</div>
</div>
{/* Footer Actions */}
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md font-semibold" type="button">
            বাতিল করুন (Dismiss)
          </button>
<button className="px-space-lg py-2 rounded-lg bg-primary text-on-primary hover:bg-primary-container transition-colors font-label-md text-label-md font-semibold shadow-sm flex items-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[18px]">send</span> নিশ্চিত ও দাখিল করুন (Confirm &amp; Submit)
          </button>
</div>
</div>
</div>
{/* DIALOG 2: Soft Delete / Trash Confirmation */}
<div className="w-full bg-surface-container-high/60 p-space-lg rounded-xl flex items-center justify-center">
<div className="w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden flex flex-col">
{/* Header */}
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start gap-space-md">
<div className="w-10 h-10 rounded-lg bg-error-container flex items-center justify-center text-error shrink-0">
<span className="material-symbols-outlined text-[24px]">delete_forever</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-2">
<span className="px-1.5 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-label-sm uppercase">PROPERTY ID: PLOT-CTG-9041</span>
<span className="font-label-sm text-label-sm text-error font-semibold">Non-Destructive Soft Delete</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-error font-bold mt-1">লিস্টিংটি ট্র্যাশে স্থানান্তর নিশ্চিতকরণ</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Confirm Transfer of Property Listing to Trash</span>
</div>
</div>
{/* Body / Reassurance Notice */}
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            আপনি কি নিশ্চিত যে <span className="font-semibold text-on-surface">পাঁচলাইশ আবাসিক এলাকা, প্লট নং ১২/এ (৮.৫ কাঠা)</span> লিস্টিংটি ট্র্যাশে স্থানান্তর করতে চান? লিস্টিংটি তাৎক্ষণিকভাবে পাবলিক ভিউ ও ম্যাচিং ইঞ্জিনের আওতা বহির্ভূত হবে।
          </p>
<div className="p-space-sm rounded-lg bg-error-container/30 flex items-start gap-space-sm">
<span className="material-symbols-outlined text-error text-[20px] mt-0.5">restore_from_trash</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface font-bold">৩০ দিনের পুনরুদ্ধার গ্যারান্টি (30-Day Recovery Buffer)</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">স্থায়ী অডিট মুছে ফেলার (Permanent Purge) পূর্ব পর্যন্ত আগামী ৩০ দিন ট্র্যাশ মডিউল থেকে এই লিস্টিংটি যেকোনো মুহূর্তে পুনঃস্থাপন করা যাবে।</span>
</div>
</div>
</div>
{/* Footer Actions */}
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md font-semibold" type="button">
            ফিরে যান (Keep Listing)
          </button>
<button className="px-space-lg py-2 rounded-lg bg-error text-on-error hover:opacity-95 transition-colors font-label-md text-label-md font-semibold shadow-sm flex items-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[18px]">delete_sweep</span> ট্র্যাশে পাঠান (Move to Trash)
          </button>
</div>
</div>
</div>
{/* DIALOG 3: Unpublish Listing Dialog */}
<div className="w-full bg-surface-container-high/60 p-space-lg rounded-xl flex items-center justify-center">
<div className="w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden flex flex-col">
{/* Header */}
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start gap-space-md">
<div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
<span className="material-symbols-outlined text-[24px]">visibility_off</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-2">
<span className="px-1.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm uppercase font-semibold">VISIBILITY OVERRIDE</span>
<span className="font-label-sm text-label-sm text-secondary font-semibold">Nasirabad Heavy Ind. #03</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">পাবলিক প্ল্যাটফর্ম থেকে লিস্টিং প্রত্যাহার</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Unpublish Property from Public &amp; Matching Feeds</span>
</div>
</div>
{/* Body */}
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            প্রত্যাহার নিশ্চিত করলে ক্রেতা বা ডেভেলপমেন্ট পার্টনাররা পাবলিক সার্চে এই পাঠ্য-ভিত্তিক লিস্টিং আর দেখতে পাবেন না। স্বয়ংক্রিয় অ্যালগরিদমিক ম্যাচিং এবং দৈনিক ডাইজেস্ট থেকেও এটি অপসারিত থাকবে।
          </p>
<div className="bg-surface-container-low p-space-sm rounded-lg flex flex-col gap-1">
<div className="flex items-center justify-between font-label-sm text-label-sm">
<span className="text-on-surface-variant">বর্তমান স্ট্যাটাস (Current State):</span>
<span className="font-semibold text-primary">পাবলিক ও সক্রিয় (Active Public)</span>
</div>
<div className="flex items-center justify-between font-label-sm text-label-sm">
<span className="text-on-surface-variant">প্রত্যাশিত স্ট্যাটাস (Target State):</span>
<span className="font-semibold text-secondary">ড্রাফট / আনপাবলিশড (Internal Only)</span>
</div>
<div className="flex items-center justify-between font-label-sm text-label-sm">
<span className="text-on-surface-variant">নথি সংরক্ষণ (File Preservation):</span>
<span className="font-semibold text-on-surface">সকল আরএস/বিএস রেকর্ড অক্ষুণ্ণ থাকবে</span>
</div>
</div>
</div>
{/* Footer Actions */}
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md font-semibold" type="button">
            বাতিল (Keep Published)
          </button>
<button className="px-space-lg py-2 rounded-lg bg-secondary-container text-on-secondary-container hover:opacity-90 transition-colors font-label-md text-label-md font-semibold shadow-sm flex items-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[18px]">pause_circle</span> প্রত্যাহার কার্যকর করুন (Unpublish)
          </button>
</div>
</div>
</div>
{/* DIALOG 4: Close Buyer Requirement Dialog */}
<div className="w-full bg-surface-container-high/60 p-space-lg rounded-xl flex items-center justify-center">
<div className="w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden flex flex-col">
{/* Header */}
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start gap-space-md">
<div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shrink-0">
<span className="material-symbols-outlined text-[24px]">rule_folder</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-2">
<span className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm uppercase font-bold">BUYER REQ: BUY-208</span>
<span className="font-label-sm text-label-sm text-outline">Client: KDS Logistics Unit</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">ক্রয় চাহিদা সম্পন্ন বা বন্ধ ঘোষণা</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Close / Fulfill Buyer Procurement Mandate</span>
</div>
</div>
{/* Body with Reason Selector */}
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            এই ক্রয় চাহিদাটি বন্ধ করার কারণ নির্বাচন করুন। এর ফলে সংশ্লিষ্ট ল্যান্ড ব্রোকারদের ম্যাচিং নোটিফিকেশন প্রেরণ বন্ধ হবে এবং অডিট ট্রেইল সংরক্ষণ করা হবে।
          </p>
<div className="flex flex-col gap-2 mt-1">
<label className="font-label-md text-label-md text-on-surface font-semibold">বন্ধ করার কারণ নির্ধারণ (Select Reason):</label>
<div className="space-y-1.5">
<label className="flex items-center gap-space-sm p-space-sm bg-surface rounded-lg cursor-pointer hover:bg-surface-container transition-colors">
<input defaultChecked={true} className="text-primary focus:ring-primary accent-primary w-4 h-4" name="close_reason" type="radio" />
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-semibold">জমি কেনা সম্পন্ন হয়েছে (Purchased &amp; Settled)</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">PropertyDesk নেটওয়ার্ক বা নিজস্ব চুক্তির মাধ্যমে ক্রয় সম্পন্ন।</span>
</div>
</label>
<label className="flex items-center gap-space-sm p-space-sm bg-surface rounded-lg cursor-pointer hover:bg-surface-container transition-colors">
<input className="text-primary focus:ring-primary accent-primary w-4 h-4" name="close_reason" type="radio" />
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-semibold">বাজেট বা প্রকল্প পরিবর্তন (Budget Revised / Redirected)</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">বিনিয়োগকারী অন্য খাতে তহবিল স্থানান্তর করেছেন বা বাজেট পুনর্বিবেচনাধীন।</span>
</div>
</label>
<label className="flex items-center gap-space-sm p-space-sm bg-surface rounded-lg cursor-pointer hover:bg-surface-container transition-colors">
<input className="text-primary focus:ring-primary accent-primary w-4 h-4" name="close_reason" type="radio" />
<div className="flex flex-col">
<span className="font-label-md text-label-md text-on-surface font-semibold">স্থগিত বা বাতিলকরণ (Postponed / Cancelled Mandate)</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">বর্তমানে ক্রয় চাহিদাটি নিষ্ক্রিয় ও অনির্দিষ্টকালের জন্য স্থগিত।</span>
</div>
</label>
</div>
</div>
</div>
{/* Footer Actions */}
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md font-semibold" type="button">
            বাতিল (Keep Open)
          </button>
<button className="px-space-lg py-2 rounded-lg bg-primary-container text-on-primary hover:bg-primary transition-colors font-label-md text-label-md font-semibold shadow-sm flex items-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[18px]">check_circle</span> চাহিদা বন্ধ সম্পন্ন করুন (Close Req)
          </button>
</div>
</div>
</div>
{/* DIALOG 5: Cancel Site Visit Dialog */}
<div className="w-full bg-surface-container-high/60 p-space-lg rounded-xl flex items-center justify-center">
<div className="w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-xl overflow-hidden flex flex-col">
{/* Header */}
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start gap-space-md">
<div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shrink-0">
<span className="material-symbols-outlined text-[24px]">event_busy</span>
</div>
<div className="flex flex-col min-w-0">
<div className="flex items-center gap-2">
<span className="px-1.5 py-0.5 rounded bg-surface-container text-tertiary-container font-label-sm text-label-sm uppercase font-bold">VISIT SCHED: SV-502</span>
<span className="font-label-sm text-label-sm text-outline">Date: 28 Oct 2024, 11:30 AM</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">অনুমোদিত সাইট ভিজিট বাতিল করবেন?</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Cancel Scheduled Ground Verification Visit</span>
</div>
</div>
{/* Body with Reason Textarea & 24hr Notice Mandate */}
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<div className="p-space-sm rounded-lg bg-secondary-fixed/40 flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">priority_high</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface font-bold">আইনগত নীতি: ২৪ ঘণ্টা পূর্বে অবহিতকরণ বাধ্যতামূলক</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">
                জমি মালিক, রাজস্ব প্রতিনিধি ও ক্রেতা পক্ষকে সমন্বয়ের জন্য ন্যূনতম ২৪ ঘণ্টার পূর্বে নোটিশ প্রদান করতে হয়। শেষ মুহূর্তের বাতিলের ক্ষেত্রে প্রাতিষ্ঠানিক অডিট নোট যুক্ত হবে।
              </span>
</div>
</div>
<div className="flex flex-col gap-1.5 mt-1">
<label className="font-label-md text-label-md text-on-surface font-semibold">বাতিলকরণের সুনির্দিষ্ট কারণ (Mandatory Reason):</label>
<textarea className="w-full p-space-sm rounded-lg bg-surface text-on-surface font-body-md text-body-md focus:outline-none focus:ring-1 focus:ring-primary shadow-inner resize-none" placeholder="যেমন: অপ্রত্যাশিত প্রাকৃতিক দুর্যোগ, ক্রেতার জরুরি বৈঠক বা আইনি নথিপত্রের অনুলিপি প্রস্তুতিতে বিলম্ব..." rows={3}></textarea>
</div>
</div>
{/* Footer Actions */}
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container-high transition-colors font-label-md text-label-md font-semibold" type="button">
            ভিজিট বহাল রাখুন (Keep Visit)
          </button>
<button className="px-space-lg py-2 rounded-lg bg-error text-on-error hover:opacity-95 transition-colors font-label-md text-label-md font-semibold shadow-sm flex items-center gap-1.5" type="button">
<span className="material-symbols-outlined text-[18px]">cancel</span> ভিজিট বাতিল ঘোষণা (Confirm Cancellation)
          </button>
</div>
</div>
</div>
</div>
{/* INTERACTIVE POP-UP MODAL OVERLAY WRAPPER (Controlled by JavaScript) */}
<div className="fixed inset-0 z-50 hidden items-center justify-center p-space-md bg-primary/60 backdrop-blur-sm transition-opacity duration-200" id="modal-backdrop">
{/* 1. Interactive Generic Submission Dialog */}
<div className="modal-card hidden w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden flex flex-col transform transition-transform" id="modal-generic">
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start justify-between gap-space-md">
<div className="flex items-start gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
<span className="material-symbols-outlined text-[24px]">verified</span>
</div>
<div>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface font-label-sm text-label-sm uppercase">CTG-REG-FORM #892</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">আপনি কি আবেদনটি জমা দিতে নিশ্চিত?</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Are you sure to submit?</span>
</div>
</div>
<button className="text-outline hover:text-on-surface p-1 rounded">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<p className="font-body-md text-body-md text-on-surface-variant">
          এই রেকর্ডটি সরাসরি <strong>চট্টগ্রাম জেলা সাব-রেজিস্ট্রি কন্ট্রোল ডেস্কে</strong> প্রেরিত হবে। সাবমিশনের পর ডেটা পরিবর্তন লক করা হবে।
        </p>
<div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between text-body-sm font-body-sm">
<span>রেজিস্ট্রেশন নোড: Agrabad C/A</span>
<span className="font-semibold text-primary">আইনি বৈধতা সম্পন্ন</span>
</div>
</div>
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md font-semibold">বাতিল (Dismiss)</button>
<button className="px-space-lg py-2 rounded-lg bg-primary text-on-primary font-label-md text-label-md font-semibold">নিশ্চিত করুন</button>
</div>
</div>
{/* 2. Interactive Soft Delete Dialog */}
<div className="modal-card hidden w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden flex flex-col transform transition-transform" id="modal-delete">
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start justify-between gap-space-md">
<div className="flex items-start gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-error-container flex items-center justify-center text-error shrink-0">
<span className="material-symbols-outlined text-[24px]">delete_forever</span>
</div>
<div>
<span className="px-1.5 py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-label-sm uppercase">PLOT-CTG-9041</span>
<h3 className="font-headline-sm text-headline-sm text-error font-bold mt-1">লিস্টিংটি ট্র্যাশে স্থানান্তর নিশ্চিতকরণ</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Move Listing to Trash</span>
</div>
</div>
<button className="text-outline hover:text-on-surface p-1 rounded">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<p className="font-body-md text-body-md text-on-surface-variant">
          লিস্টিংটি অবিলম্বে সর্বসাধারণের অনুসন্ধান ও ল্যান্ড ম্যাচিং ড্যাশবোর্ড থেকে প্রত্যাহার করা হবে।
        </p>
<div className="p-space-sm rounded-lg bg-error-container/30 flex items-center gap-space-sm">
<span className="material-symbols-outlined text-error text-[20px]">schedule</span>
<span className="font-body-sm text-body-sm text-on-surface">আগামী <strong>৩০ দিনের মধ্যে</strong> ট্র্যাশ মডিউল থেকে রিস্টোর করতে পারবেন।</span>
</div>
</div>
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md font-semibold">বাতিল</button>
<button className="px-space-lg py-2 rounded-lg bg-error text-on-error font-label-md text-label-md font-semibold">ট্র্যাশে স্থানান্তর</button>
</div>
</div>
{/* 3. Interactive Unpublish Dialog */}
<div className="modal-card hidden w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden flex flex-col transform transition-transform" id="modal-unpublish">
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start justify-between gap-space-md">
<div className="flex items-start gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
<span className="material-symbols-outlined text-[24px]">visibility_off</span>
</div>
<div>
<span className="px-1.5 py-0.5 rounded bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm uppercase font-semibold">UNPUBLISH OVERRIDE</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">পাবলিক প্ল্যাটফর্ম থেকে লিস্টিং প্রত্যাহার</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Unpublish Property</span>
</div>
</div>
<button className="text-outline hover:text-on-surface p-1 rounded">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<p className="font-body-md text-body-md text-on-surface-variant">
          লিস্টিংটি পাবলিক সার্চ ও বায়ার রেকমেন্ডেশন থেকে সাময়িকভাবে প্রত্যাহার করা হবে। আপনি যেকোনো সময় পুনরায় পাবলিশ করতে পারেন।
        </p>
</div>
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md font-semibold">বাতিল</button>
<button className="px-space-lg py-2 rounded-lg bg-secondary-container text-on-secondary-container font-label-md text-label-md font-semibold">প্রত্যাহার সম্পন্ন</button>
</div>
</div>
{/* 4. Interactive Close Buyer Req Dialog */}
<div className="modal-card hidden w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden flex flex-col transform transition-transform" id="modal-close-buyer">
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start justify-between gap-space-md">
<div className="flex items-start gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shrink-0">
<span className="material-symbols-outlined text-[24px]">task_alt</span>
</div>
<div>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-primary font-label-sm text-label-sm uppercase font-bold">REQ ID: BUY-208</span>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">ক্রয় চাহিদা সম্পন্ন বা বন্ধ ঘোষণা</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Close Requirement BUY-208</span>
</div>
</div>
<button className="text-outline hover:text-on-surface p-1 rounded">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<label className="font-label-md text-label-md text-on-surface font-semibold">চাহিদা বন্ধের কারণ সিলেক্ট করুন:</label>
<select className="w-full p-space-sm rounded-lg bg-surface text-on-surface font-body-md text-body-md border-0 focus:ring-1 focus:ring-primary">
<option>জমি কেনা সম্পন্ন হয়েছে (Purchased)</option>
<option>বাজেট পরিবর্তন (Budget Revision)</option>
<option>স্থগিত বা বাতিলকরণ (Postponed)</option>
</select>
</div>
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md font-semibold">ফিরে যান</button>
<button className="px-space-lg py-2 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md font-semibold">বন্ধ ঘোষণা করুন</button>
</div>
</div>
{/* 5. Interactive Cancel Visit Dialog */}
<div className="modal-card hidden w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl overflow-hidden flex flex-col transform transition-transform" id="modal-visit">
<div className="px-space-lg pt-space-lg pb-space-sm flex items-start justify-between gap-space-md">
<div className="flex items-start gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shrink-0">
<span className="material-symbols-outlined text-[24px]">event_busy</span>
</div>
<div>
<span className="px-1.5 py-0.5 rounded bg-surface-container text-tertiary-container font-label-sm text-label-sm uppercase font-bold"></span>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">অনুমোদিত সাইট ভিজিট বাতিল করবেন?</h3>
<span className="font-label-md text-label-md text-on-surface-variant font-medium">Cancel Scheduled Site Visit</span>
</div>
</div>
<button className="text-outline hover:text-on-surface p-1 rounded">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="px-space-lg py-space-sm flex flex-col gap-space-sm">
<div className="p-space-sm rounded-lg bg-secondary-fixed/30 text-body-sm font-body-sm text-on-surface flex items-center gap-2">
<span className="material-symbols-outlined text-secondary text-[18px]">info</span>
          ২৪ ঘণ্টা পূর্বে অবহিতকরণ বাধ্যতামূলক শর্ত।
        </div>
<input className="w-full p-space-sm rounded-lg bg-surface text-on-surface font-body-md text-body-md focus:ring-1 focus:ring-primary focus:outline-none" placeholder="বাতিল করার কারণ লিখুন (Mandatory Reason)..." type="text" />
</div>
<div className="px-space-lg py-space-md bg-surface-container flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md font-semibold">ভিজিট বহাল রাখুন</button>
<button className="px-space-lg py-2 rounded-lg bg-error text-on-error font-label-md text-label-md font-semibold">বাতিল নিশ্চিত করুন</button>
</div>
</div>
</div>
{/* Confirmation Toast Notification */}
<div className="fixed bottom-6 right-6 z-50 hidden items-center gap-space-sm px-space-md py-space-sm rounded-lg bg-primary text-on-primary shadow-xl" id="toast-notify">
<span className="material-symbols-outlined text-secondary-container text-[20px]">check_circle</span>
<span className="font-body-md text-body-md font-medium" id="toast-text">অনুরোধ সফলভাবে সংরক্ষিত হয়েছে।</span>
</div>
</div>
</div>
      </div>
    </PublicShell>
  );
}
