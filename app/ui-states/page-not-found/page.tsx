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
        <div className="pt-8 max-w-7xl mx-auto px-margin"><div className="flex flex-col w-full">
{/* Interactive View Switcher Pill */}
<div className="flex items-center justify-between flex-wrap gap-space-md mb-space-lg bg-surface-container-low px-space-md py-space-sm rounded-xl shadow-sm">
<div className="flex items-center gap-space-sm">
<div className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse"></div>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">ত্রুটি নিরীক্ষা ইন্টারফেস (Diagnostic Switcher)</span>
<span className="font-label-sm text-label-sm text-outline-variant">/</span>
<span className="font-label-sm text-label-sm text-primary font-semibold">Live Mode Preview</span>
</div>
<div className="inline-flex p-1 bg-surface-container-highest rounded-lg">
<button className="flex items-center gap-space-xs px-space-md py-1.5 rounded-lg bg-surface-container-lowest text-primary shadow-sm font-label-md text-label-md font-semibold transition-all" id="btn-tab-404">
<span className="material-symbols-outlined text-[16px] text-secondary">explore_off</span>
<span>404: পৃষ্ঠা অনুপস্থিত (Not Found)</span>
</button>
<button className="flex items-center gap-space-xs px-space-md py-1.5 rounded-lg text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-all" id="btn-tab-500">
<span className="material-symbols-outlined text-[16px] text-error">dns</span>
<span>500: সিস্টেম ত্রুটি (Internal Error)</span>
</button>
</div>
</div>
{/* VIEW 1: 404 - Page Not Found Section */}
<section className="transition-opacity duration-300" id="error-view-404">
<div className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-md p-space-lg lg:p-space-xl mb-space-lg">
{/* Decorative Backdrop Geometry */}
<div className="absolute -right-20 -top-24 w-96 h-96 rounded-full bg-gradient-to-br from-surface-container to-transparent opacity-60 pointer-events-none"></div>
<div className="absolute left-1/3 -bottom-24 w-72 h-72 rounded-full bg-secondary-container/10 pointer-events-none"></div>
<div className="relative grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
{/* Visual & Numeric Indicator */}
<div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-space-lg bg-surface-container-low rounded-xl">
<div className="relative mb-space-md">
{/* Custom Cartographic 404 Vector Graphic */}
<svg className="w-64 h-48 max-w-full" fill="none" viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg">
{/* Survey Grid Coordinates */}
<path d="M20 40H260M20 80H260M20 120H260M20 160H260" stroke="#dae3f4" strokeDasharray="4 4" strokeWidth="1.5" />
<path d="M60 20V180M100 20V180M140 20V180M180 20V180M220 20V180" stroke="#dae3f4" strokeDasharray="4 4" strokeWidth="1.5" />
{/* Cartographic Cadastral Polygon (Broken) */}
<polygon fill="#e5eeff" fillOpacity="0.6" points="50,45 130,35 170,110 115,165 40,130" stroke="#0f2a4a" strokeDasharray="6 6" strokeWidth="2" />
<polygon fill="#febb2b" fillOpacity="0.15" points="175,70 240,60 250,140 185,155" stroke="#7d5800" strokeWidth="1.5" />
{/* 404 Stylized Typographic Geometry */}
<text fill="#00152f" fontFamily="Inter" fontSize="78" fontWeight="900" letterSpacing="-0.05em" opacity="0.08" textAnchor="middle" x="140" y="115">404</text>
{/* Broken Cadastral Pin */}
<g transform="translate(140, 95)">
<circle cx="0" cy="0" fill="#00152f" r="18" />
<path d="M-10 -2L-2 -10L10 2L2 10Z" fill="#febb2b" />
<path d="M0 0L0 28" stroke="#ba1a1a" strokeDasharray="3 3" strokeLinecap="round" strokeWidth="3" />
<circle cx="0" cy="30" fill="#ba1a1a" r="4" />
</g>
{/* Broken Crosshairs */}
<circle cx="140" cy="95" r="32" stroke="#ba1a1a" strokeDasharray="4 4" strokeWidth="1.5" />
<line stroke="#ba1a1a" strokeWidth="1" x1="96" x2="184" y1="95" y2="95" />
<line stroke="#ba1a1a" strokeWidth="1" x1="140" x2="140" y1="51" y2="139" />
</svg>
</div>
<div className="inline-flex items-center gap-space-xs px-space-sm py-1 bg-surface-container rounded-full text-secondary font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-[14px]">wrong_location</span>
<span>নথি ও দাগ নম্বর অপ্রাপ্য (No Cadastral Node)</span>
</div>
<span className="mt-space-xs font-numerical-data text-numerical-data text-on-surface-variant font-semibold">404 : ROUTE_NOT_REGISTERED</span>
</div>
{/* Copy & Interactive Search */}
<div className="lg:col-span-7 flex flex-col justify-center">
<div className="inline-flex items-center gap-space-xs w-fit px-space-sm py-0.5 rounded bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold mb-space-sm">
<span className="material-symbols-outlined text-[14px]">warning</span>
<span>নথি পাওয়া যায়নি (Resource Unresolved)</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-space-xs">
            দুঃখিত! কাঙ্ক্ষিত পৃষ্ঠাটি খুঁজে পাওয়া যায়নি
          </h1>
