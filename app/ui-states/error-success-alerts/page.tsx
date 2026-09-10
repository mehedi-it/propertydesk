import { notFound } from "next/navigation";
import { PublicShell } from "@/components/layout/public-shell";

export default function Page() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }
  return (
    <PublicShell>
      <div className="w-full pt-20 bg-surface">
        <div className="pt-8 max-w-7xl mx-auto px-margin"><div className="flex flex-col w-full">
{/* Toast Floating Stack Container (Top-Right Canvas Overlay) */}
<div className="fixed top-24 right-6 z-50 flex flex-col gap-space-sm w-full max-w-md pointer-events-none">
{/* Item 2: Floating Success Toast (ভাসমান সাকসেস টোস্ট) */}
<div className="pointer-events-auto w-full bg-surface-container-lowest shadow-xl rounded overflow-hidden transition-all duration-300 transform translate-y-0 opacity-100 flex flex-col" id="successToastNotification">
<div className="p-space-md flex items-start gap-space-md">
<div className="w-10 h-10 rounded bg-secondary-container/20 flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-secondary font-bold text-[24px]">task_alt</span>
</div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center justify-between gap-space-xs mb-1">
<span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">সফল নিবন্ধন • Verified Action</span>
<span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">১০:৪২ AM</span>
</div>
<p className="font-headline-sm text-headline-sm text-on-surface font-bold leading-snug">
            প্রপার্টি লিস্টিং সফলভাবে জমা হয়েছে
          </p>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            Listing Submitted Successfully — ট্র্যাকিং আইডি <span className="font-numerical-data font-bold text-primary">#PROP-2024-884</span>
</p>
<div className="mt-space-sm flex items-center gap-space-sm">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm px-space-xs py-[2px] rounded bg-surface-container text-primary font-semibold">
<span className="material-symbols-outlined text-[13px]">policy</span> সিডিএ ও রাজস্ব রেকর্ড ট্র্যাকার সচল
            </span>
</div>
</div>
<button className="text-on-surface-variant hover:text-on-surface transition-colors p-1" title="Close" type="button">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
{/* Auto-dismiss Timed Progress Indicator */}
<div className="w-full bg-surface-container h-1 overflow-hidden">
<div className="bg-secondary-container h-full w-full animate-[shrink_7s_linear_forwards] origin-left"></div>
</div>
</div>
{/* Secondary Micro Toast: Node Sync Confirmation */}
<div className="pointer-events-auto w-full bg-primary-container text-on-primary shadow-lg rounded p-space-sm flex items-center justify-between gap-space-sm" id="syncToast">
<div className="flex items-center gap-space-sm min-w-0">
<span className="material-symbols-outlined text-secondary-container text-[18px]">verified</span>
<span className="font-body-sm text-body-sm truncate">আগ্রাবাদ নোড রেকর্ড সিঙ্ক সম্পন্ন (0.12s)</span>
</div>
<button className="text-on-primary-container hover:text-on-primary text-[14px]" type="button">
<span className="material-symbols-outlined text-[16px]">close</span>
</button>
</div>
</div>
{/* Page Breadcrumbs & Module Header (Non-duplicative, Utility Level) */}
<div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
<div>
<div className="flex items-center gap-space-xs font-label-sm text-label-sm text-on-surface-variant mb-1">
<span>ড্যাশবোর্ড</span>
<span className="text-outline-variant">/</span>
<span>রেগুলেশন ও স্টেটাস নোটিফিকেশন</span>
<span className="text-outline-variant">/</span>
<span className="text-primary font-semibold">ভ্যালিডেশন আর্কিটেকচার</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-primary font-bold">
        সতর্কবার্তা, নোটিফিকেশন টোস্ট ও ভ্যালিডেশন স্টেট
      </h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-1">
        PropertyDesk Institutional Oversight &amp; Compliance Alert Matrices (Chattogram Jurisdiction)
      </p>
</div>
{/* Quick Filter & Action Status Segmented Pill */}
<div className="flex items-center gap-space-xs bg-surface-container p-1 rounded">
<button className="px-space-md py-space-xs font-label-sm text-label-sm rounded bg-surface-container-lowest text-primary shadow-sm font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[15px]">fact_check</span> সকল স্টেটাস (Active)
      </button>
<button className="px-space-md py-space-xs font-label-sm text-label-sm rounded text-on-surface-variant hover:text-on-surface font-semibold flex items-center gap-1">
<span className="material-symbols-outlined text-[15px]">history</span> সিস্টেম অডিট লগ
      </button>
</div>
</div>
{/* System Metric Strip */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md mb-space-xl">
<div className="bg-surface-container-lowest p-space-md rounded flex items-center justify-between shadow-sm">
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant uppercase">অমীমাংসিত ত্রুটি (Errors)</div>
<div className="font-headline-lg text-headline-lg text-error font-numerical-data font-bold">০৩ টি</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">দাগ ও খতিয়ান দ্বন্দ্ব</div>
</div>
<div className="w-10 h-10 rounded bg-error-container/40 flex items-center justify-center">
<span className="material-symbols-outlined text-error text-[24px]">gavel</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded flex items-center justify-between shadow-sm">
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant uppercase">অ্যালগরিদমিক ম্যাচিং</div>
<div className="font-headline-lg text-headline-lg text-secondary font-numerical-data font-bold">৯৪.৮%</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">পাসওয়ার্ড ও রেকর্ড ম্যাচ</div>
</div>
<div className="w-10 h-10 rounded bg-secondary-fixed/50 flex items-center justify-center">
<span className="material-symbols-outlined text-secondary text-[24px]">troubleshoot</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded flex items-center justify-between shadow-sm">
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant uppercase">তথ্য গোপনীয়তা স্তর</div>
<div className="font-headline-lg text-headline-lg text-tertiary-container font-numerical-data font-bold">২৫৬-বিট</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">অ্যাডমিন-অনলি অ্যাক্সেস</div>
</div>
<div className="w-10 h-10 rounded bg-surface-container-high flex items-center justify-center">
<span className="material-symbols-outlined text-tertiary-container text-[24px]">encrypted</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-md rounded flex items-center justify-between shadow-sm">
<div>
<div className="font-label-sm text-label-sm text-on-surface-variant uppercase">জমা হওয়া ভ্যালিডেশন</div>
<div className="font-headline-lg text-headline-lg text-primary font-numerical-data font-bold">১,২৮৪</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">রেজিস্ট্রি #৪৪০-সিটিজি</div>
</div>
<div className="w-10 h-10 rounded bg-surface-container-high flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-[24px]">domain_verification</span>
</div>
</div>
</div>
{/* Bento Alert Showcase Grid */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
{/* LEFT COLUMN: Primary Banners & Critical Validation Panels (8 cols) */}
<div className="lg:col-span-8 flex flex-col gap-space-lg">
{/* ITEM 1: Inline Error Banner (ইনলাইন সিস্টেম এরর ব্যানার) */}
<section className="bg-error-container/30 rounded p-space-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-error"></div>
<div className="flex items-start gap-space-md">
<div className="w-11 h-11 rounded bg-error text-on-error flex items-center justify-center shrink-0 shadow-sm">
<span className="material-symbols-outlined text-[26px]">error</span>
</div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex flex-wrap items-center justify-between gap-space-xs mb-1">
<span className="font-label-sm text-label-sm uppercase font-bold text-on-error-container tracking-wider flex items-center gap-1">
<span className="material-symbols-outlined text-[14px]">warning_amber</span> জুডিশিয়াল রেজিস্ট্রি এরর • Registry Mismatch
              </span>
<span className="font-label-sm text-label-sm px-space-xs py-[2px] rounded bg-error text-on-error font-numerical-data font-bold">
                কোড: CTG-DAG-3482
              </span>
</div>
<h2 className="font-headline-md text-headline-md text-on-surface font-bold">
              খতিয়ান ও দাগ ভেরিফিকেশন ব্যর্থ হয়েছে (Dag &amp; Record Verification Failed)
            </h2>
<p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
              আপনার দাখিলকৃত <strong className="text-on-surface">বিএস দাগ নম্বর ৩৪৮২ (BS Dag 3482)</strong> চট্টগ্রাম ভূমি রেকর্ড ও জরিপ অধিদপ্তরের অনলাইন ডাটাবেজের সাথে অসামঞ্জস্যপূর্ণ। বিদ্যমান সরকারি নথিমতে, আগ্রাবাদ বাণিজ্যিক এলাকার অধীন উক্ত খতিয়ানে অন্য অংশীদারের নামভুক্ত স্বত্ব রয়েছে অথবা দাগের খতিয়ান নাম্বারটি সাম্প্রতিক হালনাগাদ বহির্ভূত।
            </p>
<div className="mt-space-md p-space-sm bg-surface-container-lowest rounded flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface-variant">
<span className="material-symbols-outlined text-error text-[18px]">find_in_page</span>
<span>বর্তমান রেজিস্ট্রি স্ট্যাটাস: <strong className="text-on-surface">অমীমাংসিত স্বত্ব / Dispute Pending</strong></span>
</div>
<span className="font-numerical-data text-body-sm text-primary font-semibold">চট্টগ্রাম রেকর্ড জেলা: ০১</span>
</div>
{/* Action buttons as requested by SRS */}
<div className="mt-space-md flex flex-wrap items-center gap-space-sm">
<button className="px-space-lg py-space-xs rounded bg-error text-on-error font-label-md text-label-md font-semibold hover:opacity-95 transition-opacity shadow-sm flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[18px]">rate_review</span>
                রিভিউ রিকোয়েস্ট পাঠান
              </button>
<button className="px-space-lg py-space-xs rounded bg-surface-container-lowest text-on-surface font-label-md text-label-md font-semibold hover:bg-surface-container transition-colors flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[18px]">edit_document</span>
                সংশোধন করুন
              </button>
<a className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors underline ml-auto" href="#">
                সিভিল কোর্ট প্রসিডিংস ম্যানুয়াল দেখুন
              </a></div>
</div>
</div>
</section>
{/* ITEM 3: Warning Banner (সতর্কতামূলক বার্তা - অ্যালগরিদমিক ম্যাচ ডিসক্লেইমার) */}
<section className="bg-secondary-container/25 rounded p-space-lg shadow-sm flex flex-col gap-space-sm relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-secondary-container"></div>
<div className="flex items-start gap-space-md">
<div className="w-11 h-11 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center shrink-0 shadow-sm">
<span className="material-symbols-outlined text-[26px]">warning</span>
</div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center justify-between gap-space-xs mb-1">
<span className="font-label-sm text-label-sm uppercase font-bold text-on-secondary-container tracking-wider">
                আইনি সুরক্ষা ও বাধ্যতামূলক নির্দেশিকা • Statutory Match Protocol
              </span>
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary font-bold">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span> PropertyDesk Compliance
              </span>
</div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
              সিস্টেম ম্যাচিং সতর্কর্তা ও অগ্রিম লেনদেন নিষেধাজ্ঞা
            </h3>
{/* Verbatim SRS specification quote */}
<blockquote className="font-body-md text-body-md text-on-surface mt-2 bg-surface-container-lowest/80 p-space-md rounded font-medium leading-relaxed shadow-sm">
              “সিস্টেম ম্যাচিং একটি প্রাতিষ্ঠানিক প্রস্তাবনা মাত্র, কোনো চুক্তিভিত্তিক গ্যারান্টি নয় (Suggested match - not a guarantee)। সাইট ভিজিট ও দলিল পরীক্ষার পূর্বে কোনো অগ্রিম বায়না লেনদেন সম্পূর্ণ নিষিদ্ধ।”
            </blockquote>
<div className="mt-space-sm flex flex-wrap items-center justify-between gap-space-sm text-body-sm font-body-sm text-on-surface-variant">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-secondary text-[18px]">verified_user</span>
<span>চট্টগ্রাম উন্নয়ন কর্তৃপক্ষ (CDA) ও ভূমি রেজিস্ট্রেশন আইন অনুযায়ী পরিচালিত</span>
</div>
<span className="font-label-sm text-label-sm text-secondary font-bold cursor-pointer hover:underline">
                বিধিমালা ধারা ১২(খ) বিস্তারিত পড়ুন →
              </span>
</div>
</div>
</div>
</section>
{/* ITEM 5: Info Banner (প্রাতিষ্ঠানিক অডিট তথ্য) */}
<section className="bg-surface-container-high rounded p-space-lg shadow-sm flex flex-col gap-space-md relative overflow-hidden">
<div className="absolute top-0 left-0 bottom-0 w-1.5 bg-tertiary-container"></div>
<div className="flex items-start gap-space-md">
<div className="w-11 h-11 rounded bg-primary-container text-on-primary flex items-center justify-center shrink-0 shadow-sm">
<span className="material-symbols-outlined text-[24px]">lock</span>
</div>
<div className="flex flex-col flex-1 min-w-0">
<div className="flex items-center justify-between gap-space-xs mb-1">
<span className="font-label-sm text-label-sm uppercase font-bold text-tertiary-container tracking-wider">
                প্রাতিষ্ঠানিক অডিট ও নিরাপত্তা নীতি • Institutional Security Protocol
              </span>
<span className="font-numerical-data text-label-sm text-on-surface-variant">Fiduciary Audit Active</span>
</div>
<h3 className="font-headline-sm text-headline-sm text-primary font-bold">
              ২৫৬-বিট এনক্রিপশন ও অ্যাডমিন-অনলি ছবি প্রদর্শন নীতি (Privacy Enforcement)
            </h3>
<p className="font-body-md text-body-md text-on-surface-variant mt-1 leading-relaxed">
              PropertyDesk প্ল্যাটফর্মের সমস্ত লেনদেন, খতিয়ান দলিল ও জমির মালিকানার রেকর্ডসমূহ <strong className="text-primary font-bold">256-Bit TLS এন্ড-টু-এন্ড এনক্রিপশন</strong> দ্বারা সুরক্ষিত। বিভ্রান্তিকর বিজ্ঞাপন বা অযাচিত দালাল চক্র প্রতিহত করতে এই প্ল্যাটফর্মে পাবলিক লিস্টিংয়ে সরাসরি জমির ছবি বা ভিডিও প্রদর্শন উন্মুক্ত নয়।
            </p>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mt-space-sm">
<div className="bg-surface-container-lowest p-space-sm rounded flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[20px]">admin_panel_settings</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface font-semibold">অ্যাডমিন-অনলি যাচাইকরণ</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">ভূমি সংক্রান্ত আলোকচিত্র কেবল অনুমোদিত অডিটর যাচাই করেন।</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-sm rounded flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[20px]">fingerprint</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface font-semibold">স্ট্রাকচার্ড মেটাডাটা সিকিউরিটি</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">ছবিহীন টেক্সট-ভিত্তিক কার্ডের মাধ্যমে ভুয়া লিস্টিং প্রতিহত করা হয়।</span>
</div>
</div>
</div>
<div className="mt-space-sm flex items-center justify-between gap-space-sm">
<span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
<span className="material-symbols-outlined text-[16px] text-tertiary-container">policy</span>
                চট্টগ্রাম মেট্রোপলিটন আওতাধীন প্রশাসনিক অডিট লগ
              </span>
<button className="px-space-md py-space-xs rounded bg-primary-container text-on-primary font-label-sm text-label-sm font-semibold hover:opacity-90 transition-opacity" type="button">
                অডিট সনদ পরীক্ষা করুন
              </button>
</div>
</div>
</div>
</section>
</div>
{/* RIGHT COLUMN: ITEM 4 - Form-Level Validation Summary in Bangla & Demo Form Controls (4 cols) */}
<div className="lg:col-span-4 flex flex-col gap-space-lg">
{/* ITEM 4: Form-Level Validation Summary in Bangla (ফর্ম ভ্যালিডেশন ত্রুটি সামারি) */}
<section className="bg-surface-container-lowest rounded p-space-lg shadow-md flex flex-col">
<div className="flex items-center gap-space-sm mb-space-sm pb-space-sm">
<div className="w-8 h-8 rounded bg-error-container/40 flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-error text-[20px]">report_problem</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm text-on-surface font-bold leading-tight">
              ফর্ম ভ্যালিডেশন ত্রুটি সামারি
            </h3>
<span className="font-label-sm text-label-sm text-error font-semibold">৪ টি তথ্যে অসঙ্গতি পাওয়া গেছে</span>
</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
          দাখিলকৃত তথ্য পর্যালোচনা করে দেখা গেছে নিম্নের ঘরগুলোতে সঠিক তথ্য সরবরাহ করা হয়নি। অনুগ্রহ করে প্রতিটি ত্রুটি সংশোধন করে পুনরায় সাবমিট করুন:
        </p>
{/* The exact SRS Bangla error list */}
<ul className="flex flex-col gap-space-sm mb-space-md">
<li className="p-space-sm rounded bg-error-container/20 flex items-start gap-space-xs">
<span className="material-symbols-outlined text-error text-[18px] shrink-0 mt-0.5">cancel</span>
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm text-on-surface font-bold">যোগাযোগের মোবাইল নম্বর:</span>
<span className="font-body-sm text-body-sm text-on-error-container">
                মোবাইল নম্বরটি অবশ্যই ১১ ডিজিটের বৈধ বাংলাদেশি নম্বর হতে হবে (০১৭xxxxxxxx)
              </span>
</div>
</li>
<li className="p-space-sm rounded bg-error-container/20 flex items-start gap-space-xs">
<span className="material-symbols-outlined text-error text-[18px] shrink-0 mt-0.5">cancel</span>
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm text-on-surface font-bold">বাজেট সীমা ফিল্ড:</span>
<span className="font-body-sm text-body-sm text-on-error-container">
                সর্বনিম্ন বাজেট সর্বোচ্চ বাজেটের চেয়ে বেশি হতে পারবে না (Min Budget &gt; Max Budget)
              </span>
</div>
</li>
<li className="p-space-sm rounded bg-error-container/20 flex items-start gap-space-xs">
<span className="material-symbols-outlined text-error text-[18px] shrink-0 mt-0.5">cancel</span>
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm text-on-surface font-bold">ভূমি পরিমাপ ও ইউনিট:</span>
<span className="font-body-sm text-body-sm text-on-error-container">
                জমির পরিমাণ ও কাঠার মাপ আবশ্যক ফিল্ড
              </span>
</div>
</li>
<li className="p-space-sm rounded bg-error-container/20 flex items-start gap-space-xs">
<span className="material-symbols-outlined text-error text-[18px] shrink-0 mt-0.5">cancel</span>
<div className="flex flex-col min-w-0">
<span className="font-label-sm text-label-sm text-on-surface font-bold">নথি আপলোড ও প্রমাণপত্র:</span>
<span className="font-body-sm text-body-sm text-on-error-container">
                প্রশাসনিক খতিয়ান সিএস/আরএস নথি সংযুক্ত করুন
              </span>
</div>
</li>
</ul>
{/* Contextual Demo Form Inputs demonstrating error states in-situ */}
<div className="p-space-md bg-surface-container rounded flex flex-col gap-space-md">
<div className="font-label-sm text-label-sm text-on-surface uppercase font-bold tracking-wider mb-[-4px]">
            সংশোধন ক্ষেত্রসমূহ (Field-Level Rectification)
          </div>
{/* Mobile Phone field in error */}
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center justify-between">
<span>মোবাইল নম্বর <span className="text-error">*</span></span>
<span className="text-error font-body-sm text-body-sm">১১ ডিজিট আবশ্যক</span>
</label>
<div className="relative">
<input className="w-full h-[38px] px-space-sm pr-9 rounded bg-surface-container-lowest text-on-surface font-numerical-data text-numerical-data outline-none shadow-sm" type="text" defaultValue="+880 1712-99" />
<span className="material-symbols-outlined text-error text-[18px] absolute right-2.5 top-2.5">error_outline</span>
</div>
<span className="font-body-sm text-body-sm text-error">ফরম্যাট উদাহরণ: 01712345678</span>
</div>
{/* Budget min/max in error */}
<div className="grid grid-cols-2 gap-space-xs">
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface font-semibold">সর্বনিম্ন বাজেট (৳)</label>
<input className="w-full h-[38px] px-space-sm rounded bg-surface-container-lowest text-on-surface font-numerical-data text-body-md outline-none shadow-sm" type="text" defaultValue="৫,০০,০০,০০০" />
</div>
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface font-semibold">সর্বোচ্চ বাজেট (৳)</label>
<input className="w-full h-[38px] px-space-sm rounded bg-surface-container-lowest text-on-surface font-numerical-data text-body-md outline-none shadow-sm" type="text" defaultValue="৩,৫০,০০,০০০" />
</div>
</div>
<span className="font-body-sm text-body-sm text-error -mt-2">সর্বনিম্ন বাজেট সর্বোচ্চের চেয়ে বেশি হতে পারে না</span>
{/* Katha measurement error */}
<div className="flex flex-col gap-1">
<label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center justify-between">
<span>জমির পরিমাপ (কাঠা / শতাংশ) <span className="text-error">*</span></span>
<span className="text-error font-body-sm text-body-sm">খালি রাখা যাবে না</span>
</label>
<div className="flex items-center gap-space-xs">
<input className="flex-1 h-[38px] px-space-sm rounded bg-surface-container-lowest text-on-surface font-numerical-data text-body-md outline-none shadow-sm" placeholder="পরিমাপ লিখুন..." type="text" />
<div className="h-[38px] px-space-sm rounded bg-surface-container-highest text-primary font-label-sm text-label-sm flex items-center justify-center font-bold">
                কাঠা
              </div>
</div>
</div>
<button className="w-full h-10 rounded bg-primary-container text-on-primary font-label-md text-label-md font-semibold hover:opacity-95 transition-opacity mt-space-xs flex items-center justify-center gap-1 shadow-sm" type="button">
<span className="material-symbols-outlined text-[18px]">cached</span> তথ্য পুনরায় যাচাই ও সংরক্ষণ করুন
          </button>
</div>
</section>
{/* Fiduciary Oversight Registry Reference Card */}
<div className="bg-surface-container-lowest p-space-md rounded shadow-sm flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-sm text-label-sm text-on-surface-variant font-semibold">চট্টগ্রাম সাব-রেজিস্ট্রি যোগাযোগ</span>
<span className="material-symbols-outlined text-secondary text-[20px]">account_balance</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface leading-normal">
          যেকোনো খতিয়ান সমস্যা বা আরএস রেকর্ড সংক্রান্ত যাচাইয়ের জন্য আগ্রাবাদ বাণিজ্যিক এলাকার সমন্বিত হেল্পডেস্কে যোগাযোগ করুন।
        </p>
<div className="flex items-center justify-between font-numerical-data text-body-sm text-primary font-bold pt-1">
<span>হটলাইন: +৮৮০ ৩১-২৫২০০০</span>
<span className="font-label-sm text-label-sm text-secondary uppercase font-semibold">সকাল ৯টা - বিকাল ৫টা</span>
</div>
</div>
</div>
</div>
{/* Real-world Text-Only Structured Metadata Preview (Adhering to PropertyDesk Image-less Policy) */}
<section className="mt-space-xl mb-space-lg flex flex-col gap-space-md">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
<div>
<h3 className="font-headline-md text-headline-md text-primary font-bold">
          সম্পর্কিত খসড়া লিস্টিং যাচাই স্ট্যাটাস (Metadata Status Audit)
        </h3>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          পাবলিক ইমেজ-বিহীন কঠোর টেক্সট মেটাডাটা ও রেজিস্ট্রি ভ্যালিডেশন কার্ড
        </p>
</div>
<div className="flex items-center gap-space-xs">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm px-space-sm py-space-xs rounded bg-surface-container text-primary font-semibold">
<span className="w-2 h-2 rounded-full bg-secondary-container"></span> পোর্ট ও আগ্রাবাদ জোন অডিট
        </span>
</div>
</div>
{/* PropertyDesk Standard Property Card Structure with Visual Category Stripes */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md">
{/* Card 1: Agrabad Commercial Plot (Error Dag Match Context) */}
<div className="relative bg-surface-container-lowest rounded p-space-md shadow-sm flex flex-col justify-between overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-primary"></div>
<div className="flex flex-col gap-space-xs pl-2">
<div className="flex items-center justify-between gap-space-xs">
<span className="font-numerical-data text-label-sm text-on-surface-variant font-bold">ID: #PROP-2024-884</span>
<span className="font-label-sm text-label-sm px-space-xs py-[2px] rounded bg-error-container text-on-error-container font-semibold">
              দাগ ত্রুটিযুক্ত
            </span>
</div>
<div className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">
            আগ্রাবাদ সি/এ বাণিজ্যিক প্লট
          </div>
<div className="font-body-md text-body-md text-on-surface-variant">
            আয়তন: <strong className="text-on-surface font-numerical-data">১২.৫ কাঠা / ২০.৬২৫ শতাংশ</strong>
</div>
<div className="p-space-xs rounded bg-surface-container-low font-body-sm text-body-sm text-error mt-1 flex items-center gap-1">
<span className="material-symbols-outlined text-[15px]">error</span>
<span>বিএস দাগ ৩৪৮২ স্বত্ব বিরোধ রয়েছে</span>
</div>
</div>
<div className="mt-space-md pt-space-sm flex items-center justify-between gap-space-xs pl-2">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant">সর্বমোট প্রস্তাবিত মূল্য</span>
<span className="font-headline-sm text-headline-sm text-primary font-numerical-data font-bold">৳৩,৫০,০০,০০০</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">৳২৮,০০,০০০ / কাঠা</span>
</div>
</div>
{/* Card 2: Nasirabad Developer Land (Verified State) */}
<div className="relative bg-surface-container-lowest rounded p-space-md shadow-sm flex flex-col justify-between overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-secondary-container"></div>
<div className="flex flex-col gap-space-xs pl-2">
<div className="flex items-center justify-between gap-space-xs">
<span className="font-numerical-data text-label-sm text-on-surface-variant font-bold">ID: #PROP-2024-885</span>
<span className="font-label-sm text-label-sm px-space-xs py-[2px] rounded bg-secondary-fixed text-on-secondary-fixed font-semibold">
              ম্যাচ অনুমোদিত
            </span>
</div>
<div className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">
            নাসিরাবাদ হাউজিং সোসাইটি প্লট
          </div>
<div className="font-body-md text-body-md text-on-surface-variant">
            আয়তন: <strong className="text-on-surface font-numerical-data">৮.০ কাঠা / ১৩.২ শতাংশ</strong>
</div>
<div className="p-space-xs rounded bg-surface-container-low font-body-sm text-body-sm text-secondary mt-1 flex items-center gap-1">
<span className="material-symbols-outlined text-[15px]">verified</span>
<span>সিএস ও আরএস রেকর্ড শতভাগ যাচাইকৃত</span>
</div>
</div>
<div className="mt-space-md pt-space-sm flex items-center justify-between gap-space-xs pl-2">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant">সর্বমোট প্রস্তাবিত মূল্য</span>
<span className="font-headline-sm text-headline-sm text-primary font-numerical-data font-bold">৳২,২৪,০০,০০০</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">৳২৮,০০,০০০ / কাঠা</span>
</div>
</div>
{/* Card 3: Panchlaish Medical Area Land (Pending Admin Upload) */}
<div className="relative bg-surface-container-lowest rounded p-space-md shadow-sm flex flex-col justify-between overflow-hidden">
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-outline"></div>
<div className="flex flex-col gap-space-xs pl-2">
<div className="flex items-center justify-between gap-space-xs">
<span className="font-numerical-data text-label-sm text-on-surface-variant font-bold">ID: #PROP-2024-886</span>
<span className="font-label-sm text-label-sm px-space-xs py-[2px] rounded bg-surface-container text-on-surface-variant font-semibold">
              নথি অপেক্ষমাণ
            </span>
</div>
<div className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">
            পাঁচলাইশ আবাসিক সংযোগ ভূমি
          </div>
<div className="font-body-md text-body-md text-on-surface-variant">
            আয়তন: <strong className="text-on-surface font-numerical-data">১৫.২ কাঠা / ২৫.০৮ শতাংশ</strong>
</div>
<div className="p-space-xs rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant mt-1 flex items-center gap-1">
<span className="material-symbols-outlined text-[15px]">upload_file</span>
<span>সিএস/আরএস প্রশাসনিক ভেরিফিকেশন চলছে</span>
</div>
</div>
<div className="mt-space-md pt-space-sm flex items-center justify-between gap-space-xs pl-2">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant">সর্বমোট প্রস্তাবিত মূল্য</span>
<span className="font-headline-sm text-headline-sm text-primary font-numerical-data font-bold">৳৫,৭০,০০,০০০</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant font-numerical-data">৳৩৭,৫০,০০০ / কাঠা</span>
</div>
</div>
</div>
</section>
{/* Interactive JavaScript for Toast Lifecycle */}

</div></div>
      </div>
    </PublicShell>
  );
}
