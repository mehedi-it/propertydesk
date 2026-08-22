import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getLang } from "@/lib/i18n/server";
import { getThanasWithAreas } from "@/lib/locations";
import { LocationManager } from "@/components/admin/location-manager";

export const dynamic = "force-dynamic";

export default async function Page() {
  await requireRole("admin");
  const lang = await getLang();
  const isEn = lang === "en";
  const { thanas, areas } = await getThanasWithAreas(true);

  return (
    <DashboardShell
      role="admin"
      title={isEn ? "Thana & Area Directory" : "থানা ও এলাকা"}
    >
      <div className="w-full px-space-lg py-space-lg bg-surface min-h-screen">
        <div className="flex flex-col gap-6 max-w-[1400px] mx-auto">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F2A4A]">
              {isEn ? "Chattogram 16-Thana & Area Directory" : "থানা ও এলাকা ডিরেক্টরি (চট্টগ্রাম)"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {isEn
                ? "Manage Chattogram's 16 Thanas and their Areas with automatic cross-Thana duplicate verification."
                : "চট্টগ্রামের ১৬টি থানা ও অধীনস্থ এলাকাসমূহ পরিচালনা করুন। একই এলাকা একাধিক থানায় যুক্ত করতে প্রশাসনিক যাচাই প্রয়োজন হবে।"}
            </p>
          </div>

          <LocationManager initialThanas={thanas} initialAreas={areas} />
        </div>
      </div>
    </DashboardShell>
  );
}