<span className="font-headline-sm text-headline-sm text-on-surface-variant font-medium mb-space-md">
            The Requested Page Is Not Found On Chattogram Land Ledger
          </span>
<p className="font-body-lg text-body-lg text-on-surface-variant mb-space-lg leading-relaxed">
            আপনার অনুরোধকৃত লিংকটি হয়তো স্থানান্তরিত হয়েছে, মেয়াদোত্তীর্ণ হয়েছে অথবা ভুল ইউআরএল প্রদান করা হয়েছে। ল্যান্ড লেজারে এই ঠিকানার কোনো পাতা সংরক্ষিত নেই। আপনি নিচের কুইক সার্চ অথবা বিকল্প লিঙ্কগুলো ব্যবহার করতে পারেন।
          </p>
{/* Quick Search Bar */}
<div className="bg-surface-container-low p-space-sm rounded-xl mb-space-lg shadow-sm">
<label className="block font-label-sm text-label-sm text-on-surface-variant mb-space-xs font-semibold">
              প্লট আইডি, মৌজা, খতিয়ান বা ডকুমেন্টেশন সার্চ করুন
            </label>
<div className="flex items-center gap-space-sm">
<div className="relative flex-1">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
<input className="w-full h-11 pl-10 pr-space-md rounded-lg bg-surface-container-lowest text-on-surface font-body-md text-body-md focus:outline-none focus:ring-2 focus:ring-primary shadow-inner" placeholder="যেমন: Agrabad C/A, RS Dag 4501, Buyer Requirement, Terms..." type="text" />
</div>
<button className="h-11 px-space-lg rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold transition-colors flex items-center gap-space-xs" type="button">
<span>অনুসন্ধান</span>
<span className="material-symbols-outlined text-[16px]">arrow_forward</span>
</button>
</div>
</div>
</div>
</div>
</div>
{/* Suggested Quick Links Grid */}
<div className="mb-space-lg">
<div className="flex items-center justify-between mb-space-md">
<div className="flex items-center gap-space-sm">
<div className="w-1.5 h-5 rounded-full bg-secondary-container"></div>
<h2 className="font-headline-sm text-headline-sm text-primary font-bold">প্রয়োজনীয় বিকল্প সংযোগসমূহ (Recommended Ledger Portals)</h2>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant hidden sm:inline">দ্রুত নেভিগেট করুন</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
{/* Quick Link 1 */}
<Link href="/" className="group bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
<div>
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined">account_balance</span>
</div>
<h3 className="font-headline-sm text-[16px] text-primary font-bold group-hover:text-secondary transition-colors">পাবলিক হোম পেজ</h3>
<span className="font-label-sm text-label-sm text-on-surface-variant">Public Home Exchange</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              চট্টগ্রাম ল্যান্ড এক্সচেঞ্জের মূল ওভারভিউ ও সর্বশেষ বাজার সূচক।
            </p>
