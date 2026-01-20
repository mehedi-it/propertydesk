"use client";

import { LocalizedLink as Link } from "@/components/ui";
import { PublicProperty } from "@/lib/serializers/property";
import { useLanguage, containsBangla } from "@/lib/i18n";
import { formatPrice, formatSize, toBengaliDigits } from "@/lib/format";
import { expandCategoryMatchIds, type CategoryNode } from "@/lib/categories";

interface Props {
  properties: PublicProperty[];
  selectedCategory: string;
  categoryTree?: CategoryNode[];
}

export function HomePropertyShowcase({ properties, selectedCategory, categoryTree }: Props) {
  const { locale } = useLanguage();

  // Filter featured listings by selected category tab (supports parent -> child & legacy slugs)
  const featuredListings = properties.filter((p) => {
    if (selectedCategory === "all") return true;
    const allowed = expandCategoryMatchIds(selectedCategory, categoryTree);
    return allowed.includes((p.category || "").toLowerCase());
  });

  // Recent listings (top 6 by creation)
  const recentListings = [...properties].slice(0, 6);

  // Verified listings
  const verifiedListings = properties.filter((p) => p.verification_status === "verified").slice(0, 6);

  // JV Development listings
  const jvListings = properties.filter(
    (p) => p.purpose === "development" || p.category === "development-land"
  );

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "land":
        return "bg-amber-500";
      case "residential-plot":
        return "bg-[#0F2A4A]";
      case "commercial-plot":
        return "bg-blue-600";
      case "apartment":
        return "bg-purple-600";
      case "commercial-building":
        return "bg-slate-700";
      case "development-land":
        return "bg-emerald-600";
      default:
        return "bg-[#0F2A4A]";
    }
  };

  const renderCard = (prop: PublicProperty) => {
    const accentColor = getCategoryColor(prop.category);

    return (
      <article
        key={prop.id}
        className="relative bg-white rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200 border border-slate-200/90 overflow-hidden group hover:border-[#0F2A4A]/30"
      >
        {/* Left Category Accent Strip */}
        <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${accentColor}`}></div>

        <div className="flex flex-col gap-4 pl-1">
          {/* Header ID and Badges */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-700 px-2 py-0.5 rounded-md bg-slate-100 tracking-wider">
                {prop.display_id}
              </span>
              <span className="text-xs font-semibold text-[#0F2A4A] px-2.5 py-0.5 rounded-full bg-slate-100">
                {prop.category_name || prop.category}
              </span>
            </div>

            {prop.verification_status === "verified" ? (
              <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold">
                <span className="material-symbols-outlined text-[14px]">check_circle</span>
                <span>{locale === "en" ? "Verified" : "যাচাইকৃত"}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                {locale === "en" ? "Audit Pending" : "অডিট চলমান"}
              </span>
            )}
          </div>

          {/* Auto-Label Title & Location */}
          <div className="flex flex-col gap-1">
            <Link href={`/properties/${prop.id}`}>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#0F2A4A] transition-colors line-clamp-2 leading-snug">
                {containsBangla(prop.title) ? <span lang="bn">{prop.title}</span> : prop.title}
              </h3>
            </Link>
            <p className="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
              <span className="material-symbols-outlined text-[16px] text-slate-400 shrink-0">
                location_on
              </span>
              <span className="truncate">
                {containsBangla(prop.area) ? <span lang="bn">{prop.area}</span> : prop.area}, {containsBangla(prop.upazila) ? <span lang="bn">{prop.upazila}</span> : prop.upazila}
              </span>
            </p>
          </div>

          {/* Clean Specs Matrix - Spacious & Readable */}
          <div className="grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs sm:text-sm">
            <div>
              <span className="text-slate-400 text-xs block mb-0.5">{locale === "en" ? "Dimensions / Size" : "পরিমাপ / সাইজ"}</span>
              <p className="font-bold text-slate-800">
                {formatSize(prop.size_value, prop.size_unit, locale)}
                <span className="text-slate-500 font-normal text-xs ml-1">
                  ({formatSize(prop.size_sqft, "sqft", locale)})
                </span>
              </p>
            </div>
            <div>
              <span className="text-slate-400 text-xs block mb-0.5">{locale === "en" ? "Road & Specs" : "রাস্তা ও সুবিধা"}</span>
              <p className="font-bold text-slate-800">
                {prop.road_width ? `${locale === "bn" ? toBengaliDigits(prop.road_width) : prop.road_width} ${locale === "en" ? "ft road" : "ফুট রাস্তা"}` : (prop.facing || (locale === "en" ? "Verified Location" : "যাচাইকৃত অবস্থান"))}
              </p>
            </div>
          </div>

          {/* Price Row */}
          <div className="pt-2 flex items-baseline justify-between gap-2 border-t border-slate-100">
            <div>
              <span className="text-xs text-slate-400 block">{locale === "en" ? "Asking Price" : "দাবীকৃত মূল্য"}</span>
              <p className="text-lg sm:text-xl font-bold text-[#0F2A4A] leading-tight mt-0.5">
                {formatPrice(prop.asking_price, locale)}
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
              {prop.price_type === "per_unit" ? (locale === "en" ? "Per Unit" : "প্রতি একক") : (locale === "en" ? "Total Price" : "এককালীন")}
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 pl-1 flex items-center justify-between border-t border-slate-100 mt-3 gap-2">
          <span
            className={`text-xs px-2 py-0.5 rounded font-medium ${
              prop.negotiable
                ? "bg-amber-50 text-amber-800"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {prop.negotiable ? (locale === "en" ? "Negotiable" : "আলোচনা সাপেক্ষ") : (locale === "en" ? "Fixed Price" : "ফিক্সড রেট")}
          </span>

          <Link
            href={`/properties/${prop.id}`}
            prefetch={false}
            className="px-4 py-2 rounded-xl bg-[#0F2A4A] text-white hover:bg-[#1B3B60] text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 shadow-xs hover:shadow-md cursor-pointer"
          >
            <span>{locale === "en" ? "View Details" : "বিস্তারিত দেখুন"}</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
      </article>
    );
  };

  return (
    <div className="w-full flex flex-col gap-12 sm:gap-16">
      {/* SECTION 1: বৈশিষ্ট্যপূর্ণ প্রপার্টি (Featured Properties) */}
      <section
        className="w-full pt-4 pb-2"
        id="featured-section"
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-[#FEBB2B] uppercase tracking-wider">
                {locale === "en" ? "Direct Audited Assets" : "সরাসরি যাচাইকৃত সম্পত্তি"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
                {locale === "en" ? "Featured Verified Properties" : "বৈশিষ্ট্যপূর্ণ প্রপার্টি সমূহ"}
              </h2>
              <p className="text-sm text-slate-600">
                {selectedCategory === "all"
                  ? (locale === "en" ? "Institutional, approved, and audited real estate portfolio." : "সকল ক্যাটাগরির অনুমোদিত ও অডিট সম্পন্ন প্রপার্টির তালিকা।")
                  : (locale === "en" ? `Filtered by category (${featuredListings.length} verified listings).` : `নির্বাচিত ক্যাটাগরি অনুসারে ফিল্টারকৃত তালিকা (${toBengaliDigits(featuredListings.length)} টি সক্রিয় প্রপার্টি)।`)}
              </p>
            </div>
            <Link
              href={
                selectedCategory === "all"
                  ? "/properties"
                  : `/properties?category=${encodeURIComponent(selectedCategory)}`
              }
              className="inline-flex items-center gap-1 text-sm text-[#0F2A4A] hover:text-amber-600 transition-colors font-bold group"
            >
              <span>{locale === "en" ? `View All (${featuredListings.length} Listings)` : `সবগুলো প্রপার্টি দেখুন (${toBengaliDigits(featuredListings.length)} টি)`}</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">
                chevron_right
              </span>
            </Link>
          </div>

          {featuredListings.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 text-center shadow-xs border border-slate-200">
              <span className="material-symbols-outlined text-[48px] text-slate-300 mb-2">
                real_estate_agent
              </span>
              <h3 className="text-lg font-bold text-slate-800">
                {locale === "en" ? "Audit In Progress for this Category" : "এই ক্যাটাগরিতে বর্তমানে নতুন অডিট চলছে"}
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                {locale === "en" ? "Direct deeds and property records are currently being audited." : "তথ্য ও দলিল যাচাই সম্পন্ন হলে দ্রুত এখানে যুক্ত করা হবে।"}
              </p>
              <Link
                href="/properties"
                className="inline-flex items-center gap-1 mt-4 px-5 py-2.5 rounded-xl bg-[#0F2A4A] text-white text-sm font-semibold hover:bg-[#1B3B60] transition-colors"
              >
                <span>{locale === "en" ? "Browse All Properties" : "সকল প্রপার্টি ব্রাউজ করুন"}</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredListings.slice(0, 6).map(renderCard)}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 2: সাম্প্রতিক তালিকা (Latest Listings) */}
      <section
        className="w-full pt-4 pb-2"
        id="latest-section"
      >
        <div className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                {locale === "en" ? "Recent Listings" : "সাম্প্রতিক তালিকা"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
                {locale === "en" ? "Recent Listings" : "সাম্প্রতিক লিস্টিং সমূহ"}
              </h2>
              <p className="text-sm text-slate-600">
                {locale === "en" ? "Verified real estate listings in Chattogram." : "অ্যাডমিন অনুমোদনপ্রাপ্ত চট্টগ্রামের যাচাইকৃত প্রপার্টি তালিকা।"}
              </p>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-1 text-sm text-[#0F2A4A] hover:text-amber-600 transition-colors font-bold group"
            >
              <span>{locale === "en" ? "View All Recent Listings" : "সকল সাম্প্রতিক লিস্টিং দেখুন"}</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">
                chevron_right
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentListings.map(renderCard)}
          </div>
        </div>
      </section>

      {/* SECTION 3: যাচাইকৃত প্রপার্টি (Verified Properties) */}
      {verifiedListings.length > 0 && (
        <section
          className="w-full pt-4 pb-2"
          id="verified-section"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  {locale === "en" ? "Document Audited" : "দলিল যাচাইকৃত"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
                  {locale === "en" ? "Verified Properties" : "যাচাইকৃত প্রপার্টি সমূহ"}
                </h2>
                <p className="text-sm text-slate-600">
                  {locale === "en" ? "Title deeds and documents audited and officially verified by PropertyDesk team." : "মূল দলিল ও কাগজপত্র নিরীক্ষা সম্পন্ন এবং অ্যাডমিন টিম কর্তৃক সরেজমিনে পরিদর্শিত।"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full font-bold">
                  <span className="material-symbols-outlined text-[16px]">verified</span>
                  <span>{locale === "en" ? "Official Legal Audit Complete" : "অফিসিয়াল লিগ্যাল অডিট সম্পন্ন"}</span>
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {verifiedListings.map(renderCard)}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 4: জেভি ও ডেভেলপমেন্ট ল্যান্ড ব্যাংক */}
      {jvListings.length > 0 && (
        <section
          className="w-full pt-4 pb-2"
          id="jv-listings-section"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                  {locale === "en" ? "Joint Venture (JV 50:50)" : "যৌথ ডেভেলপমেন্ট প্রোজেক্ট (৫০:৫০)"}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2A4A]">
                  {locale === "en" ? "Joint Venture Development Land" : "ডেভেলপমেন্ট প্রোজেক্ট সমূহ"}
                </h2>
                <p className="text-sm text-slate-600">
                  {locale === "en" ? "Prime large parcels prepared for institutional real estate developers." : "শীর্ষস্থানীয় রিয়েল এস্টেট প্রতিষ্ঠানের জন্য প্রস্তুতকৃত বৃহৎ পরিমাপের জমি।"}
                </p>
              </div>
              <Link
                href="/properties?category=development-land"
                className="inline-flex items-center gap-1 text-sm text-[#0F2A4A] hover:text-purple-700 transition-colors font-bold group"
              >
                <span>{locale === "en" ? `View All JV Land (${jvListings.length} Parcels)` : `সকল জেভি প্রপার্টি দেখুন (${toBengaliDigits(jvListings.length)} টি)`}</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-0.5 transition-transform">
                  chevron_right
                </span>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jvListings.slice(0, 3).map(renderCard)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
