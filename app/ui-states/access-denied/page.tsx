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
        <div className="pt-8 max-w-7xl mx-auto px-margin"><div className="flex flex-col w-full pb-16">
{/* Top Secure Context / Fiduciary Ribbon */}
<div className="w-full bg-surface-container-high rounded-xl p-space-md mb-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-md shadow-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary shadow-sm">
<span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings":"'FILL' 1"}}>shield_with_house</span>
</div>
<div>
<div className="flex items-center gap-2">
<span className="font-headline-sm text-headline-sm text-primary tracking-tight">দলিল ও খতিয়ান নিরাপত্তা নিয়ন্ত্রণ (Title Security Perimeter)</span>
<span className="bg-error-container text-on-error-container font-label-sm text-label-sm px-2 py-0.5 rounded-full font-bold">RBAC REJECT</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant">Chattogram Registry Exchange • Fiduciary Access Control Protocol 10.4-A</p>
</div>
</div>
<div className="flex items-center gap-space-md self-start md:self-auto">
<div className="flex items-center gap-2 bg-surface-container-lowest px-3 py-1.5 rounded-lg shadow-sm">
<span className="w-2.5 h-2.5 rounded-full bg-error animate-pulse"></span>
<span className="font-label-md text-label-md text-on-surface">ঘটনা ট্র্যাকিং কোড (Incident ID): <span className="font-numerical-data text-numerical-data text-primary">SEC-CTG-88942-X</span></span>
</div>
</div>
</div>
{/* Main Grid Layout: Bento-inspired Asymmetric Security Panel */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
{/* Center Guard Hero Card (8 Cols) */}
<div className="lg:col-span-8 flex flex-col gap-space-lg">
<div className="bg-surface-container-lowest rounded-xl p-space-xl shadow-md relative overflow-hidden">
{/* Structural Decorative Corner Accent */}
<div className="absolute top-0 right-0 w-32 h-32 bg-error-container/40 rounded-bl-full pointer-events-none -mr-8 -mt-8"></div>
<div className="absolute top-0 left-0 w-2 h-full bg-error"></div>
<div className="flex flex-col md:flex-row gap-space-lg items-start relative z-10">
{/* Large Red/Navy Security Shield Graphic */}
<div className="relative shrink-0 mx-auto md:mx-0">
<div className="w-24 h-28 bg-primary-container rounded-2xl flex flex-col items-center justify-center text-on-primary shadow-xl relative overflow-hidden">
<div className="absolute inset-0 bg-gradient-to-b from-error/25 to-transparent pointer-events-none"></div>
<span className="material-symbols-outlined text-[48px] text-error mb-1" style={{"fontVariationSettings":"'FILL' 1"}}>gpp_maybe</span>
<span className="font-label-sm text-label-sm tracking-wider uppercase text-secondary-container">BLOCKED</span>
</div>
{/* Secondary micro-badge */}
<div className="absolute -bottom-2 -right-2 bg-surface-container-lowest p-1 rounded-full shadow-md">
<div className="w-7 h-7 rounded-full bg-error text-on-error flex items-center justify-center">
<span className="material-symbols-outlined text-[16px]">lock</span>
</div>
</div>
</div>
{/* Main Messages */}
<div className="flex-1 flex flex-col gap-space-sm text-center md:text-left">
<div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
<span className="bg-error text-on-error font-label-md text-label-md px-2.5 py-0.5 rounded-full font-bold tracking-wider">
                HTTP 403 — FORBIDDEN ACCESS
              </span>
<span className="bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm px-2 py-0.5 rounded-full">
                অডিট লগে সংরক্ষিত (Audit Logged)
              </span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary leading-tight font-bold">
              আপনার এই অংশে প্রবেশের প্রাতিষ্ঠানিক অনুমতি নেই
            </h1>
<p className="font-body-lg text-body-lg text-on-surface-variant">
              You do not have the required administrative permissions to view this resource. Access attempt has been recorded under the Chittagong Division Land Registry Audit Framework.
            </p>
</div>
</div>
{/* Attempted Protected Resource Diagnostic Bar */}
<div className="mt-space-lg bg-surface-container rounded-lg p-space-md">
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-xs font-label-sm text-label-sm text-on-surface-variant mb-1">
<span className="flex items-center gap-1 font-semibold uppercase tracking-wider text-primary">
<span className="material-symbols-outlined text-[16px] text-error">lock_clock</span>
              অনুরোধকৃত সুরক্ষিত পাথ (Requested Protected Route)
            </span>
<span className="text-error font-numerical-data text-numerical-data">অ্যাক্সেস প্রত্যাখ্যান করা হয়েছে (Denied)</span>
</div>
<div className="bg-surface-container-lowest rounded px-space-md py-space-sm flex items-center justify-between overflow-x-auto shadow-sm">
<code className="font-numerical-data text-numerical-data text-error font-semibold select-all">
              /admin/properties/review/PROP-1024/images
            </code>
<span className="material-symbols-outlined text-outline-variant text-[18px]">key_off</span>
</div>
</div>
{/* Institutional Explanation Panel */}
<div className="mt-space-md p-space-md rounded-lg bg-surface-container-low flex items-start gap-space-sm">
<span className="material-symbols-outlined text-secondary text-[24px] shrink-0 mt-0.5" style={{"fontVariationSettings":"'FILL' 1"}}>info</span>
<div className="flex flex-col gap-1">
<span className="font-label-lg text-label-lg text-primary">কেন এই সীমাবদ্ধতা? (Institutional Directive)</span>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              ছবির গ্যালারি এবং সংবেদনশীল ল্যান্ড দলিল শুধুমাত্র প্ল্যাটফর্ম সুপার অ্যাডমিনদের জন্য সংরক্ষিত। পাবলিক ইউজার বা ক্রেতাদের জন্য শুধুমাত্র যাচাইকৃত মেটাডেটা উন্মুক্ত। বাণিজ্যিক স্বচ্ছতা ও জালিয়াতি রোধে দলিল ও মাঠপর্যায়ের উচ্চ রেজুল্যুশন নথিসমূহ সংরক্ষিত ভল্টে রাখা হয়েছে।
            </p>
</div>
</div>
{/* Action CTAs */}
<div className="mt-space-xl pt-space-lg flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md">
<a className="flex-1 bg-primary text-on-primary hover:bg-primary-container px-space-lg py-3 rounded-lg font-label-lg text-label-lg flex items-center justify-center gap-space-xs shadow-md transition-all" href="#">
<span className="material-symbols-outlined text-[20px]">dashboard</span>
<span>আমার ড্যাশবোর্ডে ফিরে যান (Return to My Dashboard)</span>
</a><Link href="/login" className="bg-surface-container-high hover:bg-surface-variant text-on-surface px-space-lg py-3 rounded-lg font-label-lg text-label-lg flex items-center justify-center gap-space-xs transition-all">
<span className="material-symbols-outlined text-[20px]">switch_account</span>
<span>লগইন পেজে যান (Switch Account / Login)</span>
</Link></div>
{/* Tertiary Action Line */}
<div className="mt-space-md flex flex-wrap items-center justify-between gap-space-sm pt-space-sm font-body-sm text-body-sm text-on-surface-variant">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[16px] text-secondary">contact_support</span>
            ভুল অ্যাক্সেস বলে মনে হচ্ছে?
          </span>
<Link href="/contact" className="font-label-md text-label-md text-primary hover:underline flex items-center gap-1 font-semibold">
<span>প্রশাসনিক সহায়তায় যোগাযোগ করুন (Contact Compliance Desk:</span>
<span className="font-numerical-data text-numerical-data text-secondary">+880 1712-345678</span>)
          </Link></div>
</div>
{/* Quick Escalation / Request Access Ticket Card */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
<div className="flex items-start gap-space-md">
<div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary shrink-0">
<span className="material-symbols-outlined text-[22px]">assignment_turned_in</span>
</div>
<div>
<h2 className="font-headline-sm text-headline-sm text-primary">বিশেষ ছাড়পত্র ও দলিল পর্যবেক্ষণ অনুরোধ</h2>
<p className="font-body-sm text-body-sm text-on-surface-variant">আইনি যাচাইকরণ (Title Deed Verification) বা ব্যাংক লোন মূল্যায়নের প্রয়োজনে অনুমোদিত এক্সেসের আবেদন করুন।</p>
</div>
</div>
<button className="w-full md:w-auto shrink-0 px-space-md py-2.5 bg-secondary-container text-on-secondary-container hover:opacity-90 rounded font-label-md text-label-md font-bold transition-opacity flex items-center justify-center gap-1" type="button">
<span className="material-symbols-outlined text-[18px]">send</span>
          এক্সেস রিকোয়েস্ট পাঠান
        </button>
</div>
</div>
{/* Contextual User & Role Side Rail (4 Cols) */}
<div className="lg:col-span-4 flex flex-col gap-space-lg">
{/* User Identity Card */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
<div className="flex items-center justify-between pb-space-sm bg-surface-container-low -mx-space-lg -mt-space-lg p-space-md rounded-t-xl">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-[18px]">verified_user</span>
<span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">সেশন প্রোফাইল (Session Record)</span>
</div>
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-secondary-container/30 text-on-secondary-container font-semibold">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            অ্যাক্টিভ
          </span>
</div>
{/* Identity Details */}
<div className="flex items-center gap-space-md pt-2">
<div className="w-14 h-14 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-md text-headline-md font-bold shrink-0 shadow-sm">
            রই
          </div>
<div className="flex flex-col min-w-0">
<span className="font-headline-sm text-headline-sm text-primary font-bold truncate">রফিকুল ইসলাম</span>
<span className="font-body-sm text-body-sm text-on-surface-variant truncate">Rafiqul Islam</span>
<span className="font-numerical-data text-numerical-data text-outline text-xs mt-0.5">UID: USR-CTG-88219</span>
</div>
</div>
<div className="bg-surface-container rounded-lg p-space-md flex flex-col gap-space-xs mt-2">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">বর্তমান ভূমিকা (Current Role)</span>
<div className="flex items-center justify-between">
<div className="flex items-center gap-1.5">
<span className="w-2.5 h-2.5 rounded bg-secondary-container"></span>
<span className="font-label-lg text-label-lg text-primary font-bold">ক্রেতা (Institutional Buyer)</span>
</div>
<span className="font-label-sm text-label-sm bg-surface-container-lowest px-2 py-0.5 rounded text-on-surface font-semibold shadow-sm">Tier-2</span>
</div>
<span className="font-body-sm text-body-sm text-on-surface-variant text-xs mt-1">
            মঞ্জুরিকৃত সুযোগ: মেটাডাটা সার্চ, কাঠা-রেট ক্যালকুলেটর, প্রস্তাব প্রেরণ
          </span>
</div>
{/* Permission Matrix Breakdown */}
<div className="flex flex-col gap-2 mt-1">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">রোল অ্যাক্সেস অনুমতি ম্যাট্রিক্স</span>
<div className="space-y-1.5 text-body-sm font-body-sm">
<div className="flex items-center justify-between p-2 rounded bg-surface-container-low">
<span className="text-on-surface">সারসংক্ষেপ ও মূল্য তালিকা</span>
<span className="inline-flex items-center text-secondary font-semibold gap-1 text-xs">
<span className="material-symbols-outlined text-[16px]">check_circle</span> উন্মুক্ত (Allowed)
              </span>
</div>
<div className="flex items-center justify-between p-2 rounded bg-surface-container-low">
<span className="text-on-surface">আঞ্চলিক সারভে প্লট (CS/RS) মেটাডেটা</span>
<span className="inline-flex items-center text-secondary font-semibold gap-1 text-xs">
<span className="material-symbols-outlined text-[16px]">check_circle</span> উন্মুক্ত (Allowed)
              </span>
</div>
<div className="flex items-center justify-between p-2 rounded bg-error-container/40">
<span className="text-on-error-container font-medium">কাঁচা দলিল ও কোর্ট মিউটেশন কপি</span>
<span className="inline-flex items-center text-error font-bold gap-1 text-xs">
<span className="material-symbols-outlined text-[16px]">cancel</span> নিষিদ্ধ (Admin Only)
              </span>
</div>
<div className="flex items-center justify-between p-2 rounded bg-error-container/40">
<span className="text-on-error-container font-medium">অসম্পাদিত সাইট ইমেজ ও ড্রোন ভিউ</span>
<span className="inline-flex items-center text-error font-bold gap-1 text-xs">
<span className="material-symbols-outlined text-[16px]">cancel</span> নিষিদ্ধ (Admin Only)
              </span>
</div>
</div>
</div>
<div className="pt-2">
<div className="p-space-sm rounded bg-surface-container text-xs text-on-surface-variant flex items-center gap-2">
<span className="material-symbols-outlined text-outline text-[18px]">dns</span>
<span>IP: 103.230.104.12 • Agrabad Gateway</span>
</div>
</div>
</div>
{/* Live Registry Integrity Visualizer (Inline SVG Metric) */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-sm">
<div className="flex items-center justify-between">
<span className="font-label-md text-label-md text-primary font-bold">নিরাপত্তা এনফোর্সমেন্ট স্ট্যাটাস</span>
<span className="text-xs bg-surface-container px-2 py-0.5 rounded font-numerical-data text-primary font-bold">LIVE 99.98%</span>
</div>
{/* Small SVG Shield Activity Chart */}
<div className="w-full bg-surface-container-low rounded-lg p-space-sm flex items-center justify-between">
<div className="flex flex-col">
<span className="font-headline-sm text-headline-sm text-primary font-bold">০৪ টি</span>
<span className="font-body-sm text-body-sm text-on-surface-variant text-xs">আজকের অনিবন্ধিত এক্সেস ড্রপ</span>
</div>
{/* 1.8KB Micro inline sparkline */}
<svg className="w-28 h-10 text-error overflow-visible" fill="none" viewBox="0 0 100 30" xmlns="http://www.w3.org/2000/svg">
<path d="M0 25 L20 22 L35 26 L50 14 L65 20 L80 8 L100 12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
<circle cx="80" cy="8" fill="currentColor" r="3" />
</svg>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant text-xs">
          PropertyDesk প্ল্যাটফর্মের স্বয়ংক্রিয় নিরাপত্তা রোবট প্রতিটি অনুমতিবিহীন রিকোয়েস্ট রেকর্ড ও এনক্রিপ্ট করে CDA কমপ্লায়েন্স সেলে প্রেরণ করে।
        </p>
</div>
</div>
</div>
{/* Institutional Compliance Footer & RBAC Notice */}
<div className="mt-space-xl bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md">
<div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary shrink-0">
<span className="material-symbols-outlined text-[20px]">admin_panel_settings</span>
</div>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary font-bold">
          ভূমিকা-ভিত্তিক প্রবেশাধিকার নিয়ন্ত্রণ (Role-Based Access Control - RBAC Notice)
        </span>
<p className="font-body-sm text-body-sm text-on-surface-variant">
          Under Section 43 of the Real Estate Management &amp; ICT Fiduciary Act 2020 (Chattogram Jurisdiction), non-super-admin entities attempting unapproved bypass to unverified land media or original deed archives will trigger automatic session freeze.
        </p>
</div>
</div>
<div className="shrink-0 flex items-center gap-2 self-end md:self-center">
<span className="font-label-sm text-label-sm bg-surface-container px-3 py-1.5 rounded font-mono text-on-surface">
        SEC_LVL: 04-FIDUCIARY
      </span>
<button className="px-space-md py-1.5 bg-primary-container text-on-primary hover:bg-primary font-label-sm text-label-sm rounded transition-colors flex items-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">arrow_back</span>
        পূর্ববর্তী পৃষ্ঠা
      </button>
</div>
</div>
</div>
</div>
      </div>
    </PublicShell>
  );
}
