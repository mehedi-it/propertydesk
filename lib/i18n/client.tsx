"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { bnMessages, enMessages, translate, type Locale } from "./shared";

interface LanguageContextType {
  lang: Locale;
  locale: Locale;
  setLang: (lang: Locale) => Promise<void>;
  setLocale: (locale: Locale) => Promise<void>;
  t: (key: string, paramsOrFallback?: Record<string, any> | string, fallback?: string) => string;
  messages: Record<string, any>;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "bn",
  locale: "bn",
  setLang: async () => {},
  setLocale: async () => {},
  t: (_key: string, paramsOrFallback?: Record<string, any> | string, fallback?: string) => {
    return typeof paramsOrFallback === "string" ? paramsOrFallback : fallback || "";
  },
  messages: bnMessages,
});

export function LanguageProvider({
  children,
  initialLang = "bn",
}: {
  children: React.ReactNode;
  initialLang?: Locale;
}) {
  const router = useRouter();
  const [lang, setLangState] = useState<Locale>(initialLang);

  useEffect(() => {
    setLangState(initialLang);
  }, [initialLang]);

  const setLang = async (newLang: Locale) => {
    setLangState(newLang);
    try {
      document.cookie = `lang=${newLang}; path=/; max-age=31536000; SameSite=Lax`;
      document.documentElement.lang = newLang;
      localStorage.setItem("propertydesk_lang", newLang);
    } catch {
      // ignore
    }
    router.refresh();
  };

  const messages = lang === "en" ? enMessages : bnMessages;

  const t = (key: string, paramsOrFallback?: Record<string, any> | string, fallback?: string): string => {
    return translate(messages, key, paramsOrFallback, fallback, lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        locale: lang,
        setLang,
        setLocale: setLang,
        t,
        messages,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useT() {
  const ctx = useContext(LanguageContext);
  return {
    t: ctx.t,
    lang: ctx.lang,
    setLang: ctx.setLang,
  };
}

export function useLanguage() {
  return useContext(LanguageContext);
}