</div>
<div className="flex items-center gap-1 font-label-sm text-label-sm text-secondary font-semibold mt-space-md pt-space-xs">
<span>প্রবেশ করুন</span>
<span className="material-symbols-outlined text-[14px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
</div>
</Link>{/* Quick Link 2 */}
<a className="group bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between" href="#">
<div>
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined">domain_verification</span>
</div>
<h3 className="font-headline-sm text-[16px] text-primary font-bold group-hover:text-secondary transition-colors">যাচাইকৃত প্রপার্টি ব্রাউজ</h3>
<span className="font-label-sm text-label-sm text-on-surface-variant">Browse Verified Registry</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              আগ্রাবাদ, নাসিরাবাদ ও পতেঙ্গা জোনের নিশ্চিত দাগভিত্তিক তালিকা।
            </p>
</div>
<div className="flex items-center gap-1 font-label-sm text-label-sm text-secondary font-semibold mt-space-md pt-space-xs">
<span>তালিকাসমূহ দেখুন</span>
<span className="material-symbols-outlined text-[14px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
</div>
</a>{/* Quick Link 3 */}
<Link href="/post-requirement" className="group bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
<div>
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined">post_add</span>
</div>
<h3 className="font-headline-sm text-[16px] text-primary font-bold group-hover:text-secondary transition-colors">চাহিদা পোস্ট করুন</h3>
<span className="font-label-sm text-label-sm text-on-surface-variant">Post Buyer Requirement</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              ডেভেলপার বা প্রাতিষ্ঠানিক বিনিয়োগের জন্য কাস্টম ল্যান্ড অধিগ্রহণ রিকোয়েস্ট।
            </p>
</div>
<div className="flex items-center gap-1 font-label-sm text-label-sm text-secondary font-semibold mt-space-md pt-space-xs">
<span>রিকোয়েস্ট ফর্ম</span>
<span className="material-symbols-outlined text-[14px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
</div>
</Link>{/* Quick Link 4 */}
<Link href="/contact" className="group bg-surface-container-lowest p-space-md rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
<div>
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm group-hover:bg-primary group-hover:text-on-primary transition-colors">
<span className="material-symbols-outlined">support_agent</span>
</div>
<h3 className="font-headline-sm text-[16px] text-primary font-bold group-hover:text-secondary transition-colors">যোগাযোগ ডেস্ক</h3>
<span className="font-label-sm text-label-sm text-on-surface-variant">Support &amp; Dispute Desk</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
              যেকোনো ইউআরএল ত্রুটি বা দলিল অনুসন্ধানে আইনি টিমের সাথে সরাসরি সহায়তা।
            </p>
