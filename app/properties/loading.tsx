import { PublicShell } from "@/components/layout/public-shell";

export default function Loading() {
  return (
    <PublicShell>
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 space-y-6 animate-pulse">
        {/* Top Breadcrumb & Title */}
        <div className="space-y-2">
          <div className="h-4 w-40 bg-slate-200 rounded" />
          <div className="h-8 w-64 bg-slate-300 rounded" />
        </div>

        {/* Search Header Skeleton */}
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-xs flex flex-col md:flex-row gap-3">
          <div className="h-10 flex-1 bg-slate-100 rounded-lg" />
          <div className="h-10 w-32 bg-slate-200 rounded-lg" />
        </div>

        {/* Main Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filter Skeleton */}
          <div className="hidden lg:block lg:col-span-1 space-y-6 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs h-fit">
            <div className="h-6 w-32 bg-slate-200 rounded" />
            <div className="space-y-2">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-8 w-full bg-slate-100 rounded" />
              ))}
            </div>
            <div className="h-6 w-32 bg-slate-200 rounded pt-4 border-t border-slate-100" />
            <div className="space-y-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-8 w-full bg-slate-100 rounded" />
              ))}
            </div>
          </div>

          {/* Listings Grid Skeleton */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex justify-between items-center">
              <div className="h-5 w-48 bg-slate-200 rounded" />
              <div className="h-8 w-36 bg-slate-100 rounded" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="h-6 w-24 bg-slate-200 rounded-md" />
                    <div className="h-6 w-20 bg-slate-200 rounded-md" />
                  </div>
                  <div className="h-6 w-3/4 bg-slate-200 rounded-md" />
                  <div className="h-4 w-1/2 bg-slate-100 rounded-md" />
                  <div className="pt-4 border-t border-slate-100 flex justify-between items-baseline">
                    <div className="h-7 w-28 bg-slate-200 rounded-md" />
                    <div className="h-9 w-28 bg-slate-200 rounded-xl" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}

