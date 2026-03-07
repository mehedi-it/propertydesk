import { PublicShell } from "@/components/layout/public-shell";

export default function Loading() {
  return (
    <PublicShell>
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 space-y-8 animate-pulse">
        {/* Breadcrumb Trail Skeleton */}
        <div className="flex items-center gap-2">
          <div className="h-4 w-16 bg-slate-200 rounded" />
          <span className="text-slate-300">/</span>
          <div className="h-4 w-24 bg-slate-200 rounded" />
          <span className="text-slate-300">/</span>
          <div className="h-4 w-20 bg-slate-300 rounded" />
        </div>

        {/* Header Title & Badges */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="h-6 w-28 bg-emerald-100 rounded-full" />
              <div className="h-6 w-24 bg-slate-200 rounded-full" />
            </div>
            <div className="h-9 w-80 bg-slate-300 rounded-lg" />
            <div className="h-5 w-48 bg-slate-200 rounded" />
          </div>
          <div className="h-12 w-44 bg-slate-200 rounded-xl" />
        </div>

        {/* 2-Column Specs Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Specs Matrix */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
              <div className="h-7 w-40 bg-slate-200 rounded" />
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-slate-50 p-4 rounded-xl space-y-2">
                    <div className="h-3 w-16 bg-slate-200 rounded" />
                    <div className="h-5 w-24 bg-slate-300 rounded" />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
              <div className="h-6 w-36 bg-slate-200 rounded" />
              <div className="space-y-2">
                <div className="h-4 w-full bg-slate-100 rounded" />
                <div className="h-4 w-5/6 bg-slate-100 rounded" />
                <div className="h-4 w-4/6 bg-slate-100 rounded" />
              </div>
            </div>
          </div>

          {/* Right Column: Pricing & Action Card */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6 sticky top-24">
              <div className="space-y-2">
                <div className="h-4 w-28 bg-slate-200 rounded" />
                <div className="h-10 w-48 bg-slate-300 rounded-lg" />
                <div className="h-4 w-32 bg-slate-100 rounded" />
              </div>
              <div className="h-12 w-full bg-slate-200 rounded-xl" />
              <div className="h-12 w-full bg-emerald-100 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}

