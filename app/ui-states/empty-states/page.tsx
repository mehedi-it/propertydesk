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
{/* Status & Header Meta Bar */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
<div className="flex flex-col">
<div className="flex items-center gap-space-xs mb-space-xs">
<span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container">
<span className="material-symbols-outlined text-[13px] font-bold">hourglass_empty</span>
</span>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
          সিস্টেম ভিউ কোড: ডিএস-নাল-২০ / Null State UI System Specs
        </span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary tracking-tight font-bold">
        খালি তথ্য ও শূন্য অবস্থা ভিউ
        <span className="font-headline-md text-headline-md text-on-surface-variant font-normal block md:inline md:ml-space-xs">
          (Zero Data &amp; Edge State Ledger)
        </span>
</h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-1 max-w-3xl">
        চট্টগ্রাম সিটি কর্পোরেশন ও সিডিএ (CDA) আওতাভুক্ত ভূমি ও বাণিজ্যিক লট রেজিস্ট্রি ডাটাবেজে শূন্য ফলাফল, ফিল্টার মিসম্যাচ এবং সিস্টেম ট্র্যাকার স্টেট প্রদর্শনের প্রাতিষ্ঠানিক স্ট্যান্ডার্ড গাইডলাইন।
      </p>
</div>
{/* Right Live Counter & Node Telemetry */}
<div className="flex items-center gap-space-sm bg-surface-container-high px-space-md py-space-xs rounded-lg self-start md:self-auto">
<div className="flex flex-col text-right">
<span className="font-label-sm text-label-sm text-on-surface-variant">Active Search Session</span>
<span className="font-numerical-data text-numerical-data text-primary">SESSION #CTG-98842-X</span>
</div>
<div className="w-[1px] h-7 bg-surface-variant"></div>
<span className="inline-flex items-center gap-1 font-label-md text-label-md bg-surface-container-lowest text-secondary px-space-xs py-[2px] rounded">
<span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
        লাইভ সিঙ্ক চালু
      </span>
</div>
</div>
{/* Operational Filter Banner (Mocked Context Trigger) */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm mb-space-xl flex flex-wrap items-center justify-between gap-space-md">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary text-[20px]">filter_alt_off</span>
<div className="flex flex-wrap items-center gap-space-xs font-label-md text-label-md text-on-surface">
<span className="font-semibold text-primary">বর্তমান সক্রিয় ফিল্টার:</span>
<span className="bg-surface-container text-on-surface-variant px-space-xs py-[2px] rounded inline-flex items-center gap-1">
          মৌজা: পাঁচলাইশ (CS/RS) <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-error">close</span>
</span>
<span className="bg-surface-container text-on-surface-variant px-space-xs py-[2px] rounded inline-flex items-center gap-1">
          আকার: ২৫+ কাঠা <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-error">close</span>
</span>
<span className="bg-surface-container text-on-surface-variant px-space-xs py-[2px] rounded inline-flex items-center gap-1">
          বাজেট: ৳১০ কোটি+ <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-error">close</span>
</span>
</div>
</div>
<div className="flex items-center gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px] text-primary">verified</span>
<span>দলিল ভেরিফিকেশন ইঞ্জিন: সিডিএ রেকর্ড সংস্করণ ২০২৪.৩</span>
</div>
</div>
{/* 2x2 Showcase Grid */}
<div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
{/* MODULE 1: Empty Data Table */}
<div className="relative bg-surface-container-lowest rounded-xl p-space-xl shadow-sm flex flex-col justify-between overflow-hidden">
{/* Structural Accent Stripe */}
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-primary"></div>
<div>
{/* Component Identifier Bar */}
<div className="flex items-center justify-between pb-space-sm mb-space-lg">
<div className="flex items-center gap-space-xs">
<span className="font-label-sm text-label-sm bg-surface-container text-primary font-bold px-space-xs py-[2px] rounded">
              মডিউল ০১ / STATE 01
            </span>
<span className="font-label-sm text-label-sm text-on-surface-variant">প্রপার্টি মাস্টার টেবিল (Master Ledger)</span>
</div>
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm bg-error-container text-on-error-container px-space-xs py-[1px] rounded-full font-semibold">
<span className="material-symbols-outlined text-[13px]">cancel</span>
            শূন্য লিস্টিং
          </span>
</div>
{/* Center Illustration & Copy */}
<div className="flex flex-col items-center text-center my-space-md">
{/* Institutional Vector Graphic (Custom Inline Minimal SVG) */}
<div className="w-20 h-20 rounded-xl bg-surface-container flex items-center justify-center text-primary-container mb-space-md shadow-inner">
<svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 48 48">
<path d="M10 8h28a2 2 0 0 1 2 2v28a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z" />
<line x1="8" x2="40" y1="16" y2="16" />
<line strokeDasharray="3 3" x1="16" x2="32" y1="24" y2="24" />
<line strokeDasharray="3 3" x1="16" x2="26" y1="32" y2="32" />
<circle cx="34" cy="32" fill="#f8f9ff" r="5" stroke="#7d5800" strokeWidth="1.5" />
<line stroke="#7d5800" strokeWidth="1.5" x1="38" x2="42" y1="36" y2="40" />
</svg>
</div>
<h2 className="font-headline-md text-headline-md text-primary font-bold">
            কোনো লিস্টিং রেকর্ড পাওয়া যায়নি
          </h2>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold mt-space-xs">
            NO LISTING RECORDS FOUND IN CURRENT DATASET
          </span>
<p className="font-body-md text-body-md text-on-surface-variant mt-space-sm max-w-md">
            আপনার প্রদত্ত ফিল্টার প্যারামিটারের সাথে CS, RS বা BS পর্চা যাচাইকৃত কোনো সরকারি বা বেসরকারি ভূমির রেকর্ড মেলেনি। দয়া করে শর্তাবলি শিথিল করুন অথবা সরাসরি বায়ার চাহিদা নথিভুক্ত করুন।
          </p>
{/* Audit Ledger Badge */}
<div className="inline-flex items-center gap-space-xs bg-surface-container-high px-space-sm py-[4px] rounded mt-space-md font-numerical-data text-[12px] text-on-surface-variant">
<span className="material-symbols-outlined text-[15px] text-secondary">database</span>
<span>পার্সড রেকর্ড কাউন্ট: ০ / মোট ডাটাবেজ ইনডেক্স: ৪,৯১২ প্লট</span>
</div>
</div>
</div>
{/* Action Footer */}
<div className="flex flex-col sm:flex-row items-center justify-center gap-space-sm pt-space-lg">
<button className="w-full sm:w-auto px-space-lg py-space-sm rounded bg-surface-container text-primary font-label-lg text-label-lg font-semibold hover:bg-surface-variant transition-colors flex items-center justify-center gap-space-xs" type="button">
<span className="material-symbols-outlined text-[18px]">restart_alt</span>
          ফিল্টার রিসেট করুন (Reset Filters)
        </button>
<button className="w-full sm:w-auto px-space-lg py-space-sm rounded bg-primary text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-space-xs shadow-sm" type="button">
<span className="material-symbols-outlined text-[18px] text-secondary-container">post_add</span>
          চাহিদা পোস্ট করুন (Post Buyer Requirement)
        </button>
</div>
</div>
{/* MODULE 2: Empty Search Result */}
<div className="relative bg-surface-container-lowest rounded-xl p-space-xl shadow-sm flex flex-col justify-between overflow-hidden">
{/* Structural Accent Stripe */}
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-secondary-container"></div>
<div>
{/* Component Identifier Bar */}
<div className="flex items-center justify-between pb-space-sm mb-space-lg">
<div className="flex items-center gap-space-xs">
<span className="font-label-sm text-label-sm bg-surface-container text-secondary font-bold px-space-xs py-[2px] rounded">
              মডিউল ০২ / STATE 02
            </span>
<span className="font-label-sm text-label-sm text-on-surface-variant">লোকেশন ও কিওয়ার্ড সার্চ (Geographic Query)</span>
</div>
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed px-space-xs py-[1px] rounded-full font-semibold">
<span className="material-symbols-outlined text-[13px]">location_off</span>
            জিরো ফলাফল
          </span>
</div>
{/* Center Content */}
<div className="flex flex-col items-center text-center my-space-md">
<div className="w-20 h-20 rounded-xl bg-surface-container flex items-center justify-center text-secondary mb-space-md shadow-inner">
<svg className="w-12 h-12 text-secondary" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 48 48">
<path d="M24 6C16.268 6 10 12.268 10 20c0 10.5 14 22 14 22s14-11.5 14-22c0-7.732-6.268-14-14-14z" />
<circle cx="24" cy="20" r="5" />
<line stroke="#ba1a1a" strokeWidth="2" x1="8" x2="40" y1="8" y2="40" />
</svg>
</div>
<h2 className="font-headline-md text-headline-md text-primary font-bold">
            অনুসন্ধান ফলাফল শূন্য
          </h2>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold mt-space-xs">
            NO GEOGRAPHIC CODES MATCHED QUERY: "খুলশী ফেজ-৪"
          </span>
<p className="font-body-md text-body-md text-on-surface-variant mt-space-sm max-w-md">
            আপনার নির্দিষ্ট অনুসন্ধান শব্দের সাথে সমন্বয়পূর্ণ কোনো ল্যান্ড ব্যাংক নেই। চট্টগ্রামের নিম্নলিখিত সন্নিহিত বাণিজ্যিক ও আবাসিক জোনগুলোর লিস্টিং যাচাই করে দেখতে পারেন:
          </p>
{/* Interactive Suggestion Chips */}
<div className="w-full mt-space-md flex flex-col items-center">
<span className="font-label-sm text-label-sm text-on-surface-variant mb-space-xs font-semibold">
              প্রস্তাবিত সন্নিহিত বাণিজ্যিক ও আবাসিক এলাকা (Nearby Suggestions):
            </span>
<div className="flex flex-wrap justify-center gap-space-xs max-w-md">
<button className="group px-space-sm py-space-xs bg-surface-container hover:bg-surface-variant text-on-surface rounded-full font-label-md text-label-md transition-all flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[15px] text-secondary">explore</span>
                আগ্রাবাদ বাণিজ্যিক এলাকা (Agrabad C/A)
                <span className="font-numerical-data text-body-sm text-on-surface-variant group-hover:text-primary">(৮৩)</span>
</button>
<button className="group px-space-sm py-space-xs bg-surface-container hover:bg-surface-variant text-on-surface rounded-full font-label-md text-label-md transition-all flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[15px] text-secondary">explore</span>
                নাসিরাবাদ হাউজিং (Nasirabad)
                <span className="font-numerical-data text-body-sm text-on-surface-variant group-hover:text-primary">(৪২)</span>
</button>
<button className="group px-space-sm py-space-xs bg-surface-container hover:bg-surface-variant text-on-surface rounded-full font-label-md text-label-md transition-all flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[15px] text-secondary">explore</span>
                জিইসি মোড় (GEC Circle)
                <span className="font-numerical-data text-body-sm text-on-surface-variant group-hover:text-primary">(২৯)</span>
</button>
<button className="group px-space-sm py-space-xs bg-surface-container hover:bg-surface-variant text-on-surface rounded-full font-label-md text-label-md transition-all flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[15px] text-secondary">explore</span>
                হালিশহর এক্সেস রোড
                <span className="font-numerical-data text-body-sm text-on-surface-variant group-hover:text-primary">(৫৬)</span>
</button>
</div>
</div>
</div>
</div>
{/* Action Footer */}
<div className="flex flex-col sm:flex-row items-center justify-center gap-space-sm pt-space-lg">
<button className="w-full sm:w-auto px-space-lg py-space-sm rounded bg-primary text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-space-xs shadow-sm" type="button">
<span className="material-symbols-outlined text-[18px] text-secondary-container">travel_explore</span>
          সরাসরি প্রপার্টি অনুসন্ধান করুন (Live Search CTG)
        </button>
</div>
</div>
{/* MODULE 3: No Matches Yet (Matching Engine) */}
<div className="relative bg-surface-container-lowest rounded-xl p-space-xl shadow-sm flex flex-col justify-between overflow-hidden">
{/* Structural Accent Stripe */}
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-tertiary-container"></div>
<div>
{/* Component Identifier Bar */}
<div className="flex items-center justify-between pb-space-sm mb-space-lg">
<div className="flex items-center gap-space-xs">
<span className="font-label-sm text-label-sm bg-surface-container text-primary font-bold px-space-xs py-[2px] rounded">
              মডিউল ০৩ / STATE 03
            </span>
<span className="font-label-sm text-label-sm text-on-surface-variant">অ্যালগরিদমিক ম্যাচিং ইঞ্জিন (Automated Match)</span>
</div>
{/* Status Tag */}
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm bg-surface-container-high text-primary px-space-xs py-[1px] rounded-full font-semibold">
<span className="w-2 h-2 rounded-full bg-secondary-container animate-ping"></span>
            পর্যবেক্ষণ সক্রিয়
          </span>
</div>
{/* Center Content */}
<div className="flex flex-col items-center text-center my-space-md">
{/* Circular Synced Radar SVG */}
<div className="w-20 h-20 rounded-xl bg-surface-container flex items-center justify-center text-primary-container mb-space-md shadow-inner">
<svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 48 48">
<circle cx="24" cy="24" r="18" strokeDasharray="2 4" />
<circle cx="24" cy="24" r="10" strokeOpacity="0.5" />
<line stroke="#febb2b" strokeLinecap="round" strokeWidth="2" x1="24" x2="36" y1="24" y2="16" />
<circle cx="24" cy="24" fill="#00152f" r="3" />
</svg>
</div>
<h2 className="font-headline-md text-headline-md text-primary font-bold">
            ম্যাচিং ইঞ্জিন অ্যালার্ট - কোনো সম্ভাব্য ম্যাচ নেই
          </h2>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold mt-space-xs">
            PROPERTYDESK HEURISTIC PIPELINE: 0 CANDIDATE PLOTS
          </span>
<p className="font-body-md text-body-md text-on-surface-variant mt-space-sm max-w-md">
            আপনার নিবন্ধিত রিকোয়ারমেন্টের (<span className="font-numerical-data font-semibold text-primary">REQ-#9021</span>) সাথে শতভাগ বা আংশিক মিল সম্পন্ন কোনো বাণিজ্যিক প্লট বা ল্যান্ড ব্যাংক এই মুহূর্তে পাওয়া যায়নি।
          </p>
{/* System Optimization Tips Box */}
<div className="w-full max-w-md bg-surface-container rounded-lg p-space-md mt-space-md text-left">
<div className="flex items-center gap-space-xs font-label-md text-label-md text-primary font-semibold mb-space-xs">
<span className="material-symbols-outlined text-[16px] text-secondary">tips_and_updates</span>
              ম্যাচিং রেট বৃদ্ধির করণীয় টিপস (Algorithm Tips):
            </div>
<ul className="space-y-1 font-body-sm text-body-sm text-on-surface-variant">
<li className="flex items-start gap-1">
<span className="text-secondary font-bold">•</span>
<span>রোড ওয়াইডথ (রাস্তার প্রশস্ততা) টলারেন্স ২০ ফুটের বদলে ১৫ ফুটে সামঞ্জস্য করুন।</span>
</li>
<li className="flex items-start gap-1">
<span className="text-secondary font-bold">•</span>
<span>বাজেট মার্জিন ±৫% নমনীয় রাখলে নাসিরবাদ বা হালিশহরে ৩টি সম্ভাব্য প্লট দৃশ্যমান হতে পারে।</span>
</li>
<li className="flex items-start gap-1">
<span className="text-secondary font-bold">•</span>
<span>আমাদের অটোমেটেড ক্রলার প্রতি ১৫ মিনিট পর পর জমিদারি ও কর্পোরেট পোর্টফোলিও স্ক্যান করছে।</span>
</li>
</ul>
</div>
</div>
</div>
{/* Action Footer */}
<div className="flex flex-col sm:flex-row items-center justify-center gap-space-sm pt-space-lg">
<button className="w-full sm:w-auto px-space-lg py-space-sm rounded bg-surface-container text-primary font-label-lg text-label-lg font-semibold hover:bg-surface-variant transition-colors flex items-center justify-center gap-space-xs" type="button">
<span className="material-symbols-outlined text-[18px]">rule_folder</span>
          টলারেন্স সমন্বয় (Tolerances)
        </button>
<button className="w-full sm:w-auto px-space-lg py-space-sm rounded bg-primary text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-space-xs shadow-sm" type="button">
<span className="material-symbols-outlined text-[18px] text-secondary-container">tune</span>
          রিকোয়ারমেন্ট এডিট করুন (Edit Requirement)
        </button>
</div>
</div>
{/* MODULE 4: No Notifications */}
<div className="relative bg-surface-container-lowest rounded-xl p-space-xl shadow-sm flex flex-col justify-between overflow-hidden">
{/* Structural Accent Stripe */}
<div className="absolute left-0 top-0 bottom-0 w-[5px] bg-secondary"></div>
<div>
{/* Component Identifier Bar */}
<div className="flex items-center justify-between pb-space-sm mb-space-lg">
<div className="flex items-center gap-space-xs">
<span className="font-label-sm text-label-sm bg-surface-container text-secondary font-bold px-space-xs py-[2px] rounded">
              মডিউল ০৪ / STATE 04
            </span>
<span className="font-label-sm text-label-sm text-on-surface-variant">অ্যাডমিন ও ইউজার নোটিফিকেশন ফিড (Audit Feed)</span>
</div>
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm bg-surface-container-high text-on-surface-variant px-space-xs py-[1px] rounded-full font-semibold">
<span className="material-symbols-outlined text-[13px] text-secondary">mark_chat_read</span>
            সব বার্তা পঠিত
          </span>
</div>
{/* Center Content */}
<div className="flex flex-col items-center text-center my-space-md">
{/* Notification Bell Outline Icon */}
<div className="w-20 h-20 rounded-xl bg-surface-container flex items-center justify-center text-on-surface-variant mb-space-md shadow-inner">
<svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 48 48">
<path d="M36 32H12c-1.5 0-3-1-3-2.5 0-1 1-2 2-3l3-4v-7c0-5.5 4.5-10 10-10s10 4.5 10 10v7l3 4c1 1 2 2 2 3 0 1.5-1.5 2.5-3 2.5z" />
<path d="M20 38a4 4 0 0 0 8 0" />
<circle cx="36" cy="12" fill="#febb2b" r="3" stroke="#7d5800" />
</svg>
</div>
<h2 className="font-headline-md text-headline-md text-primary font-bold">
            কোনো নতুন নোটিফিকেশন নেই
          </h2>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-semibold mt-space-xs">
            SYSTEM INBOX IS COMPLETELY UP TO DATE
          </span>
<p className="font-body-md text-body-md text-on-surface-variant mt-space-sm max-w-md">
            আপনার সমস্ত ইনবক্স আইটেম পর্যালোচনা সম্পন্ন হয়েছে। নতুন প্লট যাচাইকরণ রিপোর্ট, ক্লায়েন্ট এসএমএস পিন ইভেন্ট এবং ফিজিক্যাল সাইট ভিজিট শিডিউল নির্ধারিত হওয়া মাত্রই এখানে নোটিফিকেশন যুক্ত হবে।
          </p>
{/* Micro Event Status Rows */}
<div className="w-full max-w-md bg-surface-container-low rounded-lg p-space-sm mt-space-md flex items-center justify-between text-left">
<div className="flex items-center gap-space-xs">
<span className="material-symbols-outlined text-[18px] text-secondary">mark_email_read</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-primary font-semibold">এসএমএস ও ইমেইল গেটওয়ে</span>
<span className="font-body-sm text-body-sm text-on-surface-variant">টেলিটক ও রবি সরাসরি গেটওয়ে সংযুক্ত</span>
</div>
</div>
<span className="font-numerical-data text-[12px] bg-surface-container text-on-surface-variant px-space-xs py-[2px] rounded">
              PING: 42ms
            </span>
</div>
</div>
</div>
{/* Action Footer */}
<div className="flex flex-col sm:flex-row items-center justify-center gap-space-sm pt-space-lg">
<button className="w-full sm:w-auto px-space-lg py-space-sm rounded bg-surface-container text-primary font-label-lg text-label-lg font-semibold hover:bg-surface-variant transition-colors flex items-center justify-center gap-space-xs" type="button">
<span className="material-symbols-outlined text-[18px]">history</span>
          আর্কাইভ বার্তা দেখুন (View Notification Archive)
        </button>
<button className="w-full sm:w-auto px-space-lg py-space-sm rounded bg-primary text-on-primary font-label-lg text-label-lg font-semibold hover:bg-primary-container transition-colors flex items-center justify-center gap-space-xs shadow-sm" type="button">
<span className="material-symbols-outlined text-[18px] text-secondary-container">tune</span>
          অ্যালার্ট প্রেফারেন্স (Preferences)
        </button>
</div>
</div>
</div>
{/* Institutional Fiduciary Footnote & Help Assistance */}
<div className="mt-space-xl bg-surface-container rounded-xl p-space-lg shadow-sm flex flex-col md:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-12 h-12 rounded-lg bg-surface-container-lowest flex items-center justify-center text-primary flex-shrink-0 shadow-sm">
<span className="material-symbols-outlined text-[26px] text-secondary">headset_mic</span>
</div>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary font-bold">
          প্রয়োজনে চট্টগ্রাম অফিসিয়াল ব্রোকারেজ ডেস্কের সহায়তা নিন
        </span>
<span className="font-body-sm text-body-sm text-on-surface-variant">
          নির্দিষ্ট মৌজা, খতিয়ান বা সিএস দাগ নম্বর ম্যানুয়ালি তল্লাশি করতে আগ্রাবাদ কন্ট্রোল রুমে যোগাযোগ করুন।
        </span>
</div>
</div>
<div className="flex items-center gap-space-sm w-full md:w-auto">
<a className="w-full md:w-auto px-space-md py-space-xs rounded bg-surface-container-lowest text-primary font-label-md text-label-md font-semibold hover:bg-surface-bright flex items-center justify-center gap-1 shadow-sm transition-colors" href="tel:+8801712345678">
<span className="material-symbols-outlined text-[16px] text-secondary">call</span>
        +৮৮০ ১৭১২-৩৪৫৬৭৮
      </a><button className="w-full md:w-auto px-space-md py-space-xs rounded bg-primary text-on-primary font-label-md text-label-md font-semibold hover:bg-primary-container flex items-center justify-center gap-1 transition-colors" type="button">
<span className="material-symbols-outlined text-[16px] text-secondary-container">support</span>
        টিকিট ওপেন করুন (Open Ticket)
      </button>
</div>
</div>
{/* Interactive JavaScript for Suggestion Chips */}

</div></div>
      </div>
    </PublicShell>
  );
}
