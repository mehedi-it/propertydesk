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
{/* Underlying Contextual Mockup (Admin Verification Queue View in Background) */}
<div aria-hidden="true" className="relative w-full space-y-space-lg select-none opacity-40 blur-[1px] pointer-events-none">
<div className="flex items-center justify-between bg-surface-container-lowest p-space-lg rounded shadow-sm">
<div className="space-y-space-xs">
<span className="font-label-sm text-label-sm text-secondary font-semibold uppercase tracking-wider">Super Admin / Compliance Review</span>
<h2 className="font-headline-lg text-headline-lg text-primary">লিস্টিং যাচাইকরণ রেজিস্ট্রি (Listing Audit Stream)</h2>
</div>
<div className="flex gap-space-sm">
<span className="px-space-md py-space-xs rounded bg-surface-container text-on-surface-variant font-label-md text-label-md">আইডি: PROP-1024</span>
<span className="px-space-md py-space-xs rounded bg-secondary-container text-on-secondary-container font-label-md text-label-md font-semibold">বিচারাধীন (Under Review)</span>
</div>
</div>
{/* Background Mock Data Card */}
<div className="bg-surface-container-lowest rounded shadow-sm p-space-lg space-y-space-md">
<div className="grid grid-cols-1 md:grid-cols-4 gap-space-md">
<div className="bg-surface-container p-space-md rounded">
<span className="font-label-sm text-label-sm text-on-surface-variant block">জমাদানকারী</span>
<span className="font-label-lg text-label-lg text-primary block mt-1">মোহাম্মদ রফিকুল ইসলাম</span>
</div>
<div className="bg-surface-container p-space-md rounded">
<span className="font-label-sm text-label-sm text-on-surface-variant block">এলাকা ও প্রকৃতি</span>
<span className="font-label-lg text-label-lg text-primary block mt-1">আগ্রাবাদ সি/এ, চট্টগ্রাম</span>
</div>
<div className="bg-surface-container p-space-md rounded">
<span className="font-label-sm text-label-sm text-on-surface-variant block">দাগ নং ও জরিপ</span>
<span className="font-label-lg text-label-lg text-primary block mt-1">BS Dag: 4892 / CS: 1102</span>
</div>
<div className="bg-surface-container p-space-md rounded">
<span className="font-label-sm text-label-sm text-on-surface-variant block">মূল্য প্রাক্কলন</span>
<span className="font-label-lg text-label-lg text-primary block mt-1">৳৪,৫০,০০,০০০</span>
</div>
</div>
</div>
</div>
{/* Rejection Reason Modal Fixed Layer */}
<div className="fixed inset-0 z-50 flex items-center justify-center p-space-sm sm:p-space-lg bg-primary/70 backdrop-blur-sm overflow-y-auto" id="rejection-modal-wrapper">
<div aria-labelledby="modal-headline" aria-modal="true" className="relative w-full max-w-2xl bg-surface-container-lowest rounded shadow-2xl overflow-hidden my-auto transform transition-all duration-200" role="dialog">
{/* Top Authority Accent & Judicial Badge */}
<div className="bg-primary px-space-lg py-space-md flex items-center justify-between">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded bg-error/20 flex items-center justify-center text-on-primary">
<span className="material-symbols-outlined text-error-container text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>gavel</span>
</div>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-surface-variant tracking-wider uppercase">PropertyDesk Statutory Control • Form CTG-902</span>
<span className="font-label-md text-label-md text-on-primary font-semibold">আবাসিক ও বাণিজ্যিক রেকর্ড স্ক্রিনিং প্যানেল</span>
</div>
</div>
<button className="w-8 h-8 rounded flex items-center justify-center text-surface-variant hover:text-on-primary hover:bg-surface-container-highest/20 transition-colors" id="btn-modal-dismiss-top" title="বন্ধ করুন" type="button">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
{/* Main Modal Body */}
<div className="p-space-lg sm:p-space-xl space-y-space-lg">
{/* Modal Heading & Target Record Pill */}
<div className="space-y-space-sm">
<div className="flex items-start justify-between gap-space-sm">
<div>
<h1 className="font-headline-md text-headline-md text-primary font-bold" id="modal-headline">
                আবেদন বা লিস্টিং বাতিলের কারণ উল্লেখ করুন
              </h1>
