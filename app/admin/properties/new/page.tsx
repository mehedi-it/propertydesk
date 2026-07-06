import { getLang } from "@/lib/i18n/server";
import Link from "next/link";
import { eq, and, isNull, inArray, asc } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { categories, areas, users } from "@/db/schema";
import { AdminPropertyCreateForm } from "@/components/admin/admin-property-create-form";

export const dynamic = "force-dynamic";

export default async function Page() {
  const lang = await getLang();
  const isEn = lang === "en";
  const admin = await requireRole("admin");
  const db = await getDb();

  const [activeCategories, activeAreas, allUsers] = await Promise.all([
    db.select().from(categories).where(eq(categories.is_active, 1)).all(),
    db.select().from(areas).where(eq(areas.is_active, 1)).all(),
    db
      .select({
        id: users.id,
        name: users.name,
        mobile: users.mobile,
        role: users.role,
        account_status: users.account_status,
      })
      .from(users)
      .where(and(isNull(users.deleted_at), inArray(users.account_status, ["approved", "pending"])))
      .orderBy(asc(users.name))
      .all(),
  ]);

  return (
    <DashboardShell role="admin" title={isEn ? "Create Property Listing" : "নতুন প্রপার্টি তৈরি করুন"}>
      <div className="w-full bg-surface px-space-md py-space-md">
        <div className="flex flex-col w-full max-w-5xl mx-auto pb-16">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 font-label-md text-label-md text-on-surface-variant mb-space-md">
            <Link href="/admin/properties" className="hover:text-primary transition-colors flex items-center gap-1">
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              <span>{isEn ? "All Properties" : "প্রপার্টি তালিকা"}</span>
            </Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-primary font-bold">
              {isEn ? "Admin Direct Creation" : "অ্যাডমিন ডাইরেক্ট ক্রিয়েশন"}
            </span>
          </div>

          <div className="bg-surface-container-lowest rounded-xl shadow-md p-space-lg md:p-space-xl border border-surface-container">
            <div className="flex flex-wrap items-start justify-between gap-2 pb-space-md border-b border-surface-container mb-space-lg">
              <div>
                <h1 className="font-headline-md text-headline-md text-primary font-bold">
                  {isEn ? "Create & Assign Property Listing" : "নতুন প্রপার্টি লিস্টিং তৈরি ও অ্যাসাইন"}
                </h1>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {isEn
                    ? "Assign to an existing user, create an approved Seller/Agent account inline, and track source follow-ups."
                    : "বিদ্যমান মালিক/এজেন্ট নির্বাচন করুন অথবা তাৎক্ষণিক নতুন অ্যাকাউন্ট তৈরি করে ফলো-আপ নোটসহ প্রপার্টি তৈরি করুন।"}
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label-sm font-bold">
                {isEn ? "Admin-as-Agent Mode" : "অ্যাডমিন প্রতিনিধি মোড"}
              </span>
            </div>

            <AdminPropertyCreateForm
              categories={activeCategories}
              areas={activeAreas}
              usersList={allUsers}
              adminId={admin.id}
            />
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
