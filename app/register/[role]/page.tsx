import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { getLang } from "@/lib/i18n/server";
import { RoleRegisterForm } from "./role-register-form";

export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;
  const isSeller = role === "seller";
  const [contact, lang] = await Promise.all([getContactSettings(), getLang()]);
  const isEn = lang === "en";

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-16 pb-20 bg-surface flex flex-col items-center justify-center">
        <div className="w-full max-w-3xl mx-auto px-4 sm:px-6">
          {/* Top Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-on-surface-variant mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              {isEn ? "Home" : "হোম"}
            </Link>
            <span>/</span>
            <Link href="/register" className="hover:text-primary transition-colors">
              {isEn ? "Register" : "নিবন্ধন"}
            </Link>
            <span>/</span>
            <span className="text-primary font-semibold">
              {isSeller
                ? isEn ? "Landowner / Seller" : "জমির মালিক / বিক্রেতা"
                : isEn ? "Institutional Buyer" : "প্রাতিষ্ঠানিক ক্রেতা"}
            </span>
          </div>

          {/* Role Switcher */}
          <div className="bg-surface-container-high p-1 rounded-xl shadow-xs mb-6">
            <div className="grid grid-cols-2 gap-1">
              <Link
                href="/register/buyer"
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-bold text-sm transition-all ${
                  !isSeller
                    ? "bg-primary text-on-primary shadow"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  business_center
                </span>
                <span>{isEn ? "Register as Buyer" : "ক্রেতা হিসেবে নিবন্ধন"}</span>
              </Link>
              <Link
                href="/register/seller"
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-bold text-sm transition-all ${
                  isSeller
                    ? "bg-primary text-on-primary shadow"
                    : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  terrain
                </span>
                <span>{isEn ? "Landowner / Seller" : "জমির মালিক / বিক্রেতা"}</span>
              </Link>
            </div>
          </div>

          <RoleRegisterForm role={role} whatsappNumber={contact.whatsapp_number} />
        </div>
      </div>
    </PublicShell>
  );
}
