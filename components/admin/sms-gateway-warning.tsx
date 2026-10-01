import Link from "next/link";
import { isSmsGatewayConfigured } from "@/lib/sms";
import { getLang } from "@/lib/i18n/server";

export async function SmsGatewayWarningBanner() {
  const isConfigured = await isSmsGatewayConfigured();
  if (isConfigured) return null;
  const lang = await getLang();

  return (
    <div className="w-full bg-amber-500/10 border-2 border-amber-500 text-amber-950 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
      <div className="flex items-start sm:items-center gap-3">
        <span className="material-symbols-outlined text-amber-600 text-[26px] shrink-0 mt-0.5 sm:mt-0">
          warning
        </span>
        <div className="flex flex-col">
          <span className="font-bold text-sm text-amber-900">
            {lang === "en"
              ? "SMS gateway not connected; passwords must be sent manually."
              : "এসএমএস গেটওয়ে সংযুক্ত নয়; পাসওয়ার্ড ম্যানুয়ালি পাঠাতে হবে।"}
          </span>
          <span className="text-xs text-amber-800">
            {lang === "en"
              ? "System direct SMS gateway is currently offline. When users are approved or passwords reset, credentials are shown on-screen to share via WhatsApp or phone."
              : "বর্তমানে সিস্টেমের সরাসরি এসএমএস গেটওয়ে সক্রিয় নেই। ব্যবহারকারী অনুমোদন বা পাসওয়ার্ড রিসেট করলে স্ক্রিনে পাসওয়ার্ড প্রদর্শিত হবে এবং তা হোয়াটসঅ্যাপ বা ফোনে ম্যানুয়ালি জানাতে হবে।"}
          </span>
        </div>
      </div>
      <Link
        href="/admin/sms/gateway"
        className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-lg transition-colors shrink-0 flex items-center justify-center gap-1.5"
      >
        <span className="material-symbols-outlined text-[16px]">settings</span>
        <span>{lang === "en" ? "Setup Gateway" : "গেটওয়ে সেটআপ করুন"}</span>
      </Link>
    </div>
  );
}

