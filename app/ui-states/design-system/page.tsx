import { notFound } from "next/navigation";
import { PublicShell } from "@/components/layout/public-shell";

export default function Page() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }
  return (
    <PublicShell>
      <div className="bg-[#F4F6F9] min-h-screen text-[#1B2430] antialiased p-6 md:p-10">
        

  {/* Document Header */}
  <div className="max-w-7xl mx-auto mb-10 pb-6 border-b border-[#E3E7ED] flex flex-col md:flex-row md:items-center justify-between gap-4">
    <div>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-lg bg-[#0F2A4A] flex items-center justify-center text-[#F2B01E] font-bold text-xl tracking-tight shadow-md">
          D247
        </div>
        <div>
          <h1 className="text-3xl font-bold text-[#0F2A4A] tracking-tight">PropertyDesk Design System</h1>
          <p className="text-sm text-gray-500 font-bn">ডিজাইন সিস্টেম ও কম্পোনেন্ট লাইব্রেরি (চট্টগ্রাম রিয়েল এস্টেট মার্কেটপ্লেস)</p>
        </div>
      </div>
      <p className="text-sm text-gray-600 max-w-2xl">
        Standardized tokens, reusable UI components, and business rules for PropertyDesk SaaS platform. Strict enforcement: Text-only public property listings, Admin-only photo access, and dual-language (বাংলা / English) UI.
      </p>
    </div>
    <div className="flex items-center gap-3">
      <div className="bg-white border border-[#E3E7ED] rounded-lg px-3 py-2 flex items-center gap-2 shadow-sm text-xs font-medium">
        <span className="w-2.5 h-2.5 rounded-full bg-[#1E8E5A]"></span>
        <span>Version 1.0 (SRS Final)</span>
      </div>
      <div className="bg-[#0F2A4A] text-white rounded-lg px-3 py-2 text-xs font-semibold flex items-center gap-2 shadow-sm">
        <span>বাংলা | EN Active</span>
      </div>
    </div>
  </div>

  <div className="max-w-7xl mx-auto space-y-12">

    {/* 1. BRAND COLORS & PALETTE */}
    <section className="bg-white rounded-xl border border-[#E3E7ED] p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E3E7ED]">
        <div>
          <h2 className="text-xl font-bold text-[#0F2A4A]">1. Color Palette &amp; Tokens (রঙের প্যালেট)</h2>
          <p className="text-xs text-gray-500">Core brand, neutral backgrounds, text weights, and status indicators</p>
        </div>
        <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded">tokens.color.*</span>
      </div>

      {/* Main Colors */}
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">Primary &amp; Neutral Colors</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        <div className="rounded-lg border border-[#E3E7ED] overflow-hidden shadow-xs">
          <div className="h-20 bg-[#0F2A4A]"></div>
          <div className="p-3 bg-white">
            <p className="text-xs font-bold text-[#0F2A4A]">Deep Navy (Primary)</p>
            <p className="text-xs font-mono text-gray-500">#0F2A4A</p>
            <p className="text-[11px] text-gray-400 mt-1">Sidebar, Topbar, Dark Headers</p>
          </div>
        </div>
        <div className="rounded-lg border border-[#E3E7ED] overflow-hidden shadow-xs">
          <div className="h-20 bg-[#F2B01E]"></div>
          <div className="p-3 bg-white">
            <p className="text-xs font-bold text-gray-900">Golden Yellow (Accent)</p>
            <p className="text-xs font-mono text-gray-500">#F2B01E</p>
            <p className="text-[11px] text-gray-400 mt-1">CTA buttons, highlights</p>
          </div>
        </div>
        <div className="rounded-lg border border-[#E3E7ED] overflow-hidden shadow-xs">
          <div className="h-20 bg-[#1B2430]"></div>
          <div className="p-3 bg-white">
            <p className="text-xs font-bold text-gray-900">Primary Text</p>
            <p className="text-xs font-mono text-gray-500">#1B2430</p>
            <p className="text-[11px] text-gray-400 mt-1">Headings, High contrast</p>
          </div>
        </div>
        <div className="rounded-lg border border-[#E3E7ED] overflow-hidden shadow-xs">
          <div className="h-20 bg-[#64748B]"></div>
          <div className="p-3 bg-white">
            <p className="text-xs font-bold text-gray-900">Secondary Text</p>
            <p className="text-xs font-mono text-gray-500">#64748B</p>
            <p className="text-[11px] text-gray-400 mt-1">Labels, helper copy</p>
          </div>
        </div>
        <div className="rounded-lg border border-[#E3E7ED] overflow-hidden shadow-xs">
          <div className="h-20 bg-[#F4F6F9] border-b border-[#E3E7ED]"></div>
          <div className="p-3 bg-white">
            <p className="text-xs font-bold text-gray-900">Light Gray (Background)</p>
            <p className="text-xs font-mono text-gray-500">#F4F6F9</p>
            <p className="text-[11px] text-gray-400 mt-1">Page background canvas</p>
          </div>
        </div>
        <div className="rounded-lg border border-[#E3E7ED] overflow-hidden shadow-xs">
          <div className="h-20 bg-[#E3E7ED]"></div>
          <div className="p-3 bg-white">
            <p className="text-xs font-bold text-gray-900">Border Gray</p>
            <p className="text-xs font-mono text-gray-500">#E3E7ED</p>
            <p className="text-[11px] text-gray-400 mt-1">Dividers, input borders</p>
          </div>
        </div>
      </div>

      {/* Semantic Status Colors */}
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">Status Badges &amp; Feedback Palette</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="rounded-lg border border-emerald-100 overflow-hidden bg-emerald-50/40">
          <div className="h-10 bg-[#1E8E5A]"></div>
          <div className="p-2.5">
            <p className="text-xs font-bold text-emerald-900">Success / Approved</p>
            <p className="text-[11px] font-mono text-emerald-700">#1E8E5A / Active</p>
          </div>
        </div>
        <div className="rounded-lg border border-amber-100 overflow-hidden bg-amber-50/40">
          <div className="h-10 bg-[#E39B1B]"></div>
          <div className="p-2.5">
            <p className="text-xs font-bold text-amber-900">Pending / Warning</p>
            <p className="text-[11px] font-mono text-amber-700">#E39B1B / Partial</p>
          </div>
        </div>
        <div className="rounded-lg border border-red-100 overflow-hidden bg-red-50/40">
          <div className="h-10 bg-[#D64545]"></div>
          <div className="p-2.5">
            <p className="text-xs font-bold text-red-900">Danger / Rejected</p>
            <p className="text-[11px] font-mono text-red-700">#D64545 / Suspended</p>
          </div>
        </div>
        <div className="rounded-lg border border-blue-100 overflow-hidden bg-blue-50/40">
          <div className="h-10 bg-[#2F6FDE]"></div>
          <div className="p-2.5">
            <p className="text-xs font-bold text-blue-900">Info / Approved</p>
            <p className="text-[11px] font-mono text-blue-700">#2F6FDE / Blue</p>
          </div>
        </div>
        <div className="rounded-lg border border-purple-100 overflow-hidden bg-purple-50/40">
          <div className="h-10 bg-[#7E3AF2]"></div>
          <div className="p-2.5">
            <p className="text-xs font-bold text-purple-900">Under Negotiation</p>
            <p className="text-[11px] font-mono text-purple-700">#7E3AF2 / Purple</p>
          </div>
        </div>
        <div className="rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
          <div className="h-10 bg-[#0F2A4A]"></div>
          <div className="p-2.5">
            <p className="text-xs font-bold text-[#0F2A4A]">Sold / Closed</p>
            <p className="text-[11px] font-mono text-gray-600">#0F2A4A / Navy</p>
          </div>
        </div>
      </div>
    </section>

    {/* 2. TYPOGRAPHY & BANGLA BILINGUAL PATTERNS */}
    <section className="bg-white rounded-xl border border-[#E3E7ED] p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E3E7ED]">
        <div>
          <h2 className="text-xl font-bold text-[#0F2A4A]">2. Typography &amp; Bilingual Formatting (টাইপোগ্রাফি)</h2>
          <p className="text-xs text-gray-500">Inter (English) + Noto Sans Bengali with Bangladeshi Currency and Local Units</p>
        </div>
        <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded">Inter / Noto Sans Bengali</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Scale */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">Type Scale Hierarchy</h3>
          <div className="border-b border-[#E3E7ED] pb-3">
            <div className="text-3xl font-bold text-[#0F2A4A]">প্রপার্টি তালিকা ও অনুসন্ধান <span className="text-xl font-normal text-gray-500">(Heading 1 — 30px)</span></div>
            <p className="text-xs text-gray-400 mt-1">Font Weight: 700 / Leading: 1.25 / Screen main title</p>
          </div>
          <div className="border-b border-[#E3E7ED] pb-3">
            <div className="text-2xl font-bold text-[#0F2A4A]">আগ্রাবাদ বাণিজ্যিক প্লট <span className="text-lg font-normal text-gray-500">(Heading 2 — 24px)</span></div>
            <p className="text-xs text-gray-400 mt-1">Font Weight: 700 / Section headers and modal titles</p>
          </div>
          <div className="border-b border-[#E3E7ED] pb-3">
            <div className="text-lg font-semibold text-[#1B2430]">৫ কাঠা আবাসিক জমি — জিইসি মোড় <span className="text-sm font-normal text-gray-500">(Heading 3 — 18px)</span></div>
            <p className="text-xs text-gray-400 mt-1">Font Weight: 600 / Card titles &amp; widget headers</p>
          </div>
          <div className="border-b border-[#E3E7ED] pb-3">
            <p className="text-base text-[#1B2430] leading-relaxed">
              স্বতন্ত্র এজেন্ট এবং ডেভেলপারদের জন্য বিশ্বস্ত প্ল্যাটফর্ম। সমস্ত জমির দলিল এবং খতিয়ান অ্যাডমিন যাচাইকৃত।
              <span className="block text-xs text-gray-500 mt-1">(Body Text — 16px / Regular &amp; Medium)</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-[#64748B]">সহায়তা ও যোগাযোগ: ০১৭১২-৩৪৫৬৭৮ (Small / Caption — 12px)</p>
          </div>
        </div>

        {/* Bangladeshi Formats */}
        <div className="bg-[#F4F6F9] rounded-xl p-5 border border-[#E3E7ED] space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-500">Bangladeshi Localized Tokens</h3>
          
          <div className="bg-white p-3.5 rounded-lg border border-[#E3E7ED] flex items-center justify-between">
            <div>
              <span className="text-xs text-gray-500 block">Currency Display (টাকা)</span>
              <span className="text-lg font-bold text-[#0F2A4A]">৳১,২৫,০০,০০০</span>
              <span className="text-xs text-gray-600 block">(1 Crore 25 Lakh BDT)</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-gray-500 block">Small Listing Price</span>
              <span className="text-base font-bold text-[#1E8E5A]">৳৫০,০০,০০০</span>
              <span className="text-xs text-gray-600 block">(50 Lakh BDT)</span>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-lg border border-[#E3E7ED]">
            <span className="text-xs text-gray-500 block mb-1">Local Measurement Units (চট্টগ্রাম ও জাতীয় ইউনিট)</span>
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">কাঠা (katha)</span>
              <span className="px-2.5 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">শতাংশ (decimal)</span>
              <span className="px-2.5 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">বিঘা (bigha)</span>
              <span className="px-2.5 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">বর্গফুট (sq ft)</span>
              <span className="px-2.5 py-1 bg-gray-100 rounded text-xs font-medium text-gray-700">বর্গমিটার (sq m)</span>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-lg border border-[#E3E7ED]">
            <span className="text-xs text-gray-500 block mb-1">System ID &amp; Mobile Number Patterns</span>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 bg-gray-50 rounded font-mono text-gray-700">PROP-1024 (Property)</div>
              <div className="p-2 bg-gray-50 rounded font-mono text-gray-700">BUY-208 (Buyer Req)</div>
              <div className="p-2 bg-gray-50 rounded font-mono text-gray-700">DREQ-31 (Developer)</div>
              <div className="p-2 bg-gray-50 rounded font-mono text-gray-700">01712-345678 (Mobile)</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* 3. STATUS BADGES MATRIX */}
    <section className="bg-white rounded-xl border border-[#E3E7ED] p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E3E7ED]">
        <div>
          <h2 className="text-xl font-bold text-[#0F2A4A]">3. Status Badge Matrix (স্ট্যাটাস ব্যাজ)</h2>
          <p className="text-xs text-gray-500">Comprehensive states across Account, Property, Verification, Matches, and Deals</p>
        </div>
        <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded">badges.system.*</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Account Statuses */}
        <div className="p-4 rounded-lg border border-[#E3E7ED] bg-[#F4F6F9]">
          <h4 className="text-xs font-bold text-[#0F2A4A] uppercase tracking-wider mb-3">Account Status (অ্যাকাউন্ট)</h4>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5"></span>Pending Approval
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span>Approved
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>Rejected
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-200 text-rose-900 border border-rose-300">
              Suspended
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-200 text-gray-700 border border-gray-300">
              Deactivated
            </span>
          </div>
        </div>

        {/* Verification Statuses */}
        <div className="p-4 rounded-lg border border-[#E3E7ED] bg-[#F4F6F9]">
          <h4 className="text-xs font-bold text-[#0F2A4A] uppercase tracking-wider mb-3">Verification (যাচাইকরণ)</h4>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              <svg className="w-3 h-3 mr-1 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              Verified (যাচাইকৃত)
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
              Pending
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
              Not Verified
            </span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 border border-red-200">
              Failed
            </span>
          </div>
        </div>

        {/* Property Lifecycle */}
        <div className="p-4 rounded-lg border border-[#E3E7ED] bg-[#F4F6F9]">
          <h4 className="text-xs font-bold text-[#0F2A4A] uppercase tracking-wider mb-3">Property Status (প্রপার্টি স্ট্যাটাস)</h4>
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">Draft</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">Correction Requested</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Approved</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">Active</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">Under Negotiation</span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#0F2A4A] text-white">Sold / Closed</span>
          </div>
        </div>

        {/* Match Badges */}
        <div className="p-4 rounded-lg border border-[#E3E7ED] bg-[#F4F6F9]">
          <h4 className="text-xs font-bold text-[#0F2A4A] uppercase tracking-wider mb-3">Matching (ম্যাচিং ধরন)</h4>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-600 mr-1.5"></span>Exact Match (সঠিক মিল)
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-md text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300">
              <span className="w-2 h-2 rounded-full bg-amber-600 mr-1.5"></span>Partial Match (আংশিক মিল)
            </span>
          </div>
          <p className="text-[11px] text-gray-500 mt-2 italic">Strict Rule: Display with "Suggested match - not a guarantee"</p>
        </div>

        {/* Site Visits */}
        <div className="p-4 rounded-lg border border-[#E3E7ED] bg-[#F4F6F9]">
          <h4 className="text-xs font-bold text-[#0F2A4A] uppercase tracking-wider mb-3">Site Visit (ভিজিট)</h4>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">Requested</span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">Confirmed</span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">Rescheduled</span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700 border border-gray-300">Completed</span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-50 text-red-700 border border-red-200">Cancelled</span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-rose-100 text-rose-800">No-show</span>
          </div>
        </div>

        {/* Deal Pipeline */}
        <div className="p-4 rounded-lg border border-[#E3E7ED] bg-[#F4F6F9]">
          <h4 className="text-xs font-bold text-[#0F2A4A] uppercase tracking-wider mb-3">Deal Pipeline (ডিল পর্যায়)</h4>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-800">Pending</span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-800">Negotiation</span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">Booking Pending</span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800">Closed Won</span>
            <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">Closed Lost</span>
          </div>
        </div>
      </div>
    </section>

    {/* 4. TEXT-ONLY PROPERTY CARD (CORE BUSINESS RULE) */}
    <section className="bg-white rounded-xl border border-[#E3E7ED] p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E3E7ED]">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-[#0F2A4A]">4. Property Card Specification (ছায়াছবিহীন কার্ড)</h2>
            <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded font-semibold uppercase tracking-wide">Strict: No Images</span>
          </div>
          <p className="text-xs text-gray-500">Public cards are strictly text-only with category stripe, auto-generated label, and BDT asking price.</p>
        </div>
        <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded">component.card.property-text</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Text Property Card Example 1: Residential Plot */}
        <div className="relative bg-white rounded-lg border border-[#E3E7ED] shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
          {/* Left Color Stripe for Category (Residential Plot = Emerald) */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#1E8E5A]"></div>
          
          <div className="p-5 pl-6 flex-1 flex flex-col justify-between">
            <div>
              {/* Top Row: IDs and Badges */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 bg-gray-100 text-[#0F2A4A] rounded border border-gray-200">PROP-1024</span>
                  <span className="text-xs text-gray-500 font-medium">আবাসিক প্লট / Residential Plot</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <svg className="w-3 h-3 mr-0.5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>Verified
                  </span>
                  <button className="text-gray-400 hover:text-red-500 transition-colors p-1" title="Save to wishlist">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  </button>
                </div>
              </div>

              {/* Auto-generated Label (No private title!) */}
              <h3 className="text-lg font-bold text-[#0F2A4A] hover:text-[#1A3E6D] transition-colors leading-snug">
                Residential Plot, 5 Katha, Agrabad
              </h3>
              <p className="text-xs text-gray-600 font-bn mt-0.5">আবাসিক প্লট, ৫ কাঠা, আগ্রাবাদ, চট্টগ্রাম</p>

              {/* Meta specs: Location, Size, Facing */}
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 my-4 py-3 border-y border-[#E3E7ED] text-xs">
                <div>
                  <span className="text-gray-400 block text-[11px]">এলাকা / Area</span>
                  <span className="font-medium text-gray-800">Agrabad C/A, Chattogram</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">জমির পরিমাপ / Size</span>
                  <span className="font-semibold text-gray-900">৫ কাঠা (8.25 শতাংশ)</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">সম্মুখ রাস্তা / Road Width</span>
                  <span className="font-medium text-gray-800">৩০ ফুট প্রশস্থ কার্পেটিং</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">প্লটের মুখ / Facing</span>
                  <span className="font-medium text-gray-800">দক্ষিণমুখী কর্নার প্লট</span>
                </div>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="flex items-center justify-between pt-2">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-[#0F2A4A]">৳১,২৫,০০,০০০</span>
                  <span className="text-xs bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded font-medium border border-emerald-200">Negotiable</span>
                </div>
                <span className="text-[11px] text-gray-500">মোট মূল্য (৳২৫,০০,০০০ / কাঠা)</span>
              </div>
              <button className="px-4 py-2 bg-[#0F2A4A] hover:bg-[#1A3E6D] text-white text-xs font-semibold rounded-md shadow-xs transition-colors">
                View Details
              </button>
            </div>
          </div>
        </div>

        {/* Text Property Card Example 2: Land for Development */}
        <div className="relative bg-white rounded-lg border border-[#E3E7ED] shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
          {/* Left Color Stripe for Category (Land for Development = Gold/Navy) */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#F2B01E]"></div>
          
          <div className="p-5 pl-6 flex-1 flex flex-col justify-between">
            <div>
              {/* Top Row */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 bg-gray-100 text-[#0F2A4A] rounded border border-gray-200">PROP-1088</span>
                  <span className="text-xs text-gray-500 font-medium">ডেভেলপমেন্ট জমি / Land for Dev</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                    Active
                  </span>
                  <button className="text-gray-400 hover:text-red-500 transition-colors p-1" title="Save to wishlist">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                  </button>
                </div>
              </div>

              {/* Auto Label */}
              <h3 className="text-lg font-bold text-[#0F2A4A] hover:text-[#1A3E6D] transition-colors leading-snug">
                Land for Development, 12 Katha, Khulshi
              </h3>
              <p className="text-xs text-gray-600 font-bn mt-0.5">ডেভেলপমেন্ট জমি, ১২ কাঠা, খুলশী আবাসিক, চট্টগ্রাম</p>

              {/* Meta specs */}
              <div className="grid grid-cols-2 gap-y-2 gap-x-4 my-4 py-3 border-y border-[#E3E7ED] text-xs">
                <div>
                  <span className="text-gray-400 block text-[11px]">অবস্থান / Location</span>
                  <span className="font-medium text-gray-800">South Khulshi, Chattogram</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">প্রস্তাবিত অনুপাত / Ratio</span>
                  <span className="font-bold text-amber-700 bg-amber-50 px-1 rounded inline-block">৫০:৫০ অনুপাত (50:50)</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">ফ্রন্ট রোড / Frontage</span>
                  <span className="font-medium text-gray-800">৪০ ফুট / ৬০ ফুট ফ্রন্ট</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[11px]">মালিকের দাবি / Expectation</span>
                  <span className="font-medium text-gray-800">সাইন মানি ও স্কয়ার ফিট</span>
                </div>
              </div>
            </div>

            {/* Price & Actions */}
            <div className="flex items-center justify-between pt-2">
              <div>
                <span className="text-xs font-semibold text-gray-500 block">Development Proposal</span>
                <span className="text-base font-bold text-[#0F2A4A]">যৌথ উন্নয়ন চুক্তি (JV)</span>
              </div>
              <button className="px-4 py-2 bg-[#0F2A4A] hover:bg-[#1A3E6D] text-white text-xs font-semibold rounded-md shadow-xs transition-colors">
                View Proposal
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* 5. UI CONTROLS & FORMS */}
    <section className="bg-white rounded-xl border border-[#E3E7ED] p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E3E7ED]">
        <div>
          <h2 className="text-xl font-bold text-[#0F2A4A]">5. Form Inputs, Buttons &amp; Lock Indicators (কন্ট্রোলস)</h2>
          <p className="text-xs text-gray-500">Interactive controls, Admin-only privacy lock badges, and button states</p>
        </div>
        <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded">components.forms.*</span>
      </div>

      {/* Buttons */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">Buttons &amp; Action Elements</h3>
        <div className="flex flex-wrap items-center gap-3">
          <button className="px-5 py-2.5 bg-[#F2B01E] hover:bg-[#DC9E15] text-[#0F2A4A] font-bold text-sm rounded-md shadow-sm transition-colors flex items-center gap-2">
            <span>Primary CTA (আবেদন করুন)</span>
          </button>
          <button className="px-5 py-2.5 bg-[#0F2A4A] hover:bg-[#1A3E6D] text-white font-semibold text-sm rounded-md shadow-sm transition-colors flex items-center gap-2">
            <span>Dark Primary (লগইন)</span>
          </button>
          <button className="px-5 py-2.5 bg-white hover:bg-gray-50 text-[#1B2430] border border-[#E3E7ED] font-semibold text-sm rounded-md shadow-xs transition-colors">
            <span>Secondary Button</span>
          </button>
          <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-md shadow-xs transition-colors flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            <span>Approve (অনুমোদন)</span>
          </button>
          <button className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-medium text-xs rounded-md shadow-xs transition-colors flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            <span>Reject (বাতিল)</span>
          </button>
          <div className="flex items-center bg-gray-100 p-1 rounded-md border border-gray-200 text-xs">
            <button className="px-2.5 py-1 bg-white font-bold text-[#0F2A4A] rounded shadow-xs">বাংলা</button>
            <button className="px-2.5 py-1 text-gray-500 font-medium hover:text-gray-900">EN</button>
          </div>
        </div>
      </div>

      {/* Form Inputs & Admin Only Indicator */}
      <div>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-3">Input Fields &amp; Strict Privacy Indicators</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Standard Field */}
          <div>
            <label className="block text-xs font-semibold text-[#1B2430] mb-1">
              জমির আকার / Land Size <span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <input type="number" placeholder="e.g. 5" className="w-full px-3 py-2 text-sm bg-white border border-[#E3E7ED] rounded-l-md focus:outline-none focus:border-[#0F2A4A]" />
              <select className="px-3 py-2 text-xs bg-gray-50 border-y border-r border-[#E3E7ED] rounded-r-md text-gray-700 font-medium">
                <option>কাঠা (katha)</option>
                <option>শতাংশ (decimal)</option>
              </select>
            </div>
            <p className="text-[11px] text-gray-400 mt-1">ন্যূনতম ১ কাঠা থেকে শুরু</p>
          </div>

          {/* Private Field (Rule 3) */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-[#1B2430]">
                মালিকের মোবাইল / Owner Mobile
              </label>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                <svg className="w-3 h-3 text-rose-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                Admin only
              </span>
            </div>
            <input type="text" defaultValue="01712-345678" readOnly className="w-full px-3 py-2 text-sm bg-gray-50 border border-gray-300 text-gray-700 rounded-md font-mono focus:outline-none cursor-not-allowed" />
            <p className="text-[11px] text-rose-600 mt-1">গোপনীয় তথ্য: সাধারণ ব্যবহারকারী বা এজেন্টের কাছে দৃশ্যমান নয়</p>
          </div>

          {/* Validation Error State */}
          <div>
            <label className="block text-xs font-semibold text-[#1B2430] mb-1">
              পছন্দের বাজেট / Budget Range <span className="text-red-500">*</span>
            </label>
            <input type="text" defaultValue="৳৮০,০০,০০০ - ৳৫০,০০,০০০" className="w-full px-3 py-2 text-sm bg-red-50 border border-red-300 text-red-900 rounded-md focus:outline-none focus:border-red-500" />
            <p className="text-[11px] text-red-600 font-bn mt-1 flex items-center gap-1">
              <svg className="w-3 h-3 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
              সর্বোচ্চ বাজেট সর্বনিম্ন বাজেটের চেয়ে কম হতে পারে না
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* 6. DATA TABLE SPECIFICATION */}
    <section className="bg-white rounded-xl border border-[#E3E7ED] p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E3E7ED]">
        <div>
          <h2 className="text-xl font-bold text-[#0F2A4A]">6. Data Table Pattern (ডাটা টেবিল)</h2>
          <p className="text-xs text-gray-500">Responsive admin &amp; agent listing table with search, filters, badges, and row actions</p>
        </div>
        <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded">component.table.standard</span>
      </div>

      <div className="overflow-x-auto border border-[#E3E7ED] rounded-lg">
        <table className="w-full text-left text-xs">
          <thead className="bg-gray-50 text-gray-600 font-semibold border-b border-[#E3E7ED] uppercase tracking-wider">
            <tr>
              <th className="py-3 px-4">Property ID</th>
              <th className="py-3 px-4">Category &amp; Location</th>
              <th className="py-3 px-4">Size</th>
              <th className="py-3 px-4">Asking Price</th>
              <th className="py-3 px-4">Company / Agent</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Verification</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3E7ED] text-gray-700">
            <tr className="hover:bg-gray-50/70 transition-colors">
              <td className="py-3 px-4 font-mono font-bold text-[#0F2A4A]">PROP-1024</td>
              <td className="py-3 px-4">
                <span className="font-medium text-gray-900 block">Residential Plot</span>
                <span className="text-[11px] text-gray-500">Agrabad CDA, Chattogram</span>
              </td>
              <td className="py-3 px-4 font-medium">৫ কাঠা</td>
              <td className="py-3 px-4 font-bold text-gray-900">৳১,২৫,০০,০০০</td>
              <td className="py-3 px-4">
                <span className="inline-block bg-blue-50 text-blue-800 px-1.5 py-0.5 rounded font-medium text-[11px]">EPIC</span>
                <span className="text-gray-500 block text-[11px]">Shamim Hossain</span>
              </td>
              <td className="py-3 px-4">
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-100 text-emerald-800">Active</span>
              </td>
              <td className="py-3 px-4">
                <span className="inline-flex items-center text-[11px] text-emerald-700 font-medium">
                  <svg className="w-3 h-3 mr-1 text-emerald-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Verified
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                <div className="inline-flex gap-1.5">
                  <button className="px-2.5 py-1 bg-white border border-[#E3E7ED] hover:bg-gray-50 rounded text-gray-700 font-medium">Review</button>
                  <button className="px-2.5 py-1 bg-white border border-[#E3E7ED] hover:bg-gray-50 rounded text-gray-700 font-medium">Edit</button>
                </div>
              </td>
            </tr>
            <tr className="hover:bg-gray-50/70 transition-colors">
              <td className="py-3 px-4 font-mono font-bold text-[#0F2A4A]">PROP-1025</td>
              <td className="py-3 px-4">
                <span className="font-medium text-gray-900 block">Flat / Apartment</span>
                <span className="text-[11px] text-gray-500">Khulshi H/S, Chattogram</span>
              </td>
              <td className="py-3 px-4 font-medium">১,৮৫০ বর্গফুট</td>
              <td className="py-3 px-4 font-bold text-gray-900">৳১,৬০,০০,০০০</td>
              <td className="py-3 px-4">
                <span className="inline-block bg-purple-50 text-purple-800 px-1.5 py-0.5 rounded font-medium text-[11px]">BTI</span>
                <span className="text-gray-500 block text-[11px]">Kamal Uddin</span>
              </td>
              <td className="py-3 px-4">
                <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-100 text-amber-800">Pending</span>
              </td>
              <td className="py-3 px-4">
                <span className="inline-flex items-center text-[11px] text-amber-700 font-medium">
                  Under Review
                </span>
              </td>
              <td className="py-3 px-4 text-right">
                <div className="inline-flex gap-1.5">
                  <button className="px-2.5 py-1 bg-[#0F2A4A] text-white hover:bg-[#1A3E6D] rounded font-medium">Approve</button>
                  <button className="px-2.5 py-1 bg-white border border-[#E3E7ED] hover:bg-gray-50 rounded text-gray-700 font-medium">View</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    {/* 7. APP SHELL & NAVIGATION ARCHETYPES */}
    <section className="bg-white rounded-xl border border-[#E3E7ED] p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E3E7ED]">
        <div>
          <h2 className="text-xl font-bold text-[#0F2A4A]">7. Role Navigation &amp; App Shell Archetypes (ন্যাভিগেশন ফ্রেম)</h2>
          <p className="text-xs text-gray-500">Dedicated navigation sidebars by user role (Admin, Buyer, Seller, Agent, Developer)</p>
        </div>
        <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded">shells.archetypes.*</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Admin Shell Spec */}
        <div className="bg-[#0F2A4A] text-white p-5 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-[#1A3E6D] pb-3">
              <span className="font-bold text-sm tracking-wide text-[#F2B01E]">ADMIN SHELL (মাস্টার অ্যাডমিন)</span>
              <span className="text-[10px] bg-[#1A3E6D] text-gray-300 px-2 py-0.5 rounded">Deep Navy #0F2A4A</span>
            </div>
            <p className="text-xs text-gray-300 mb-3">Complete control center with approval queues, match engine, and logs.</p>
            <ul className="text-xs space-y-1.5 text-gray-300">
              <li className="flex items-center gap-1.5 font-medium text-white"><span>•</span> Overview (KPI Dashboard)</li>
              <li className="flex items-center gap-1.5"><span>•</span> Approvals (Reg, Prop, Req)</li>
              <li className="flex items-center gap-1.5"><span>•</span> User Management</li>
              <li className="flex items-center gap-1.5"><span>•</span> Property Management (Image view)</li>
              <li className="flex items-center gap-1.5"><span>•</span> Matching Center &amp; Settings</li>
              <li className="flex items-center gap-1.5"><span>•</span> Site Visits &amp; Deals Pipeline</li>
              <li className="flex items-center gap-1.5"><span>•</span> Audit Logs, SMS, Roles &amp; Trash</li>
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-[#1A3E6D] text-[11px] text-[#F2B01E]">
            ✓ Admin is the ONLY role with photo visibility
          </div>
        </div>

        {/* Buyer Shell Spec */}
        <div className="bg-gray-50 border border-[#E3E7ED] p-5 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-[#E3E7ED] pb-3">
              <span className="font-bold text-sm text-[#0F2A4A]">BUYER SHELL (ক্রেতা ড্যাশবোর্ড)</span>
              <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-medium">Client Role</span>
            </div>
            <p className="text-xs text-gray-600 mb-3">Focused on property search, requirements submission, and matches.</p>
            <ul className="text-xs space-y-1.5 text-gray-700">
              <li>• Overview &amp; Quick Stats</li>
              <li>• Search Properties (Text-only)</li>
              <li>• My Requirements (Active/Closed)</li>
              <li>• Matched Properties (Exact / Partial)</li>
              <li>• Wishlist &amp; Recently Viewed</li>
              <li>• Site Visits &amp; Notifications</li>
              <li>• Profile &amp; Change PIN</li>
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E3E7ED] text-[11px] text-gray-500">
            ✓ Strictly no images, no seller direct mobile
          </div>
        </div>

        {/* Agent & Developer Shell Spec */}
        <div className="bg-gray-50 border border-[#E3E7ED] p-5 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 border-b border-[#E3E7ED] pb-3">
              <span className="font-bold text-sm text-[#0F2A4A]">AGENT &amp; DEVELOPER (এজেন্ট / ডেভেলপার)</span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-medium">B2B Partners</span>
            </div>
            <p className="text-xs text-gray-600 mb-3">Independent agents from EPIC, BTI, CPDL &amp; Land Developers.</p>
            <ul className="text-xs space-y-1.5 text-gray-700">
              <li>• Agent: My Listings, Submit, Assigned Visits</li>
              <li>• Developer: Land Requirements, Matched Land</li>
              <li>• JV Ratio Tracker (50:50 Agreements)</li>
              <li>• SMS Alert settings on new matches</li>
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-[#E3E7ED] text-[11px] text-gray-500">
            ✓ Agent Percentage note is admin-only
          </div>
        </div>
      </div>
    </section>

    {/* 8. FEEDBACK, ALERTS & REJECTION MODAL SPEC */}
    <section className="bg-white rounded-xl border border-[#E3E7ED] p-6 md:p-8 shadow-sm">
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#E3E7ED]">
        <div>
          <h2 className="text-xl font-bold text-[#0F2A4A]">8. Feedback, Dialogs &amp; Modals (সতর্কবার্তা ও মডাল)</h2>
          <p className="text-xs text-gray-500">Standardized error, warning, success banners, and the Rejection Reason dialog</p>
        </div>
        <span className="text-xs font-mono bg-gray-100 text-gray-600 px-2.5 py-1 rounded">components.alerts.*</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alerts Stack */}
        <div className="space-y-3">
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg flex items-start gap-3">
            <svg className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
            <div>
              <h4 className="text-xs font-bold text-emerald-900">অ্যাকাউন্ট সফলভাবে অনুমোদিত হয়েছে</h4>
              <p className="text-xs text-emerald-700 mt-0.5">ব্যবহারকারীর মোবাইলে লগইন পিন সহ এসএমএস পাঠানো সম্পন্ন হয়েছে।</p>
            </div>
          </div>

          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
            <svg className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
            <div>
              <h4 className="text-xs font-bold text-amber-900">Suggested match - not a guarantee</h4>
              <p className="text-xs text-amber-700 mt-0.5">ম্যাচিং স্কোর ও প্যারামিটার অ্যালগরিদম ভিত্তিক। সরাসরি চুক্তি করার পূর্বে সাইট ভিজিট বাধ্যতামূলক।</p>
            </div>
          </div>

          <div className="p-3.5 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <svg className="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.586 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
            <div>
              <h4 className="text-xs font-bold text-red-900">অ্যাক্সেস অস্বীকৃত (Access Denied)</h4>
              <p className="text-xs text-red-700 mt-0.5">আপনার বর্তমান অ্যাকাউন্ট রোলের এই মডিউলে প্রবেশের অনুমতি নেই।</p>
            </div>
          </div>
        </div>

        {/* Rejection Reason Modal Component Preview */}
        <div className="border border-[#E3E7ED] rounded-xl p-5 bg-[#F4F6F9]">
          <div className="flex items-center justify-between pb-3 border-b border-[#E3E7ED] mb-3">
            <h4 className="text-sm font-bold text-[#0F2A4A] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              বাতিলের কারণ উল্লেখ করুন (Rejection Modal)
            </h4>
            <span className="text-[10px] text-gray-500 font-mono">Modal Spec #24</span>
          </div>
          
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Standard Reason / কারণ নির্বাচন করুন</label>
              <select className="w-full text-xs p-2 bg-white border border-[#E3E7ED] rounded-md text-gray-800">
                <option>অসম্পূর্ণ বা ভুল খতিয়ান / দলিল তথ্য</option>
                <option>মূল্য অবাস্তব / সীমার বাইরে</option>
                <option>অবৈধ বা অনিবন্ধিত ফোন নম্বর</option>
                <option>অন্যান্য নির্দিষ্ট কারণ</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Detailed Explanation / বিস্তারিত বিবরণ <span className="text-red-500">*</span></label>
              <textarea rows={2} className="w-full text-xs p-2 bg-white border border-[#E3E7ED] rounded-md text-gray-800" placeholder="ব্যবহারকারীর নিকট প্রেরণের জন্য বিস্তারিত লিখুন..."></textarea>
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button className="px-3 py-1.5 text-xs font-medium bg-white border border-[#E3E7ED] rounded text-gray-700">বাতিল</button>
              <button className="px-3 py-1.5 text-xs font-semibold bg-red-600 text-white rounded">প্রত্যাখ্যান নিশ্চিত করুন</button>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>

  




      </div>
    </PublicShell>
  );
}
