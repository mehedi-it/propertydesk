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
{/* Control & Live Buffer Status Banner */}
<section className="w-full mb-space-lg">
<div className="bg-surface-container-high rounded-xl p-space-md sm:p-space-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md shadow-sm">
<div className="flex items-start sm:items-center gap-space-md">
<div className="relative flex-shrink-0 w-10 h-10 rounded-lg bg-primary-container text-secondary-container flex items-center justify-center">
<span className="material-symbols-outlined text-[24px] animate-spin">sync</span>
<span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-secondary-container animate-ping"></span>
</div>
<div>
<div className="flex items-center gap-space-xs flex-wrap">
<span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">সিস্টেম ডেটা বাফার স্টেট</span>
<span className="font-label-sm text-label-sm uppercase px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-semibold tracking-wider">Live Buffer Sync</span>
<span className="font-label-sm text-label-sm px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-mono">NODE #CTG-AGR-440</span>
</div>
<p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            তথ্য লোড হচ্ছে... কেন্দ্রীয় ল্যান্ড লেজার সিঙ্ক চলমান (Buffering live registry records from Chattogram Land Record Repository)
          </p>
</div>
</div>
{/* Live telemetry & Controls */}
<div className="flex items-center gap-space-sm w-full md:w-auto justify-end">
<div className="flex items-center gap-2 px-space-md py-1.5 rounded-lg bg-surface-container-lowest shadow-sm">
<div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
<span className="font-numerical-data text-numerical-data text-on-surface text-xs" id="bufferProgress">68% সিঙ্ক সম্পন্ন</span>
</div>
<button className="px-space-md py-1.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md flex items-center gap-1.5 transition-colors hover:bg-primary-container" id="toggleAnimationBtn" type="button">
<span className="material-symbols-outlined text-[16px]">pause_circle</span>
<span id="btnLabel">অ্যানিমেশন পজ করুন</span>
</button>
</div>
</div>
</section>
{/* 3. Dashboard Stat Cards Skeleton (ড্যাশবোর্ড কেপিআই মেট্রিক্স স্কেলিটন) */}
<section className="w-full mb-space-xl">
<div className="flex items-center justify-between mb-space-sm">
<div className="flex items-center gap-2">
<span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">মডিউল ১ // কেপিআই মেট্রিক্স লোডার</span>
<span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
<span className="font-body-sm text-body-sm text-on-surface-variant">4-Up Executive Metrics Skeleton Block</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant font-mono">LATENCY: ~140ms</span>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md" id="kpiContainer">
{/* KPI 1: Total Properties */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden">
<div className="flex items-start justify-between">
<div className="space-y-2 w-3/4">
<div className="h-3.5 w-24 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-7 w-28 bg-surface-variant rounded-md skeleton-pulse"></div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-outline-variant skeleton-pulse">
<span className="material-symbols-outlined text-[20px] opacity-40">apartment</span>
</div>
</div>
<div className="mt-4 pt-3 flex items-center justify-between">
<div className="h-3 w-32 bg-surface-container-high rounded skeleton-pulse"></div>
<div className="h-4 w-12 bg-surface-container-highest rounded-full skeleton-pulse"></div>
</div>
</div>
{/* KPI 2: Verified Land Banks */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden">
<div className="flex items-start justify-between">
<div className="space-y-2 w-3/4">
<div className="h-3.5 w-28 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-7 w-20 bg-surface-variant rounded-md skeleton-pulse"></div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-outline-variant skeleton-pulse">
<span className="material-symbols-outlined text-[20px] opacity-40">verified</span>
</div>
</div>
<div className="mt-4 pt-3 flex items-center justify-between">
<div className="h-3 w-28 bg-surface-container-high rounded skeleton-pulse"></div>
<div className="h-4 w-14 bg-surface-container-highest rounded-full skeleton-pulse"></div>
</div>
</div>
{/* KPI 3: Active Requirements */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden">
<div className="flex items-start justify-between">
<div className="space-y-2 w-3/4">
<div className="h-3.5 w-32 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-7 w-24 bg-surface-variant rounded-md skeleton-pulse"></div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-outline-variant skeleton-pulse">
<span className="material-symbols-outlined text-[20px] opacity-40">manage_search</span>
</div>
</div>
<div className="mt-4 pt-3 flex items-center justify-between">
<div className="h-3 w-36 bg-surface-container-high rounded skeleton-pulse"></div>
<div className="h-4 w-10 bg-surface-container-highest rounded-full skeleton-pulse"></div>
</div>
</div>
{/* KPI 4: Pending Site Visits */}
<div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm relative overflow-hidden">
<div className="flex items-start justify-between">
<div className="space-y-2 w-3/4">
<div className="h-3.5 w-24 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-7 w-16 bg-surface-variant rounded-md skeleton-pulse"></div>
</div>
<div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-outline-variant skeleton-pulse">
<span className="material-symbols-outlined text-[20px] opacity-40">calendar_today</span>
</div>
</div>
<div className="mt-4 pt-3 flex items-center justify-between">
<div className="h-3 w-24 bg-surface-container-high rounded skeleton-pulse"></div>
<div className="h-4 w-16 bg-surface-container-highest rounded-full skeleton-pulse"></div>
</div>
</div>
</div>
</section>
{/* 1. Data Table Skeleton (লিস্টিং ডেটা টেবিল লোডিং স্কেলিটন) */}
<section className="w-full mb-space-xl">
<div className="flex items-center justify-between mb-space-sm">
<div className="flex items-center gap-2">
<span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">মডিউল ২ // প্রপার্টি রেজিস্ট্রি টেবিল বাফার</span>
<span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
<span className="font-body-sm text-body-sm text-on-surface-variant">Listing Data Table Skeleton (6 Shimmer Rows)</span>
</div>
<span className="font-label-sm text-label-sm text-on-surface-variant font-mono">QUERY: CDAGR-FILTER-INDEX</span>
</div>
<div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
{/* Filter & Search Toolbar Skeleton */}
<div className="p-space-md bg-surface-container-low flex flex-col md:flex-row items-stretch md:items-center justify-between gap-space-md">
{/* Search bar pulse */}
<div className="flex items-center gap-space-sm flex-1 max-w-lg">
<div className="h-10 w-full bg-surface-container-lowest rounded-lg p-2.5 flex items-center gap-2 shadow-xs">
<div className="w-4 h-4 rounded bg-surface-container-highest skeleton-pulse flex-shrink-0"></div>
<div className="h-3 w-3/5 bg-surface-variant rounded skeleton-pulse"></div>
</div>
</div>
{/* Filter segmented buttons pulse */}
<div className="flex items-center gap-space-xs flex-wrap">
<div className="h-9 w-28 bg-surface-container-lowest rounded-lg skeleton-pulse shadow-xs"></div>
<div className="h-9 w-24 bg-surface-container-lowest rounded-lg skeleton-pulse shadow-xs"></div>
<div className="h-9 w-20 bg-surface-container-lowest rounded-lg skeleton-pulse shadow-xs"></div>
<div className="h-9 w-9 bg-surface-container-lowest rounded-lg skeleton-pulse shadow-xs flex-shrink-0"></div>
</div>
</div>
{/* Responsive Table Container */}
<div className="overflow-x-auto">
<table className="w-full border-collapse text-left">
{/* Institutional Dark Navy Header Variant */}
<thead>
<tr className="bg-primary text-on-primary">
<th className="py-3 px-4 font-label-sm text-label-sm tracking-wider uppercase font-semibold">প্রপার্টি আইডি (Property ID)</th>
<th className="py-3 px-4 font-label-sm text-label-sm tracking-wider uppercase font-semibold">ক্যাটাগরি (Category)</th>
<th className="py-3 px-4 font-label-sm text-label-sm tracking-wider uppercase font-semibold">লোকেশন (Location)</th>
<th className="py-3 px-4 font-label-sm text-label-sm tracking-wider uppercase font-semibold">পরিমাপ (Katha / Size)</th>
<th className="py-3 px-4 font-label-sm text-label-sm tracking-wider uppercase font-semibold">দাবি মূল্য (Asking Price BDT)</th>
<th className="py-3 px-4 font-label-sm text-label-sm tracking-wider uppercase font-semibold">স্ট্যাটাস (Status)</th>
<th className="py-3 px-4 font-label-sm text-label-sm tracking-wider uppercase font-semibold">যাচাইকরণ (Verification)</th>
<th className="py-3 px-4 font-label-sm text-label-sm tracking-wider uppercase font-semibold text-right">কার্যক্রম (Action)</th>
</tr>
</thead>
<tbody className="bg-surface-container-lowest divide-y-0" id="tableSkeletonBody">
{/* Row 1 (Industrial/Port) */}
<tr className="hover:bg-surface-container-low/60 transition-colors">
<td className="py-3.5 px-4"><div className="h-4 w-24 bg-surface-variant rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-4 w-28 bg-surface-container-highest rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4">
<div className="space-y-1.5">
<div className="h-4 w-36 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-3 w-20 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-20 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-16 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-28 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-20 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4"><div className="h-5 w-20 bg-surface-container-highest rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-5 w-24 bg-surface-container-high rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4 text-right">
<div className="inline-flex gap-1.5 justify-end">
<div className="w-8 h-8 rounded bg-surface-container-high skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
</div>
</td>
</tr>
{/* Row 2 (Commercial Agrabad) */}
<tr className="bg-surface-container-low/30 hover:bg-surface-container-low/60 transition-colors">
<td className="py-3.5 px-4"><div className="h-4 w-20 bg-surface-variant rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-4 w-32 bg-surface-container-highest rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4">
<div className="space-y-1.5">
<div className="h-4 w-40 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-3 w-24 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-24 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-14 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-32 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-24 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4"><div className="h-5 w-24 bg-surface-container-highest rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-5 w-20 bg-surface-container-high rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4 text-right">
<div className="inline-flex gap-1.5 justify-end">
<div className="w-8 h-8 rounded bg-surface-container-high skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
</div>
</td>
</tr>
{/* Row 3 (Panchlaish Residential) */}
<tr className="hover:bg-surface-container-low/60 transition-colors">
<td className="py-3.5 px-4"><div className="h-4 w-28 bg-surface-variant rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-4 w-24 bg-surface-container-highest rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4">
<div className="space-y-1.5">
<div className="h-4 w-32 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-3 w-16 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-16 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-20 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-24 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-16 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4"><div className="h-5 w-16 bg-surface-container-highest rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-5 w-28 bg-surface-container-high rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4 text-right">
<div className="inline-flex gap-1.5 justify-end">
<div className="w-8 h-8 rounded bg-surface-container-high skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
</div>
</td>
</tr>
{/* Row 4 (Khulshi Developer Plot) */}
<tr className="bg-surface-container-low/30 hover:bg-surface-container-low/60 transition-colors">
<td className="py-3.5 px-4"><div className="h-4 w-24 bg-surface-variant rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-4 w-36 bg-surface-container-highest rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4">
<div className="space-y-1.5">
<div className="h-4 w-44 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-3 w-28 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-28 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-20 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-36 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-24 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4"><div className="h-5 w-28 bg-surface-container-highest rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-5 w-24 bg-surface-container-high rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4 text-right">
<div className="inline-flex gap-1.5 justify-end">
<div className="w-8 h-8 rounded bg-surface-container-high skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
</div>
</td>
</tr>
{/* Row 5 (Nasirabad Light Industrial) */}
<tr className="hover:bg-surface-container-low/60 transition-colors">
<td className="py-3.5 px-4"><div className="h-4 w-20 bg-surface-variant rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-4 w-28 bg-surface-container-highest rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4">
<div className="space-y-1.5">
<div className="h-4 w-36 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-3 w-20 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-20 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-14 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-32 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-20 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4"><div className="h-5 w-20 bg-surface-container-highest rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-5 w-20 bg-surface-container-high rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4 text-right">
<div className="inline-flex gap-1.5 justify-end">
<div className="w-8 h-8 rounded bg-surface-container-high skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
</div>
</td>
</tr>
{/* Row 6 (Halishahar Commercial Buffer) */}
<tr className="bg-surface-container-low/30 hover:bg-surface-container-low/60 transition-colors">
<td className="py-3.5 px-4"><div className="h-4 w-24 bg-surface-variant rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-4 w-24 bg-surface-container-highest rounded skeleton-pulse"></div></td>
<td className="py-3.5 px-4">
<div className="space-y-1.5">
<div className="h-4 w-40 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-3 w-24 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-24 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-18 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4">
<div className="space-y-1">
<div className="h-4 w-24 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-2.5 w-16 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</td>
<td className="py-3.5 px-4"><div className="h-5 w-24 bg-surface-container-highest rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4"><div className="h-5 w-24 bg-surface-container-high rounded-full skeleton-pulse"></div></td>
<td className="py-3.5 px-4 text-right">
<div className="inline-flex gap-1.5 justify-end">
<div className="w-8 h-8 rounded bg-surface-container-high skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
</div>
</td>
</tr>
</tbody>
</table>
</div>
{/* Skeleton Pagination Bar */}
<div className="p-space-md bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-space-md">
<div className="flex items-center gap-space-sm">
<div className="h-4 w-44 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-4 w-20 bg-surface-variant rounded skeleton-pulse"></div>
</div>
<div className="flex items-center gap-1.5">
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-primary-container skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
<div className="w-8 h-8 rounded bg-surface-container-highest skeleton-pulse"></div>
</div>
</div>
</div>
</section>
{/* 2. Property Card List Skeleton (প্রপার্টি কার্ড স্কেলিটন ভিউ - টেক্সট অনলি, নো ইমেজ) */}
<section className="w-full">
<div className="flex items-center justify-between mb-space-sm">
<div className="flex items-center gap-2">
<span className="font-label-sm text-label-sm text-primary font-semibold uppercase tracking-wider">মডিউল ৩ // মেটাডাটা কার্ড স্কেলিটন (Text-Only Strict Architecture)</span>
<span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
<span className="font-body-sm text-body-sm text-on-surface-variant">3 Cards Showing Categorical Stripe Accents &amp; Fiduciary Attributes</span>
</div>
<span className="font-label-sm text-label-sm text-secondary font-semibold">NO IMAGERY MANDATE VERIFIED</span>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
{/* Skeleton Card 1: Industrial/Port (Deep Navy Stripe) */}
<div className="relative bg-surface-container-lowest rounded-lg p-space-md pl-6 shadow-sm overflow-hidden flex flex-col justify-between">
{/* 5px Vertical Category Accent Band: Deep Navy (#0F2A4A) representation */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary-container"></div>
{/* Header: Property ID & Verification Badge */}
<div>
<div className="flex items-center justify-between pb-3">
<div className="space-y-1">
<div className="h-3 w-20 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-4 w-28 bg-surface-variant rounded skeleton-pulse font-mono"></div>
</div>
<div className="h-5 w-24 bg-surface-container-high rounded-full skeleton-pulse"></div>
</div>
{/* Location & Land Area Metrics */}
<div className="py-3 space-y-2.5">
<div className="h-5 w-3/4 bg-surface-variant rounded skeleton-pulse"></div>
<div className="flex items-center gap-2">
<div className="h-4 w-28 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-4 w-16 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
<div className="h-3.5 w-full bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</div>
{/* Valuation and Action CTA Footers */}
<div className="pt-4 mt-2 bg-surface-container-low -mx-space-md -mb-space-md p-space-md rounded-b-lg">
<div className="flex items-end justify-between">
<div className="space-y-1">
<div className="h-3 w-16 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-6 w-32 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-3 w-24 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
<div className="h-8 w-24 bg-primary-container rounded skeleton-pulse"></div>
</div>
</div>
</div>
{/* Skeleton Card 2: Developer Land (Amber / Secondary Stripe) */}
<div className="relative bg-surface-container-lowest rounded-lg p-space-md pl-6 shadow-sm overflow-hidden flex flex-col justify-between">
{/* 5px Vertical Category Accent Band: Amber Yellow (#F2B01E) representation */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-secondary-container"></div>
{/* Header: Property ID & Verification Badge */}
<div>
<div className="flex items-center justify-between pb-3">
<div className="space-y-1">
<div className="h-3 w-24 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-4 w-32 bg-surface-variant rounded skeleton-pulse font-mono"></div>
</div>
<div className="h-5 w-20 bg-surface-container-high rounded-full skeleton-pulse"></div>
</div>
{/* Location & Land Area Metrics */}
<div className="py-3 space-y-2.5">
<div className="h-5 w-4/5 bg-surface-variant rounded skeleton-pulse"></div>
<div className="flex items-center gap-2">
<div className="h-4 w-32 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-4 w-20 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
<div className="h-3.5 w-11/12 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</div>
{/* Valuation and Action CTA Footers */}
<div className="pt-4 mt-2 bg-surface-container-low -mx-space-md -mb-space-md p-space-md rounded-b-lg">
<div className="flex items-end justify-between">
<div className="space-y-1">
<div className="h-3 w-20 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-6 w-36 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-3 w-28 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
<div className="h-8 w-24 bg-primary-container rounded skeleton-pulse"></div>
</div>
</div>
</div>
{/* Skeleton Card 3: Commercial Plot (Info Blue / Tertiary Stripe) */}
<div className="relative bg-surface-container-lowest rounded-lg p-space-md pl-6 shadow-sm overflow-hidden flex flex-col justify-between">
{/* 5px Vertical Category Accent Band: Commercial Plot Blue (#2F6FDE) representation */}
<div className="absolute left-0 top-0 bottom-0 w-1.5 bg-on-tertiary-container"></div>
{/* Header: Property ID & Verification Badge */}
<div>
<div className="flex items-center justify-between pb-3">
<div className="space-y-1">
<div className="h-3 w-16 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-4 w-24 bg-surface-variant rounded skeleton-pulse font-mono"></div>
</div>
<div className="h-5 w-24 bg-surface-container-high rounded-full skeleton-pulse"></div>
</div>
{/* Location & Land Area Metrics */}
<div className="py-3 space-y-2.5">
<div className="h-5 w-2/3 bg-surface-variant rounded skeleton-pulse"></div>
<div className="flex items-center gap-2">
<div className="h-4 w-24 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-4 w-16 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
<div className="h-3.5 w-4/5 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
</div>
{/* Valuation and Action CTA Footers */}
<div className="pt-4 mt-2 bg-surface-container-low -mx-space-md -mb-space-md p-space-md rounded-b-lg">
<div className="flex items-end justify-between">
<div className="space-y-1">
<div className="h-3 w-16 bg-surface-container-highest rounded skeleton-pulse"></div>
<div className="h-6 w-28 bg-surface-variant rounded skeleton-pulse"></div>
<div className="h-3 w-20 bg-surface-container-high rounded skeleton-pulse"></div>
</div>
<div className="h-8 w-24 bg-primary-container rounded skeleton-pulse"></div>
</div>
</div>
</div>
</div>
</section>
{/* Technical Spec Footnote */}
<aside className="mt-space-xl p-space-md rounded-lg bg-surface-container-high flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-sm">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-[18px] text-primary">terminal</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">
        PropertyDesk Skeleton Spec: #E3E7ED Shimmer Profile • Pure Monospaced Metrics • CDA Compliance Registry Engine v4.8
      </span>
</div>
<div className="flex items-center gap-3">
<span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-on-surface font-mono">
<span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> BUFFER ACTIVE
      </span>
</div>
</aside>
</div>
</div>
      </div>
    </PublicShell>
  );
}
