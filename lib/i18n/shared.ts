import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";
import { getRegistryItem } from "@/lib/content/registry";

export type Locale = "bn" | "en";

export { bnMessages, enMessages };

function lookupKey(messages: Record<string, any>, key: string): string | undefined {
  if (!messages || !key) return undefined;
  let value: any = messages[key];
  if (value === undefined && key.includes(".")) {
    const parts = key.split(".");
    let curr: any = messages;
    for (const p of parts) {
      if (curr && typeof curr === "object" && p in curr) {
        curr = curr[p];
      } else {
        curr = undefined;
        break;
      }
    }
    value = curr;
  }
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

/**
 * Universal translation helper supporting flat or nested keys with {placeholders}.
 * Fallback order:
 * 1. Requested language value (messages)
 * 2. Other language's value (enMessages <-> bnMessages)
 * 3. Registry default (defaultEn / defaultBn from CONTENT_REGISTRY)
 * 4. Explicit fallback (if provided)
 * 5. Empty string "" (NEVER renders raw key or "key: <name>")
 */
export function translate(
  messages: Record<string, any>,
  key: string,
  paramsOrFallback?: Record<string, any> | string,
  explicitFallback?: string,
  lang?: Locale
): string {
  if (!key) return "";

  const params: Record<string, any> | undefined =
    typeof paramsOrFallback === "object" && paramsOrFallback !== null ? paramsOrFallback : undefined;
  const fallback: string | undefined =
    typeof paramsOrFallback === "string" ? paramsOrFallback : explicitFallback;

  // Determine active language
  const activeLang: Locale = lang || (messages === enMessages ? "en" : "bn");
  const otherMessages = activeLang === "en" ? bnMessages : enMessages;

  // 1. Requested language
  let value: string | undefined = lookupKey(messages, key);

  // 2. Other language's value
  if (value === undefined) {
    value = lookupKey(otherMessages, key);
  }

  // 3. Registry default
  if (value === undefined) {
    const regItem = getRegistryItem(key);
    if (regItem) {
      value = activeLang === "en"
        ? (regItem.defaultEn || regItem.defaultBn)
        : (regItem.defaultBn || regItem.defaultEn);
    }
  }

  // 4. Explicit fallback (if passed)
  if (value === undefined && fallback !== undefined && fallback !== "") {
    value = fallback;
  }

  // 5. Final fallback to empty string and dev warning
  if (value === undefined) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[i18n] Missing translation key: "${key}" (lang: ${activeLang})`);
    }
    value = "";
  }

  if (params && typeof value === "string") {
    for (const [k, v] of Object.entries(params)) {
      value = value.replaceAll(`{${k}}`, String(v));
    }
  }

  return value;
}

/**
 * Converts western digits (0-9) to Bengali digits (০-৯).
 */
export function toBengaliDigits(input: string | number | null | undefined): string {
  if (input === null || input === undefined) return "";
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(input).replace(/[0-9]/g, (w) => bengaliDigits[+w]);
}

/**
 * Format digits: English digits for 'en', Bangla digits for 'bn'.
 */
export function formatNumber(val: number | string, lang: Locale = "bn"): string {
  if (val === null || val === undefined) return "";
  const s = String(val);
  if (lang === "en") return s;
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return s.replace(/[0-9]/g, (d) => bnDigits[Number(d)]);
}

/**
 * Format dates as dd/mm/yyyy with locale-aware digits.
 */
export function formatDate(val: number | Date | string, lang: Locale = "bn"): string {
  if (!val) return "";
  const d = new Date(val);
  if (isNaN(d.getTime())) return String(val);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  const formatted = `${day}/${month}/${year}`;
  return formatNumber(formatted, lang);
}

/**
 * Returns true if the string contains any Unicode Bengali characters.
 */
export function containsBangla(str: string | null | undefined): boolean {
  if (!str) return false;
  return /[\u0980-\u09FF]/.test(str);
}

