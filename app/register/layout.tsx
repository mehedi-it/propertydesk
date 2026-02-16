import type { Metadata } from "next";
import { getSession } from "@/lib/auth";
import { getLang } from "@/lib/i18n/server";
import { getContactSettings } from "@/lib/contact-settings";
import { PublicShell } from "@/components/layout/public-shell";
import { AlreadyLoggedInCard } from "@/components/auth/already-logged-in-card";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default async function Layout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (session && session.user) {
    const lang = await getLang();
    const contact = await getContactSettings();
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

  return <>{children}</>;
}
