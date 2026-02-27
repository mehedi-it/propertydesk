import React from "react";
import Link from "next/link";
import { logoutAction } from "@/lib/actions/auth";
import { toBengaliDigits } from "@/lib/format";
import { Icon } from "@/components/ui";

interface AlreadyLoggedInCardProps {
  user: {
    id?: string;
    name?: string | null;
    mobile?: string | null;
    role?: string | null;
  };
  lang?: "bn" | "en";
}

const ROLE_LABELS: Record<string, { bn: string; en: string; color: string }> = {
  admin: { bn: "অ্যাডমিন (Admin)", en: "Administrator", color: "bg-red-100 text-red-800 border-red-200" },
  buyer: { bn: "ক্রেতা (Buyer)", en: "Verified Buyer", color: "bg-blue-100 text-blue-800 border-blue-200" },
  seller: { bn: "বিক্রেতা (Seller)", en: "Property Owner", color: "bg-amber-100 text-amber-800 border-amber-200" },
  agent: { bn: "এজেন্ট (Agent)", en: "Certified Agent", color: "bg-emerald-100 text-emerald-800 border-emerald-200" },
  developer: { bn: "ডেভেলপার (Developer)", en: "REHAB Developer", color: "bg-purple-100 text-purple-800 border-purple-200" },
};

export function AlreadyLoggedInCard({ user, lang = "bn" }: AlreadyLoggedInCardProps) {
  const isBn = lang === "bn";
  const roleKey = (user.role || "buyer").toLowerCase();
  const roleConfig = ROLE_LABELS[roleKey] || {
    bn: roleKey.toUpperCase(),
    en: roleKey.toUpperCase(),
    color: "bg-slate-100 text-slate-800 border-slate-200",
  };

  const dashboardHref = `/${roleKey}`;
  const displayMobile = isBn ? toBengaliDigits(user.mobile || "") : user.mobile || "";

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-md overflow-hidden">
      {/* Top Banner */}
      <div className="bg-[#00152F] text-white px-6 py-6 text-center flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-full bg-[#0F2A4A] border border-[#FEBB2B]/40 text-[#FEBB2B] flex items-center justify-center">
          <Icon name="verified_user" className="text-[28px]" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          {isBn ? "আপনি ইতিমধ্যে লগইন করা আছেন" : "Already Logged In"}
        </h2>
        <p className="text-xs sm:text-sm text-[#DAE3F4] max-w-sm">
          {isBn
            ? "আপনার অ্যাকাউন্টে সক্রিয় সেশন বিদ্যমান রয়েছে। ড্যাশবোর্ডে প্রবেশ করতে পারেন অথবা ভিন্ন অ্যাকাউন্টে লগইন করতে লগ আউট করুন।"
            : "You currently have an active authenticated session. Proceed to your dashboard or log out to switch accounts."}
        </p>
      </div>

      {/* Account Info Box */}
      <div className="p-6 sm:p-8 space-y-6">
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#0F2A4A] text-white flex items-center justify-center font-bold text-base shrink-0">
              {(user.name || "U")[0]?.toUpperCase()}
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base leading-tight">
                {user.name || (isBn ? "ব্যবহারকারী" : "User")}
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                {displayMobile}
              </p>
            </div>
          </div>

          <div className="self-start sm:self-center">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${roleConfig.color}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              <span>{isBn ? roleConfig.bn : roleConfig.en}</span>
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          {/* Action 1: Go to Dashboard */}
          <Link
            href={dashboardHref}
            className="w-full sm:flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#00152F] hover:bg-[#0F2A4A] text-white font-bold text-sm transition-colors shadow-sm text-center"
          >
            <Icon name="space_dashboard" className="text-[18px] text-[#FEBB2B]" />
            <span>{isBn ? "ড্যাশবোর্ডে যান" : "Go to Dashboard"}</span>
          </Link>

          {/* Action 2: Log Out Form */}
          <form action={logoutAction} className="w-full sm:w-auto">
            <button
              type="submit"
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 py-3 px-5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-sm transition-colors cursor-pointer"
            >
              <Icon name="logout" className="text-[18px]" />
              <span>{isBn ? "লগ আউট" : "Log Out"}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
