import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getLang } from "@/lib/i18n/server";
import { getCategoryTree } from "@/lib/categories";
import { CategoryManager } from "@/components/admin/category-manager";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireRole("admin");
  const lang = await getLang();
  const isEn = lang === "en";
  const tree = await getCategoryTree(true);

  return (
    <DashboardShell
      role="admin"
      title={isEn ? "Categories & Sub-Categories" : "ক্যাটাগরি ও সাব-ক্যাটাগরি ব্যবস্থাপনা"}
    >
      <div className="w-full px-space-lg py-space-lg bg-surface min-h-screen">
        <div className="flex flex-col gap-6 max-w-[1400px] mx-auto">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#0F2A4A]">
                {isEn
                  ? "Categories & Sub-Categories Manager"
                  : "ক্যাটাগরি ও সাব-ক্যাটাগরি ব্যবস্থাপনা"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                {isEn
                  ? "Add, edit, reorder, or toggle main categories and sub-categories. Changes sync automatically to the Header, Homepage, and Property Filters."
                  : "মূল ক্যাটাগরি এবং সাব-ক্যাটাগরি যোগ, সম্পাদনা, সিরিয়াল পরিবর্তন বা সক্রিয়/নিষ্ক্রিয় করুন। পরিবর্তনগুলো সাথে সাথে হেডার মেনু, হোমপেজ এবং প্রপার্টি সার্চে কার্যকর হবে।"}
              </p>
            </div>
          </div>

          <CategoryManager initialTree={tree} />
        </div>
      </div>
    </DashboardShell>
  );
}