</div>
<div className="flex items-center gap-1 font-label-sm text-label-sm text-secondary font-semibold mt-space-md pt-space-xs">
<span>হেল্পডেস্কে লিখুন</span>
<span className="material-symbols-outlined text-[14px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
</div>
</Link></div>
</div>
</section>
{/* VIEW 2: 500 - General Server Error Section (Hidden by default, toggled via JS) */}
<section className="hidden transition-opacity duration-300" id="error-view-500">
<div className="relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-md p-space-lg lg:p-space-xl mb-space-lg">
{/* Warning Accent Stripe */}
<div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-error via-secondary-container to-error"></div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center pt-space-xs">
{/* Visual Technical Illustration */}
<div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-space-lg bg-surface-container-low rounded-xl">
<div className="relative mb-space-md">
{/* Server Cluster Fault SVG */}
<svg className="w-64 h-52 max-w-full" fill="none" viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg">
{/* Rack Structure */}
<rect fill="#00152f" height="180" rx="8" width="180" x="50" y="20" />
<rect fill="#0f2a4a" height="38" rx="4" width="160" x="60" y="30" />
<rect fill="#0f2a4a" height="38" rx="4" width="160" x="60" y="78" />
<rect fill="#28313d" height="38" rx="4" width="160" x="60" y="126" />
<rect fill="#0f2a4a" height="16" rx="2" width="160" x="60" y="174" />
{/* Rack LEDs */}
<circle cx="75" cy="49" fill="#febb2b" r="4" />
<circle cx="88" cy="49" fill="#b0c8f0" r="4" />
<circle className="animate-ping" cx="75" cy="97" fill="#ba1a1a" r="4" />
<circle cx="75" cy="97" fill="#ba1a1a" r="4" />
<circle cx="88" cy="97" fill="#ffdad6" r="4" />
{/* Fault Indicator Spark/Break on Node 09 */}
<path d="M120 97H200" stroke="#ba1a1a" strokeDasharray="4 2" strokeWidth="2" />
<path d="M140 38V125" stroke="#febb2b" strokeDasharray="6 3" strokeLinecap="round" strokeWidth="2" />
<polygon fill="#febb2b" opacity="0.9" points="170,80 185,97 175,100 190,115 160,110 168,98" />
{/* 500 Glitch Text */}
<text fill="#ffffff" fontFamily="Inter" fontSize="28" fontWeight="900" letterSpacing="-0.02em" opacity="0.9" textAnchor="middle" x="140" y="160">NODE FAULT</text>
</svg>
</div>
<div className="inline-flex items-center gap-space-xs px-space-sm py-1 bg-error-container text-on-error-container rounded-full font-label-sm text-label-sm font-semibold">
<span className="material-symbols-outlined text-[14px]">cloud_off</span>
<span>নোড বিচ্ছিন্ন: চটগ্রাম কেন্দ্রীয় সিঙ্ক রদবদল</span>
</div>
<span className="mt-space-xs font-numerical-data text-numerical-data text-error font-semibold">HTTP 500 : INTERNAL_DATABASE_DISCONNECT</span>
</div>
{/* Copy & Technical Diagnostics */}
<div className="lg:col-span-7 flex flex-col justify-center">
<div className="inline-flex items-center gap-space-xs w-fit px-space-sm py-0.5 rounded bg-surface-container text-error font-label-sm text-label-sm font-semibold mb-space-sm">
<span className="material-symbols-outlined text-[14px]">sync_problem</span>
<span>ক্রিটিক্যাল ডাটাবেজ স্থবিরতা (Cluster Degradation)</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary font-bold tracking-tight mb-space-xs">
            সার্ভার যোগাযোগে সাময়িক বিভ্রাট
          </h1>
<span className="font-headline-sm text-headline-sm text-on-surface-variant font-medium mb-space-md">
            Internal Ledger Synchronizer Error Encountered
          </span>
