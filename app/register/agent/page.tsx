import Link from "next/link";
import { ContactItem } from "@/components/ui/contact-item";
import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { AgentRegisterForm } from "./agent-register-form";
import { getLang } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function Page() {
  const [contact, lang] = await Promise.all([
    getContactSettings(),
    getLang(),
  ]);

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-16 pb-20 bg-surface flex flex-col items-center justify-center">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
          {/* Top Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-on-surface-variant mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              {lang === "en" ? "Home" : "হোম"}
            </Link>
            <span>/</span>
            <Link href="/register" className="hover:text-primary transition-colors">
              {lang === "en" ? "Register" : "নিবন্ধন"}
            </Link>
            <span>/</span>
            <span className="text-primary font-semibold">
              {lang === "en" ? "Certified Agent" : "সার্টিফাইড এজেন্ট"}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <AgentRegisterForm whatsappNumber={contact.whatsapp_number} />
            </div>

            {/* Sidebar Security Guidelines */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-md border border-outline-variant/30 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider">
                  <span className="material-symbols-outlined text-secondary text-[20px]">verified</span>
                  <span>{lang === "en" ? "Agent Benefits & Audit Standards" : "এজেন্ট সুবিধা ও অডিট মানদণ্ড"}</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {lang === "en"
                    ? "As an authorized PropertyDesk certified agent, you can list properties from verified owners and connect directly with authenticated corporate buyers."
                    : "PropertyDesk এর সার্টিফাইড এজেন্ট হিসেবে আপনি আপনার অনুমোদিত কোম্পানির প্রপার্টি তালিকাভুক্ত করতে পারবেন এবং সরাসরি ভেরিফায়েড ক্রেতাদের সাথে সংযোগ পাবেন।"}
                </p>
                <div className="border-t border-surface-container pt-3 text-xs text-on-surface-variant flex flex-col gap-1">
                  <ContactItem
                    type="phone"
                    value={contact.phone}
                    label={lang === "en" ? "Helpline:" : "হেল্পলাইন:"}
                    iconClassName="text-[16px] text-primary"
                    textClassName="text-primary font-bold hover:underline"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
