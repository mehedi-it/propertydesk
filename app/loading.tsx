import { PublicShell } from "@/components/layout/public-shell";

export default function Loading() {
  return (
    <PublicShell>
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 space-y-8 animate-pulse">
        {/* Hero Section Skeleton */}
        <div className="rounded-2xl bg-[#00152F] p-8 sm:p-12 text-white flex flex-col gap-6">
          <div className="h-6 w-48 bg-slate-700/60 rounded-full" />
          <div className="h-12 w-3/4 max-w-xl bg-slate-700/70 rounded-lg" />
          <div className="h-5 w-2/3 max-w-md bg-slate-700/50 rounded-lg" />
          <div className="h-16 w-full max-w-3xl bg-white/10 rounded-xl mt-4" />
        </div>

        {/* Categories Bar Skeleton */}
        <div className="flex items-center gap-3 overflow-hidden py-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-10 w-32 bg-slate-200 rounded-xl shrink-0" />
          ))}
        </div>

        {/* Property Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex justify-between items-center">
                <div className="h-6 w-24 bg-slate-200 rounded-md" />
                <div className="h-6 w-20 bg-slate-200 rounded-md" />
              </div>
              <div className="h-7 w-3/4 bg-slate-200 rounded-md" />
              <div className="h-4 w-1/2 bg-slate-200 rounded-md" />
              <div className="pt-4 border-t border-slate-100 flex justify-between items-baseline">
                <div className="h-8 w-28 bg-slate-200 rounded-md" />
                <div className="h-9 w-28 bg-slate-200 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </PublicShell>
  );
}

