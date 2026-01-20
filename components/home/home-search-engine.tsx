"use client";

import { useLanguage } from "@/lib/i18n";
import { toBengaliDigits } from "@/lib/format";
import { DEFAULT_CATEGORY_TREE, type CategoryNode } from "@/lib/categories";
import { LocationSelector } from "@/components/common/location-selector";
import type { ThanaItem, LocationAreaItem } from "@/lib/locations";

export interface CategoryOption {
  id: string;
  name_bn: string;
  name_en: string;
}

export interface AreaOption {
  id: string;
  name_bn: string;
  name_en: string;
}

export interface CategoryCounts {
  plots: number;
  land: number;
  apartments: number;
  commercial: number;
  jv: number;
}

interface Props {
  categories: CategoryOption[];
  categoryTree?: CategoryNode[];
  thanas?: ThanaItem[];
  locationAreas?: LocationAreaItem[];
  areas: AreaOption[];
  counts: CategoryCounts;
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export function HomeSearchEngine({
  categories,
  categoryTree,
  thanas = [],
  locationAreas = [],
  areas,
  counts,
  selectedCategory,
  onSelectCategory,
}: Props) {
  const { locale } = useLanguage();

  const activeTree = categoryTree && categoryTree.length > 0 ? categoryTree : DEFAULT_CATEGORY_TREE;

  const allTabs = [
    { id: "all", label: locale === "en" ? "All Categories" : "সকল ক্যাটাগরি" },
    ...activeTree.map((c) => ({
      id: c.id,
      label: locale === "en" ? (c.name_en || c.name_bn) : (c.name_bn || c.name_en),
    })),
  ];

  const handleTabClick = (catId: string) => {
    onSelectCategory(catId);
    const featuredEl = document.getElementById("featured-section");
    if (featuredEl) {
      featuredEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Search Engine Card - Spacious & Clean */}
      <div className="w-full bg-white rounded-2xl shadow-sm border border-slate-200/90 p-5 sm:p-7 flex flex-col gap-6">
        {/* Category Tabs - Clean modern pills with horizontal scroll */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              {locale === "en" ? "Select Category Filter" : "ক্যাটাগরি ফিল্টার নির্বাচন করুন"}
            </span>
            <span className="text-xs text-primary font-medium hidden sm:inline">
              {locale === "en" ? "Click to instantly filter listings below" : "ক্লিক করলেই নিচের তালিকা ফিল্টার হবে"}
            </span>
          </div>
          <div
            className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-1"
            id="categoryTabGroup"
          >
            {allTabs.map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabClick(tab.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? "bg-[#0F2A4A] text-white shadow-md ring-2 ring-[#0F2A4A] ring-offset-2"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                >
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#FEBB2B] animate-pulse"></span>
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inputs Grid wrapped in GET form to /properties */}
        <form action="/properties" method="GET" className="flex flex-col gap-5">
          <input
            type="hidden"
            name="category"
            value={selectedCategory === "all" ? "" : selectedCategory}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            {/* Cascading Thana & Area Selector */}
            <div className="md:col-span-2 lg:col-span-2">
              <LocationSelector
                initialThanas={thanas}
                initialAreas={locationAreas}
                thanaFieldName="thana_id"
                areaFieldName="location_area_id"
                upazilaFieldName="upazila"
                areaTextFieldName="area"
                showAllOption={true}
              />
            </div>

            {/* Size & Unit */}
            <div className="flex flex-col gap-1.5">
              <label
                className="text-xs font-bold text-slate-700 uppercase tracking-wider"
                htmlFor="landSizeInput"
              >
                {locale === "en" ? "Size / Space" : "জমির আকার / স্পেস"}
              </label>
              <div className="flex items-center">
                <input
                  name="size"
                  id="landSizeInput"
                  placeholder={locale === "en" ? "e.g. 5, 10, 12.5" : "উদা: ৫, ১০, ১২.৫"}
                  type="text"
                  className="w-full h-12 px-3.5 rounded-l-xl bg-slate-50 border border-r-0 border-slate-200 text-slate-900 text-sm font-semibold focus:bg-white focus:border-[#0F2A4A] focus:ring-2 focus:ring-[#0F2A4A]/10 focus:outline-none transition-all"
                />
                <select
                  name="unit"
                  id="sizeUnit"
                  className="h-12 px-3 rounded-r-xl bg-slate-100 border border-slate-200 text-slate-800 text-sm font-bold focus:outline-none cursor-pointer hover:bg-slate-200 transition-colors"
                >
                  <option value="katha">{locale === "en" ? "Katha" : "কাঠা"}</option>
                  <option value="decimal">{locale === "en" ? "Decimal" : "শতাংশ"}</option>
                  <option value="bigha">{locale === "en" ? "Bigha" : "বিঘা"}</option>
                  <option value="sqft">{locale === "en" ? "Sq. Ft." : "বর্গফুট"}</option>
                </select>
              </div>
            </div>

            {/* Budget Range */}
            <div className="flex flex-col gap-1.5">
              <label
                className="text-xs font-bold text-slate-700 uppercase tracking-wider"
                htmlFor="budgetSelect"
              >
                {locale === "en" ? "Budget Range" : "বাজেট পরিসীমা"}
              </label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined text-[20px] text-slate-400 absolute left-3.5 pointer-events-none">
                  payments
                </span>
                <select
                  name="budget"
                  id="budgetSelect"
                  className="w-full h-12 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:bg-white focus:border-[#0F2A4A] focus:ring-2 focus:ring-[#0F2A4A]/10 focus:outline-none transition-all cursor-pointer"
                >
                  <option value="">{locale === "en" ? "All Budgets" : "সকল বাজেট"}</option>
                  <option value="under-50l">{locale === "en" ? "Under 50 Lakh BDT" : "৫০ লাখ টাকার নিচে"}</option>
                  <option value="50l-1c">{locale === "en" ? "50 Lakh - 1 Crore BDT" : "৫০ লাখ - ১ কোটি টাকা"}</option>
                  <option value="1c-2.5c">{locale === "en" ? "1 Crore - 2.5 Crore BDT" : "১ কোটি - ২.৫ কোটি টাকা"}</option>
                  <option value="2.5c-5c">{locale === "en" ? "2.5 Crore - 5 Crore BDT" : "২.৫ কোটি - ৫ কোটি টাকা"}</option>
                  <option value="5c-10c">{locale === "en" ? "5 Crore - 10 Crore BDT" : "৫ কোটি - ১০ কোটি টাকা"}</option>
                  <option value="above-10c">{locale === "en" ? "Above 10 Crore BDT" : "১০ কোটি টাকার বেশি"}</option>
                </select>
              </div>
            </div>

            {/* Search Submit Action Button */}
            <div className="flex flex-col justify-end">
              <button
                type="submit"
                id="executeSearchBtn"
                className="w-full h-12 bg-[#0F2A4A] text-white hover:bg-[#1B3B60] rounded-xl flex items-center justify-center gap-2 font-bold text-base transition-all shadow-md cursor-pointer hover:shadow-lg"
              >
                <span className="material-symbols-outlined text-[22px] text-[#FEBB2B]">
                  search
                </span>
                <span>{locale === "en" ? "Search Properties" : "প্রপার্টি অনুসন্ধান"}</span>
              </button>
            </div>
          </div>

          {/* Clean Sub-filter Ribbon */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between text-xs text-slate-600 gap-3">
            <div className="flex items-center gap-4 flex-wrap">
              <span className="font-semibold text-slate-800">
                {locale === "en" ? "Verification Filter:" : "যাচাইকরণ ফিল্টার:"}
              </span>
              <label className="flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                <input
                  name="verified_only"
                  value="1"
                  defaultChecked={true}
                  className="w-4 h-4 rounded text-[#0F2A4A] accent-[#0F2A4A]"
                  type="checkbox"
                />
                <span>{locale === "en" ? "Verified Properties Only" : "শুধুমাত্র যাচাইকৃত ও অডিট সম্পন্ন"}</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer hover:text-slate-900">
                <input
                  name="direct_deed"
                  value="1"
                  className="w-4 h-4 rounded text-[#0F2A4A] accent-[#0F2A4A]"
                  type="checkbox"
                />
                <span>{locale === "en" ? "Direct Ownership" : "সরাসরি মালিকানা"}</span>
              </label>
            </div>
            <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-md hidden md:inline">
              {locale === "en" ? "✓ 100% Verified Real Estate Records" : "✓ ১০০% সঠিক তথ্য ও যাচাইকৃত তালিকা"}
            </span>
          </div>
        </form>
      </div>

      {/* Quick Category Metric Chips - Clean & Airy */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => handleTabClick("residential-plot")}
          className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0F2A4A] hover:shadow-sm transition-all cursor-pointer text-left group"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0F2A4A]"></span>
            <span className="text-sm font-bold text-slate-800 group-hover:text-[#0F2A4A]">
              {locale === "en" ? "Plots" : "প্লট সমূহ"}
            </span>
          </div>
          <span className="text-xs font-bold text-[#0F2A4A] px-2 py-0.5 rounded-md bg-slate-100">
            {locale === "en" ? `${counts.plots} Plots` : `${toBengaliDigits(counts.plots)} টি`}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("land")}
          className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-amber-600 hover:shadow-sm transition-all cursor-pointer text-left group"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span className="text-sm font-bold text-slate-800 group-hover:text-amber-700">
              {locale === "en" ? "Land Bank" : "জমি ও প্লট"}
            </span>
          </div>
          <span className="text-xs font-bold text-amber-700 px-2 py-0.5 rounded-md bg-amber-50">
            {locale === "en" ? `${counts.land} Land` : `${toBengaliDigits(counts.land)} টি`}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("apartment")}
          className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-blue-600 hover:shadow-sm transition-all cursor-pointer text-left group"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
            <span className="text-sm font-bold text-slate-800 group-hover:text-blue-700">
              {locale === "en" ? "Flats / Apartments" : "ফ্ল্যাট / অ্যাপার্টমেন্ট"}
            </span>
          </div>
          <span className="text-xs font-bold text-blue-700 px-2 py-0.5 rounded-md bg-blue-50">
            {locale === "en" ? `${counts.apartments} Units` : `${toBengaliDigits(counts.apartments)} টি`}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("commercial-building")}
          className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-indigo-600 hover:shadow-sm transition-all cursor-pointer text-left group"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span>
            <span className="text-sm font-bold text-slate-800 group-hover:text-indigo-700">
              {locale === "en" ? "Commercial Buildings" : "বাণিজ্যিক বিল্ডিং"}
            </span>
          </div>
          <span className="text-xs font-bold text-indigo-700 px-2 py-0.5 rounded-md bg-indigo-50">
            {locale === "en" ? `${counts.commercial} Bldgs` : `${toBengaliDigits(counts.commercial)} টি`}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleTabClick("development-land")}
          className="flex items-center justify-between p-3.5 sm:p-4 rounded-xl bg-white border border-slate-200 hover:border-purple-600 hover:shadow-sm transition-all col-span-2 sm:col-span-1 cursor-pointer text-left group"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span>
            <span className="text-sm font-bold text-slate-800 group-hover:text-purple-700">
              {locale === "en" ? "Development Project" : "ডেভেলপমেন্ট প্রোজেক্ট"}
            </span>
          </div>
          <span className="text-xs font-bold text-purple-700 px-2 py-0.5 rounded-md bg-purple-50">
            {locale === "en" ? `${counts.jv} JV Land` : `${toBengaliDigits(counts.jv)} টি`}
          </span>
        </button>
      </div>
    </div>
  );
}