<span className="font-body-sm text-body-sm text-on-surface-variant block mt-space-xs">
                Rejection Reason, Defect Citation &amp; Official Audit Feedback
              </span>
</div>
<span className="px-space-sm py-space-xs rounded bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold whitespace-nowrap">
              চূড়ান্ত সিদ্ধান্ত
            </span>
</div>
{/* Target Identification Micro-Strip */}
<div className="p-space-md rounded bg-surface-container-low flex flex-wrap items-center gap-x-space-md gap-y-space-xs">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-primary">tag</span>
<span className="font-numerical-data text-numerical-data text-primary">PROP-1024</span>
</div>
<div className="h-3 w-[1px] bg-outline-variant"></div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-on-surface-variant">apartment</span>
<span className="font-label-sm text-label-sm text-on-surface font-semibold">বাণিজ্যিক প্লট, আগ্রাবাদ সি/এ</span>
</div>
<div className="h-3 w-[1px] bg-outline-variant"></div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[16px] text-on-surface-variant">person</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">জমাদানকারী: <strong className="text-on-surface font-semibold">মোহাম্মদ রফিকুল ইসলাম</strong></span>
</div>
</div>
</div>
<form className="space-y-space-lg" id="rejection-form">
{/* Dropdown Section */}
<div className="space-y-space-xs">
<label className="flex items-center justify-between font-label-lg text-label-lg text-primary" htmlFor="rejection-standard-reason">
<span className="flex items-center gap-1">
                নির্দিষ্ট কারণ ড্রপডাউন
                <span className="text-error font-bold">*</span>
<span className="font-body-sm text-body-sm text-on-surface-variant font-normal">(Standard Statutory Defect)</span>
</span>
<span className="font-label-sm text-label-sm text-error bg-error-container/40 px-space-xs py-[2px] rounded">বাধ্যতামূলক</span>
</label>
<div className="relative">
<select className="w-full bg-surface-container-low hover:bg-surface-container text-on-surface font-body-md text-body-md py-space-sm px-space-md rounded appearance-none focus:outline-none focus:bg-surface-container-lowest transition-colors pr-10 cursor-pointer shadow-sm" id="rejection-standard-reason" required>
<option disabled value="">একটি আইনানুগ বাতিলের কারণ নির্বাচন করুন...</option>
<option value="deed_defect">অসম্পূর্ণ বা অস্পষ্ট খতিয়ান / দলিলের কপি (Incomplete or illegible deed copy)</option>
<option value="dag_conflict">সিএস/আরএস বা বিএস দাগ নম্বরের গরমিল (Discrepancy in CS/RS/BS Dag records)</option>
<option value="cda_violation">সিডিএ মাস্টারপ্ল্যান লঙ্ঘন বা জমি অধিগ্রহণ নোটিশ (CDA Masterplan conflict)</option>
<option value="unverified_identity">ভুয়া বা অসমর্থিত মোবাইল নম্বর / ট্রেড লাইসেন্স (Unverified phone or invalid trade license)</option>
<option value="unrealistic_valuation">মূল্য অস্বাভাবিক বা অযৌক্তিক অনুমান (Unrealistic valuation)</option>
<option value="other">অন্যান্য কারণ (Other custom reason)</option>
</select>
<div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-space-md text-on-surface-variant">
<span className="material-symbols-outlined text-[20px]">expand_more</span>
</div>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">
              নির্বাচিত ত্রুটি সরাসরি আবেদনকারীর পোর্টালে সংশোধন নির্দেশিকা হিসেবে নির্দেশিত হবে।
            </p>
</div>
{/* Detailed Explanation / Custom Textarea Section */}
<div className="space-y-space-xs">
<div className="flex items-center justify-between">
<label className="font-label-lg text-label-lg text-primary flex items-center gap-1" htmlFor="detailed-audit-feedback">
                বিস্তারিত বিবরণ ও সংশোধনীয় নির্দেশনা
                <span className="text-error font-bold">*</span>
