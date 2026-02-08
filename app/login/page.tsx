import { PublicShell } from "@/components/layout/public-shell";
import { getContactSettings } from "@/lib/contact-settings";
import { getContent } from "@/lib/content/service";
import { getLang } from "@/lib/i18n/server";
import { getSession } from "@/lib/auth";
import { AdminPencilLink } from "@/components/content/admin-pencil-link";
import { LoginForm } from "./login-form";
import { AlreadyLoggedInCard } from "@/components/auth/already-logged-in-card";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getSession();
  const lang = await getLang();
  const [contact, title, subtitle] = await Promise.all([
    getContactSettings(),
    getContent("login_title", lang),
    getContent("login_subtitle", lang),
  ]);

  if (session && session.user) {
    return (
      <PublicShell contactSettings={contact} currentUser={session.user}>
        <div className="w-full pt-16 pb-20 bg-surface flex flex-col items-center justify-center">
          <div className="w-full max-w-xl mx-auto px-4 sm:px-6">
            <AlreadyLoggedInCard user={session.user} lang={lang} />
          </div>
        </div>
      </PublicShell>
    );
  }

  return (
    <PublicShell contactSettings={contact}>
      <div className="w-full pt-16 pb-20 bg-surface flex flex-col items-center justify-center">
        <div className="w-full max-w-xl mx-auto px-4 sm:px-6">
          {/* Header */}
          <div className="flex flex-col items-center text-center gap-2 mb-8">
            <div className="flex items-center gap-2 text-secondary font-semibold text-xs uppercase tracking-wider">
              <span
                className="material-symbols-outlined text-[18px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                security
              </span>
              <span>PropertyDesk Institutional Security</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-primary tracking-tight flex items-center justify-center gap-2">
              <span>{title}</span>
              <AdminPencilLink contentKey="login_title" page="auth" />
            </h1>
            <p className="text-sm text-on-surface-variant max-w-md">
              {subtitle}
              <AdminPencilLink contentKey="login_subtitle" page="auth" />
            </p>
          </div>

          <LoginForm whatsappNumber={contact.whatsapp_number} />
        </div>
      </div>
    </PublicShell>
  );
}
