"use client";

import React, { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLanguage } from "@/lib/i18n";
import { isPublicPath } from "@/lib/i18n/routes";
import { stripLangPrefix } from "@/lib/i18n/href";

export interface LanguageToggleProps {
  variant?: "dark" | "light" | "default";
  className?: string;
}

function LanguageToggleInner({
  variant = "default",
  className = "",
}: LanguageToggleProps) {
  const { locale, setLocale } = useLanguage();
  const router = useRouter();
  const nextPathname = usePathname() || "/";
  const searchParams = useSearchParams();

  // Search query string from searchParams or window.location
  const search = searchParams?.toString() ? `?${searchParams.toString()}` : "";

  const [mounted, setMounted] = React.useState(false);
  const [browserPath, setBrowserPath] = React.useState(nextPathname);

  React.useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      setBrowserPath(window.location.pathname);
    }
  }, [nextPathname]);

  // Determine current active path (prefer browser window.location once mounted)
  const activePath = mounted && typeof window !== "undefined" ? browserPath : nextPathname;
  const cleanPath = stripLangPrefix(activePath);
  const isPublic = isPublicPath(cleanPath);

  // Active query parameters (live from browser or searchParams)
  const activeSearch = mounted && typeof window !== "undefined" && window.location.search
    ? window.location.search
    : search;

  // Is current page English?
  // On public pages, checking if the browser URL starts with /en is the source of truth
  const isEn = isPublic
    ? (activePath === "/en" || activePath.startsWith("/en/"))
    : locale === "en";

  const bnHref = `${cleanPath}${activeSearch}`;
  const enHref = `${cleanPath === "/" ? "/en" : `/en${cleanPath}`}${activeSearch}`;

  const handlePublicSwitch = (targetLang: "bn" | "en") => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const curPath = typeof window !== "undefined" ? window.location.pathname : nextPathname;
    const curSearch = typeof window !== "undefined" ? window.location.search : activeSearch;
    const clean = stripLangPrefix(curPath);
    const targetHref = targetLang === "en"
      ? `${clean === "/" ? "/en" : `/en${clean}`}${curSearch}`
      : `${clean}${curSearch}`;

    try {
      document.cookie = `lang=${targetLang}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = targetLang;
      localStorage.setItem("propertydesk_lang", targetLang);
    } catch {
      // ignore
    }
    setLocale(targetLang);
    window.location.assign(targetHref);
  };

  const handlePrivateSwitch = (targetLang: "bn" | "en") => async () => {
    try {
      document.cookie = `lang=${targetLang}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = targetLang;
      localStorage.setItem("propertydesk_lang", targetLang);
    } catch {
      // ignore
    }
    await setLocale(targetLang);
    router.refresh();
  };

  if (variant === "dark") {
    return (
      <div
        className={`flex items-center bg-[#0F2A4A] p-0.5 rounded-full border border-[#002760] text-xs font-semibold ${className}`}
      >
        {isPublic ? (
          <>
            <a
              href={bnHref}
              hrefLang="bn"
              lang="bn"
              rel="alternate"
              onClick={handlePublicSwitch("bn")}
              className={`px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                !isEn
                  ? "bg-[#FEBB2B] text-[#6D4C00] shadow-xs font-bold"
                  : "text-[#7A92B7] hover:text-white"
              }`}
              aria-label="বাংলা সংস্করণ"
              aria-current={!isEn ? "true" : undefined}
            >
              বাংলা
            </a>
            <a
              href={enHref}
              hrefLang="en"
              lang="en"
              rel="alternate"
              onClick={handlePublicSwitch("en")}
              className={`px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                isEn
                  ? "bg-[#FEBB2B] text-[#6D4C00] shadow-xs font-bold"
                  : "text-[#7A92B7] hover:text-white"
              }`}
              aria-label="English version"
              aria-current={isEn ? "true" : undefined}
            >
              EN
            </a>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handlePrivateSwitch("bn")}
              className={`px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                !isEn
                  ? "bg-[#FEBB2B] text-[#6D4C00] shadow-xs font-bold"
                  : "text-[#7A92B7] hover:text-white"
              }`}
              aria-label="বাংলা ভাষায় পরিবর্তন করুন"
              aria-pressed={!isEn}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={handlePrivateSwitch("en")}
              className={`px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                isEn
                  ? "bg-[#FEBB2B] text-[#6D4C00] shadow-xs font-bold"
                  : "text-[#7A92B7] hover:text-white"
              }`}
              aria-label="Switch to English"
              aria-pressed={isEn}
            >
              EN
            </button>
          </>
        )}
      </div>
    );
  }

  // Light / Default variant (suitable for Topbar or Light backgrounds)
  return (
    <div
      className={`flex items-center bg-[#F4F6F9] p-0.5 rounded-full border border-[#E3E7ED] text-xs font-semibold ${className}`}
    >
      {isPublic ? (
        <>
          <a
            href={bnHref}
            hrefLang="bn"
            lang="bn"
            rel="alternate"
            onClick={handlePublicSwitch("bn")}
            className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
              !isEn
                ? "bg-[#0F2A4A] text-white shadow-xs font-bold"
                : "text-[#566171] hover:text-[#1B2430]"
            }`}
            aria-label="বাংলা সংস্করণ"
            aria-current={!isEn ? "true" : undefined}
          >
            বাংলা
          </a>
          <a
            href={enHref}
            hrefLang="en"
            lang="en"
            rel="alternate"
            onClick={handlePublicSwitch("en")}
            className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
              isEn
                ? "bg-[#0F2A4A] text-white shadow-xs font-bold"
                : "text-[#566171] hover:text-[#1B2430]"
            }`}
            aria-label="English version"
            aria-current={isEn ? "true" : undefined}
          >
            EN
          </a>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={handlePrivateSwitch("bn")}
            className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
              !isEn
                ? "bg-[#0F2A4A] text-white shadow-xs font-bold"
                : "text-[#566171] hover:text-[#1B2430]"
            }`}
            aria-label="বাংলা ভাষায় পরিবর্তন করুন"
            aria-pressed={!isEn}
          >
            বাংলা
          </button>
          <button
            type="button"
            onClick={handlePrivateSwitch("en")}
            className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
              isEn
                ? "bg-[#0F2A4A] text-white shadow-xs font-bold"
                : "text-[#566171] hover:text-[#1B2430]"
            }`}
            aria-label="Switch to English"
            aria-pressed={isEn}
          >
            EN
          </button>
        </>
      )}
    </div>
  );
}

/** Segmented Language Toggle (বাংলা / EN)
 * On PUBLIC pages: renders real <a> anchors with hrefLang, lang & rel="alternate".
 * Clicking sets cookie + navigates to genuine /en or unprefixed URL preserving query params.
 * On PRIVATE pages: renders buttons that set cookie, update client context & call router.refresh().
 */
export function LanguageToggle(props: LanguageToggleProps) {
  return (
    <Suspense
      fallback={
        <div
          className={`flex items-center p-0.5 rounded-full text-xs font-semibold ${
            props.variant === "dark"
              ? "bg-[#0F2A4A] border border-[#002760]"
              : "bg-[#F4F6F9] border border-[#E3E7ED]"
          } ${props.className || ""}`}
        >
          <span className="px-2.5 py-0.5 text-transparent select-none">EN</span>
        </div>
      }
    >
      <LanguageToggleInner {...props} />
    </Suspense>
  );
}

export default LanguageToggle;
