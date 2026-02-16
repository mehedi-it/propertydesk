import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { getLang } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [contact, lang] = await Promise.all([
    getContactSettings(),
    getLang(),
  ]);

  const whatsappUrl = buildWhatsAppLink(
    contact.whatsapp_number,
    lang === "en"
      ? "Hello PropertyDesk, I need help with my account"
      : "আসসালামু আলাইকুম PropertyDesk, আমার অ্যাকাউন্ট যাচাইকরণ সম্পর্কে জানতে চাই"
  );

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-16 pb-20 bg-surface flex flex-col items-center justify-center">
        <div className="max-w-xl mx-auto p-6 sm:p-8 bg-white border border-[#E3E7ED] rounded-xl shadow-md text-center flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#FEBB2B]/20 text-[#7D5800] flex items-center justify-center">
            <span className="material-symbols-outlined text-[32px]">pending_actions</span>
          </div>
          <h1 className="text-2xl font-bold text-[#00152F]">
            {lang === "en" ? "Registration Under Review" : "নিবন্ধন আবেদন পর্যালোচনাধীন"}
          </h1>
          <p className="text-sm text-[#43474E] leading-relaxed">
            {lang === "en"
              ? "Your registration application is currently pending administrative verification. Once approved, your 6-digit login password will be sent to your mobile phone via SMS."
              : "আপনার নিবন্ধন আবেদনটি বর্তমানে অ্যাডমিন অনুমোদনের অপেক্ষায় রয়েছে। অনুমোদন সম্পন্ন হলে আপনার নিবন্ধিত মোবাইল নম্বরে এসএমএসের মাধ্যমে ৬-ডিজিট সিকিউরিটি পাসওয়ার্ড পাঠানো হবে।"}
          </p>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold rounded-lg text-sm shadow transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span>{lang === "en" ? "Contact on WhatsApp" : "হোয়াটসঅ্যাপে যোগাযোগ করুন"}</span>
            </a>
          )}
          <div className="flex gap-3 mt-4">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-[#00152F] text-white text-sm font-semibold hover:bg-[#0F2A4A] transition-colors"
            >
              {lang === "en" ? "Go to Sign In" : "লগইন পেজে যান"}
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-lg bg-gray-100 text-[#00152F] text-sm font-semibold hover:bg-gray-200 transition-colors"
            >
              {lang === "en" ? "Return to Home" : "হোম পেজে ফিরে যান"}
            </Link>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
