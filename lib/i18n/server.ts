import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { bnMessages, enMessages, translate, type Locale } from "./shared";

export async function getLang(): Promise<Locale> {
  // 1. Request header x-lang (passed by middleware for public / and /en routes)
  try {
    const reqHeaders = await headers();
    const xLang = reqHeaders.get("x-lang");
    if (xLang === "en" || xLang === "bn") return xLang;
  } catch {
    // In static rendering or build
  }

  // 2. Cookie lang (for private/auth/dashboard areas)
  try {
    const cookieStore = await cookies();
    const val = cookieStore.get("lang")?.value;
    if (val === "en" || val === "bn") return val;
  } catch {
    // In static rendering or build
  }

  // Default fallback is Bangla
  return "bn";
}

export async function getT() {
  const lang = await getLang();
  const messages = lang === "en" ? enMessages : bnMessages;
  return (key: string, paramsOrFallback?: Record<string, any> | string, fallback?: string) =>
    translate(messages, key, paramsOrFallback, fallback, lang);
}

export async function setLanguageAction(newLang: Locale): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set("lang", newLang, {
    path: "/",
    maxAge: 31536000,
    sameSite: "lax",
    httpOnly: false,
  });
  revalidatePath("/", "layout");
}