<p className="font-body-lg text-body-lg text-on-surface-variant mb-space-lg leading-relaxed">
            আমাদের কেন্দ্রীয় ল্যান্ড ডেটাবেজ সার্ভারের সাথে সংযোগে অপ্রত্যাশিত ত্রুটি ঘটেছে। ইঞ্জিনিয়ার টিম ইতোমধ্যে সমস্যাটির সমাধান করছে এবং জমি সংক্রান্ত সমস্ত লেনদেনের লেজার রোলব্যাক বা সাময়িক লকে সুরক্ষিত রয়েছে।
          </p>
{/* Audit Reference Badge Strip */}
<div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm p-space-md rounded-xl bg-surface-container-low mb-space-lg">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary">confirmation_number</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Error Reference ID</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">ERR-500-CTG-NODE-09</span>
</div>
</div>
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-primary">schedule</span>
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Incident Timestamp</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">2024-04-15 14:22:08 BST</span>
</div>
</div>
</div>
{/* Direct CTAs */}
<div className="flex flex-wrap items-center gap-space-md">
<button className="h-12 px-space-lg rounded-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold transition-all shadow-sm flex items-center gap-space-xs" type="button">
<span className="material-symbols-outlined text-[18px]">refresh</span>
<span>পৃষ্ঠাটি রিফ্রেশ করুন (Reload Page)</span>
</button>
<a className="h-12 px-space-lg rounded-lg bg-surface-container hover:bg-surface-variant text-primary font-label-md text-label-md font-semibold transition-all flex items-center gap-space-xs" href="#">
<span className="material-symbols-outlined text-[18px] text-secondary">monitoring</span>
<span>সিস্টেম স্ট্যাটাস দেখুন (View System Status)</span>
</a><button className="h-12 px-space-md rounded-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-colors flex items-center gap-space-xs" id="copy-ref-btn" type="button">
<span className="material-symbols-outlined text-[16px]">content_copy</span>
<span>রেফারেন্স কপি করুন</span>
</button>
</div>
</div>
</div>
</div>
{/* Cluster Nodes Real-time Pulse Panel */}
<div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-sm mb-space-lg">
<div className="flex items-center justify-between flex-wrap gap-space-sm mb-space-md">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary">hub</span>
<h3 className="font-headline-sm text-[16px] text-primary font-bold">চট্টগ্রাম মেট্রো সার্ভার ক্লাস্টার ট্র্যাকিং (Node Telemetry)</h3>
</div>
<span className="font-label-sm text-label-sm px-space-xs py-0.5 rounded bg-surface-container text-on-surface-variant">Live Heartbeat 12s polling</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
{/* Node 1 */}
<div className="p-space-md rounded-lg bg-surface-container-low flex items-center justify-between">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant">Node CTG-01 (Agrabad Primary)</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">99.98% Latency 14ms</span>
</div>
<span className="px-space-xs py-0.5 rounded-full bg-surface-container text-on-tertiary-container font-label-sm text-label-sm font-semibold">Active</span>
</div>
{/* Node 2 (Faulty) */}
<div className="p-space-md rounded-lg bg-error-container/40 flex items-center justify-between">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-error font-semibold">Node CTG-09 (Ledger Sync)</span>
<span className="font-numerical-data text-numerical-data text-error font-bold">Timeout (DB Socket Closed)</span>
</div>
<span className="px-space-xs py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold">Degraded</span>
</div>
{/* Node 3 */}
<div className="p-space-md rounded-lg bg-surface-container-low flex items-center justify-between">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant">Node CTG-14 (CDA Master Mirror)</span>
<span className="font-numerical-data text-numerical-data text-primary font-bold">Standing by for Failover</span>
</div>
<span className="px-space-xs py-0.5 rounded-full bg-surface-container text-secondary font-label-sm text-label-sm font-semibold">Failover Sync</span>
</div>
</div>
</div>
</section>
{/* Legal & Escalation Footer Bar */}
<div className="p-space-md rounded-xl bg-surface-container-low flex flex-col md:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-sm text-on-surface-variant font-body-sm text-body-sm">
<span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
<span>জরুরি ভূমি তথ্য অনুসন্ধানের জন্য সরাসরি চট্টগ্রাম ল্যান্ড রেকর্ড হেল্পলাইনে ডায়াল করুন: <strong className="font-numerical-data text-primary">+880 1712-345678</strong></span>
</div>
<div className="flex items-center gap-space-md font-label-sm text-label-sm">
<a className="text-on-surface-variant hover:text-primary transition-colors" href="#">সিস্টেম আর্কিটেকচার পলিসি</a><span className="text-outline-variant">•</span>
<a className="text-on-surface-variant hover:text-primary transition-colors" href="#">ডেপুটি রেজিস্ট্রি সহায়তা</a></div>
</div>
</div>
</div>
      </div>
    </PublicShell>
  );
}
