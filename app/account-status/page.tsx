import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/public-shell";
import { getSession } from "@/lib/auth";
import { getContactSettings } from "@/lib/contact-settings";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { getLang } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return {
    title: lang === "en" ? "Account Status" : "অ্যাকাউন্ট অবস্থা",
    description: lang === "en"
      ? "Current verification and approval status of your PropertyDesk account."
      : "PropertyDesk প্ল্যাটফর্মের তথ্য সুরক্ষা ও যাচাইকরণ নীতি অনুযায়ী আপনার অ্যাকাউন্টের বর্তমান অবস্থা।",
  };
}

export default async function Page() {
  const [auth, contact, lang] = await Promise.all([
    getSession(),
    getContactSettings(),
    getLang(),
  ]);
  const user = auth?.user;
  const whatsappMsg = user?.mobile
    ? `Hello PropertyDesk, I need help regarding my account status for ${user.mobile}`
    : "Hello PropertyDesk, I need help regarding my account status";
  const whatsappUrl = buildWhatsAppLink(contact.whatsapp_number, whatsappMsg);

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-20 bg-surface flex flex-col items-center justify-center">
        <div className="flex flex-col w-full">
          <div className="w-full max-w-4xl mx-auto px-margin-mobile md:px-margin py-space-xl">
            {/* Header */}
            <div className="relative overflow-hidden rounded-xl bg-primary text-on-primary p-space-lg md:p-space-xl shadow-xl mb-space-lg">
              <div className="flex flex-col gap-space-xs">
                <div className="inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-highest/20 text-secondary-fixed-dim w-fit">
                  <span className="material-symbols-outlined text-[16px]">verified_user</span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider">
                    {lang === "en" ? "Account Verification" : "অ্যাকাউন্ট অবস্থা"}
                  </span>
                </div>
                <h1 className="font-headline-xl text-headline-xl text-on-primary tracking-tight">
                  {lang === "en" ? "Account Status & Verification" : "অ্যাকাউন্ট স্ট্যাটাস ও তথ্য"}
                </h1>
                <p className="font-body-md text-body-md text-surface-variant max-w-2xl mt-space-xs">
                  {lang === "en"
                    ? "Current status and verification details of your account under PropertyDesk data security protocols."
                    : "PropertyDesk প্ল্যাটফর্মের তথ্য সুরক্ষা ও যাচাইকরণ নীতি অনুযায়ী আপনার অ্যাকাউন্টের বর্তমান অবস্থা।"}
                </p>
              </div>
            </div>

            {user ? (
              <div className="flex flex-col gap-space-lg">
                {/* User Summary Card */}
                <div className="bg-surface-container-lowest p-space-lg md:p-space-xl rounded-xl shadow-md border-l-4 border-primary flex flex-col md:flex-row items-start md:items-center justify-between gap-space-md">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="font-headline-sm text-headline-sm text-primary font-bold">{user.name}</span>
                      <span className="font-label-sm text-label-sm px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container uppercase font-bold">
                        {user.role}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-body-sm text-on-surface-variant">
                      <span>
                        {lang === "en" ? "Mobile:" : "মোবাইল:"}{" "}
                        <strong className="font-numerical-data text-primary">{user.mobile}</strong>
                      </span>
                      <span>•</span>
                      <span>
                        {lang === "en" ? "Status:" : "স্ট্যাটাস:"}{" "}
                        <strong
                          className={`font-semibold uppercase ${
                            user.account_status === "approved"
                              ? "text-[#1E8E5A]"
                              : user.account_status === "pending"
                              ? "text-secondary"
                              : "text-error"
                          }`}
                        >
                          {user.account_status === "approved"
                            ? lang === "en"
                              ? "Approved"
                              : "অনুমোদিত (Approved)"
                            : user.account_status === "pending"
                            ? lang === "en"
                              ? "Pending Review"
                              : "বিবেচনাধীন (Pending Review)"
                            : user.account_status === "rejected"
                            ? lang === "en"
                              ? "Rejected"
                              : "বাতিল (Rejected)"
                            : lang === "en"
                            ? "Suspended"
                            : "স্থগিত (Suspended)"}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <form action="/api/auth/logout" method="POST">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md transition-colors cursor-pointer"
                    >
                      {lang === "en" ? "Sign Out" : "লগআউট করুন"}
                    </button>
                  </form>
                </div>

                {/* Status Explanation Card */}
                {user.account_status === "pending" && (
                  <div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-sm flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm text-secondary">
                      <span className="material-symbols-outlined text-[28px]">hourglass_top</span>
                      <h2 className="font-headline-md text-headline-md text-primary">
                        {lang === "en" ? "Your Application is Under Review" : "আপনার আবেদনটি বর্তমানে পর্যালোচনাধীন"}
                      </h2>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {lang === "en"
                        ? "As part of security and deed verification protocols, every account is screened by the PropertyDesk administration team."
                        : "নিরাপত্তা ও কাগজপত্র সুরক্ষা প্রটোকলের অংশ হিসেবে প্রতিটি অ্যাকাউন্ট PropertyDesk অ্যাডমিন টিম কর্তৃক শারীরিকভাবে যাচাই করা হয়।"}
                    </p>
                    <div className="p-space-md rounded-lg bg-surface-container-low flex flex-col gap-space-xs font-body-sm text-body-sm text-on-surface">
                      <span className="font-label-md text-label-md font-semibold text-primary">
                        {lang === "en" ? "Next Steps:" : "পরবর্তী ধাপসমূহ:"}
                      </span>
                      <div className="flex items-start gap-space-xs">
                        <span className="font-bold text-secondary font-numerical-data">1.</span>
                        <span>
                          {lang === "en"
                            ? "Admin team will review your submitted credentials."
                            : "অ্যাডমিন টিম আপনার প্রদত্ত তথ্যাদি যাচাই করবেন।"}
                        </span>
                      </div>
                      <div className="flex items-start gap-space-xs">
                        <span className="font-bold text-secondary font-numerical-data">2.</span>
                        <span>
                          {lang === "en"
                            ? "Upon approval, a confidential 6-digit login password will be delivered to your registered mobile via SMS."
                            : "অনুমোদিত হলে আপনার নিবন্ধিত মোবাইল নম্বরে ৬-সংখ্যার গোপন লগইন পাসওয়ার্ড স্বয়ংক্রিয় এসএমএসে পাঠানো হবে।"}
                        </span>
                      </div>
                      <div className="flex items-start gap-space-xs">
                        <span className="font-bold text-secondary font-numerical-data">3.</span>
                        <span>
                          {lang === "en"
                            ? "Once received, you can sign in directly to access all platform features."
                            : "পাসওয়ার্ড প্রাপ্তির পর আপনি সরাসরি প্ল্যাটফর্মে লগইন করতে পারবেন।"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {user.account_status === "approved" && (
                  <div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-sm flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm text-[#1E8E5A]">
                      <span className="material-symbols-outlined text-[28px]">check_circle</span>
                      <h2 className="font-headline-md text-headline-md text-primary">
                        {lang === "en" ? "Your Account is Fully Active" : "আপনার অ্যাকাউন্টটি সম্পূর্ণ সক্রিয়"}
                      </h2>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {lang === "en"
                        ? "Your account has been officially verified and approved. You have full access to your portal features."
                        : "আপনার অ্যাকাউন্টটি সফলভাবে অনুমোদিত হয়েছে। আপনি আপনার ড্যাশবোর্ডের সকল সুবিধা ব্যবহার করতে পারেন।"}
                    </p>
                    <div className="pt-space-xs">
                      <Link
                        href={`/${user.role}`}
                        className="inline-flex items-center gap-space-xs px-space-xl py-space-md rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors shadow-md"
                      >
                        <span>{lang === "en" ? "Enter Portal Dashboard" : "ড্যাশবোর্ডে প্রবেশ করুন"}</span>
                        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                      </Link>
                    </div>
                  </div>
                )}

                {user.account_status === "rejected" && (
                  <div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-sm flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm text-error">
                      <span className="material-symbols-outlined text-[28px]">cancel</span>
                      <h2 className="font-headline-md text-headline-md text-primary">
                        {lang === "en" ? "Registration Could Not Be Approved" : "আবেদনটি গৃহীত হয়নি"}
                      </h2>
                    </div>
                    {user.rejection_reason && (
                      <div className="p-space-md rounded-lg bg-error-container text-on-error-container font-body-sm">
                        <span className="font-bold block mb-1">
                          {lang === "en" ? "Admin Note:" : "অ্যাডমিন প্রদত্ত কারণ:"}
                        </span>
                        <span>{user.rejection_reason}</span>
                      </div>
                    )}
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {lang === "en"
                        ? "If you believe this decision was made in error or wish to request re-evaluation, please contact our support desk directly."
                        : "যদি আপনি মনে করেন এটি একটি ভুল বা পুনর্মূল্যায়নের আবেদন জানাতে চান, অনুগ্রহ করে সরাসরি আমাদের সাপোর্ট ডেস্কে যোগাযোগ করুন।"}
                    </p>
                  </div>
                )}

                {(user.account_status === "suspended" || user.account_status === "deactivated") && (
                  <div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-sm flex flex-col gap-space-md">
                    <div className="flex items-center gap-space-sm text-on-error-container">
                      <span className="material-symbols-outlined text-[28px]">pause_circle</span>
                      <h2 className="font-headline-md text-headline-md text-primary">
                        {lang === "en" ? "Account Suspended" : "অ্যাকাউন্ট স্থগিত রয়েছে"}
                      </h2>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {lang === "en"
                        ? "Your account has been temporarily placed on administrative hold. Please contact our support team to reactivate."
                        : "নিরাপত্তা অথবা প্রাতিষ্ঠানিক নীতির কারণে আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত করা হয়েছে। অ্যাকাউন্ট পুনরায় সক্রিয় করতে অ্যাডমিন দলের সাথে যোগাযোগ করুন।"}
                    </p>
                  </div>
                )}

                {/* Support Contact */}
                {whatsappUrl && (
                  <div className="bg-surface-container-low p-space-lg rounded-xl flex flex-col sm:flex-row items-center justify-between gap-space-md">
                    <div className="flex items-center gap-space-sm text-on-surface">
                      <span className="material-symbols-outlined text-[#25D366] text-[28px]">chat</span>
                      <div className="flex flex-col">
                        <span className="font-label-lg text-label-lg font-bold">
                          {lang === "en" ? "Need Direct Assistance?" : "সরাসরি সাহায্য প্রয়োজন?"}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          {lang === "en"
                            ? "Send a message to our institutional WhatsApp helpline."
                            : "আমাদের প্রাতিষ্ঠানিক WhatsApp হেল্পলাইনে বার্তা পাঠান।"}
                        </span>
                      </div>
                    </div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-space-lg py-space-sm rounded-lg bg-[#25D366] text-white font-label-md text-label-md hover:opacity-90 transition-opacity flex items-center gap-space-xs font-semibold shrink-0 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">chat</span>
                      <span>{lang === "en" ? "Get WhatsApp Support" : "WhatsApp সহায়তা নিন"}</span>
                    </a>
                  </div>
                )}
              </div>
            ) : (
              /* Non-logged in State */
              <div className="bg-surface-container-lowest p-space-xl rounded-xl shadow-md flex flex-col items-center text-center gap-space-md">
                <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[32px]">account_box</span>
                </div>
                <h2 className="font-headline-md text-headline-md text-primary">
                  {lang === "en" ? "Sign In to Your Account" : "অ্যাকাউন্টে সাইন ইন করুন"}
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
                  {lang === "en"
                    ? "Please sign in with your registered mobile and password to check your account verification and live status."
                    : "আপনার অ্যাকাউন্টের বর্তমান অনুমোদন বা সক্রিয়তার অবস্থা জানতে অনুগ্রহ করে আপনার মোবাইল ও পাসওয়ার্ড দিয়ে লগইন করুন।"}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-space-md pt-space-xs">
                  <Link
                    href="/login"
                    className="px-space-xl py-space-md rounded-lg bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors shadow-md"
                  >
                    {lang === "en" ? "Sign In" : "লগইন করুন"}
                  </Link>
                  <Link
                    href="/register"
                    className="px-space-xl py-space-md rounded-lg bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors"
                  >
                    {lang === "en" ? "Create Account" : "নতুন অ্যাকাউন্ট খুলুন"}
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