</label>
<div className="flex items-center gap-1 font-numerical-data text-numerical-data">
<span className="text-primary font-bold" id="char-count-current">0</span>
<span className="text-outline-variant">/</span>
<span className="text-on-surface-variant">500</span>
</div>
</div>
{/* Guidelines banner */}
<div className="p-space-sm rounded bg-surface-container flex items-start gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[18px] text-secondary flex-shrink-0 mt-[1px]">tips_and_updates</span>
<p className="font-body-sm text-body-sm leading-snug">
                আবেদনকারী যেন খতিয়ান সংশোধন, সিডিএ এনওসি বা দলিল রি-আপলোড করতে পারেন সে বিষয়ে স্পষ্ট দলিল ভলিউম নং, পৃষ্ঠা অথবা দাগের উল্লেখ করে সুনির্দিষ্ট বিবরণ প্রদান করুন।
              </p>
</div>
<textarea className="w-full bg-surface-container-low focus:bg-surface-container-lowest text-on-surface font-body-md text-body-md p-space-md rounded focus:outline-none transition-colors resize-none shadow-sm placeholder:text-outline" id="detailed-audit-feedback" maxLength={500} placeholder="উদাহরণ: আরএস পর্চা নং ৭২৮-এর সহিত পেশকৃত দলিলের চৌহদ্দির গরমিল পাওয়া গিয়াছে। অনুচ্ছেদ ৪ অনুযায়ী সর্বশেষ খাজনা দাখিলা সংযুক্ত পূর্বক পুনঃআবেদন করুন..." required rows={4}></textarea>
</div>
{/* Administrative Audit Directive & Checkbox */}
<div className="space-y-space-sm bg-surface-container-low p-space-md rounded">
<div className="flex items-start gap-space-sm">
<div className="flex items-center h-5 mt-0.5">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 cursor-pointer accent-primary" id="sms-dispatch-directive" type="checkbox" />
</div>
<div className="space-y-[2px]">
<label className="font-label-md text-label-md text-primary font-semibold cursor-pointer flex items-center gap-space-xs" htmlFor="sms-dispatch-directive">
<span>আবেদনকারীকে তাৎক্ষণিক সংশোধন নোটিফিকেশন এসএমএস পাঠান</span>
<span className="px-space-xs py-[1px] rounded bg-secondary-container text-on-secondary-container font-label-sm text-label-sm font-semibold">SMS Gateway</span>
</label>
<p className="font-body-sm text-body-sm text-on-surface-variant">
                  টেলিযোগাযোগ গেটওয়ের মাধ্যমে আবেদনকারীর নিবন্ধিত মোবাইল নম্বরে (+880 1712-345678) সংক্ষিপ্ত ট্র্যাকিং লিংক সহ বার্তা পৌঁছাবে।
                </p>
</div>
</div>
<div className="pt-space-xs flex items-center gap-space-xs text-on-surface-variant">
<span className="material-symbols-outlined text-[16px] text-error flex-shrink-0">lock</span>
<span className="font-body-sm text-body-sm italic">
                আইনি অডিট ঘোষণা: এই বাতিলের কারণটি অপরিবর্তনীয় অডিট লগে এবং চট্টগ্রাম ল্যান্ড কোর্ট আর্কাইভে স্থায়ীভাবে সংরক্ষিত হবে।
              </span>
</div>
</div>
{/* Action Buttons Bar */}
<div className="pt-space-sm flex flex-col-reverse sm:flex-row items-center justify-end gap-space-md">
<button className="w-full sm:w-auto px-space-lg py-space-sm rounded bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors text-center" id="btn-modal-dismiss-bottom" type="button">
              ফিরে যান (Dismiss)
            </button>
<button className="w-full sm:w-auto px-space-xl py-space-sm rounded bg-error hover:opacity-95 active:scale-[0.99] text-on-error font-label-lg text-label-lg shadow-md transition-all flex items-center justify-center gap-space-xs" id="btn-confirm-rejection" type="submit">
<span className="material-symbols-outlined text-[18px]">block</span>
<span>বাতিল নিশ্চিত করুন (Confirm Rejection)</span>
</button>
</div>
</form>
</div>
{/* Institutional Footer Ribbon */}
<div className="bg-surface-container px-space-lg py-space-xs flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant">
<div className="flex items-center gap-space-xs">
<span className="w-2 h-2 rounded-full bg-error"></span>
<span>Security Token: CTG-SEC-8849-REVOKED</span>
</div>
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[14px]">history</span>
<span>Logged by: Admin Node-01 (Agrabad Hub)</span>
</div>
</div>
</div>
</div>
{/* Micro-interactions Script */}

</div></div>
      </div>
    </PublicShell>
  );
}
