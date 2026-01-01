import { getUnitLabel } from "./labels";
import type { Locale } from "./i18n/shared";

/**
 * Robust helper that converts western digits (0-9) to Bengali digits (০-৯).
 * Safely handles null, undefined, numbers, and strings.
 */
export function toBengaliDigits(input: string | number | null | undefined): string {
  if (input === null || input === undefined) return "";
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(input).replace(/[0-9]/g, (w) => bengaliDigits[+w]);
}

/**
 * South Asian digit grouping helper (e.g. 9500000 -> 95,00,000; 1500 -> 1,500)
 */
function applySouthAsianGrouping(str: string): string {
  if (str.length <= 3) return str;
  const last3 = str.slice(-3);
  const remaining = str.slice(0, -3);
  const groups: string[] = [];
  let i = remaining.length;
  while (i > 0) {
    const start = Math.max(0, i - 2);
    groups.unshift(remaining.slice(start, i));
    i = start;
  }
  return groups.join(",") + "," + last3;
}

/**
 * Formats a raw number with South Asian or standard thousands grouping.
 * Automatically converts to Bengali digits if locale === "bn".
 */
export function formatNumber(
  val: number | string | null | undefined,
  locale: string = "bn",
  options?: { useGrouping?: boolean }
): string {
  if (val === null || val === undefined || val === "") return "";
  const num = typeof val === "number" ? val : parseFloat(String(val));
  if (isNaN(num)) {
    return locale === "bn" ? toBengaliDigits(val) : String(val);
  }
  const useGrouping = options?.useGrouping !== false;
  let formatted: string;
  if (useGrouping) {
    const abs = Math.abs(num);
    const parts = abs.toString().split(".");
    const grouped = applySouthAsianGrouping(parts[0]) + (parts[1] ? `.${parts[1]}` : "");
    formatted = (num < 0 ? "-" : "") + grouped;
  } else {
    formatted = String(num);
  }
  return locale === "bn" ? toBengaliDigits(formatted) : formatted;
}

/**
 * Formats property asking price with BDT / ৳ symbol and South Asian grouping.
 * e.g. "৳ ৯৫,০০,০০০" when locale === "bn", "BDT 95,00,000" or "৳ 95,00,000" when locale === "en".
 * Returns "আলোচনা সাপেক্ষ" / "Negotiable" for zero or negative values.
 */
export function formatPrice(
  amount: number | string | null | undefined,
  locale: string = "bn",
  options?: { showSymbol?: boolean }
): string {
  if (amount === null || amount === undefined || amount === "") return "";
  const num = typeof amount === "number" ? amount : parseFloat(String(amount));
  if (isNaN(num)) return String(amount);
  if (num <= 0) {
    return locale === "bn" ? "আলোচনা সাপেক্ষ" : "Negotiable";
  }

  const isNegative = num < 0;
  const abs = Math.abs(num);
  const parts = abs.toString().split(".");
  const grouped = applySouthAsianGrouping(parts[0]) + (parts[1] ? `.${parts[1]}` : "");
  const formattedDigits = locale === "bn" ? toBengaliDigits(grouped) : grouped;
  const sign = isNegative ? "-" : "";

  if (options?.showSymbol === false) {
    return `${sign}${formattedDigits}`;
  }

  const symbol = locale === "bn" ? "৳ " : (locale === "en" ? "BDT " : "৳ ");
  return `${sign}${symbol}${formattedDigits}`;
}

/**
 * Format amount in BDT with South Asian grouping (৳ ৯৫,০০,০০০ / ৳ 95,00,000)
 */
export function formatBDT(amount: number | string | null | undefined, locale: string = "bn"): string {
  return formatPrice(amount, locale);
}

/**
 * Format amount in BDT Lakh/Crore in Bangla or English (e.g. "১.২৫ কোটি টাকা" or "৭৫ লাখ টাকা")
 */
export function formatLakhCrore(amount: number | string | null | undefined, locale: string = "bn"): string {
  if (!amount) return locale === "bn" ? "আলোচনা সাপেক্ষ" : "Negotiable";
  const num = typeof amount === "number" ? amount : parseFloat(String(amount));
  if (isNaN(num) || num <= 0) return locale === "bn" ? "আলোচনা সাপেক্ষ" : "Negotiable";

  if (num >= 10000000) {
    const crore = num / 10000000;
    const formatted = crore % 1 === 0 ? crore.toString() : crore.toFixed(2).replace(/\.?0+$/, "");
    return locale === "bn" ? `${toBengaliDigits(formatted)} কোটি টাকা` : `৳${formatted} Crore`;
  }

  if (num >= 100000) {
    const lakh = num / 100000;
    const formatted = lakh % 1 === 0 ? lakh.toString() : lakh.toFixed(2).replace(/\.?0+$/, "");
    return locale === "bn" ? `${toBengaliDigits(formatted)} লাখ টাকা` : `৳${formatted} Lakh`;
  }

  return formatBDT(num, locale);
}

export const formatTaka = formatPrice;

/**
 * Formats property size/area with proper numeral localization and unit mapping.
 * e.g. "৫ কাঠা" / "১,৫০০ বর্গফুট" in Bangla, "5 Katha" / "1,500 Sq. Ft." in English.
 */
export function formatSize(
  value: number | string | null | undefined,
  unit?: string,
  locale: string = "bn"
): string {
  if (value === null || value === undefined || value === "") return "";
  const num = typeof value === "number" ? value : parseFloat(String(value));
  let formattedNumber: string;
  if (isNaN(num)) {
    formattedNumber = String(value);
  } else {
    const abs = Math.abs(num);
    const parts = abs.toString().split(".");
    const grouped = applySouthAsianGrouping(parts[0]) + (parts[1] ? `.${parts[1]}` : "");
    formattedNumber = (num < 0 ? "-" : "") + grouped;
  }

  const localizedNumber = locale === "bn" ? toBengaliDigits(formattedNumber) : formattedNumber;
  if (!unit) return localizedNumber;
  const localizedUnit = getUnitLabel(unit, (locale === "en" ? "en" : "bn") as Locale);
  return `${localizedNumber} ${localizedUnit}`.trim();
}

/** Format area with unit, e.g. "৫ কাঠা" / "12.5 Katha" */
export function formatArea(value: number | string, unit: string, locale: string = "bn"): string {
  return formatSize(value, unit, locale);
}

/**
 * Format date as dd/MM/yyyy with locale-aware digits (e.g. ১৪/১১/২০২৬).
 */
export function formatDate(date: string | Date | number | null | undefined, locale: string = "bn"): string {
  if (!date) return "";
  const d = typeof date === "object" && date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) return locale === "bn" ? toBengaliDigits(String(date)) : String(date);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  const res = `${day}/${month}/${year}`;
  return locale === "bn" ? toBengaliDigits(res) : res;
}

/**
 * Format datetime as dd/MM/yyyy hh:mm a with locale-aware digits.
 */
export function formatDateTime(date: string | Date | number | null | undefined, locale: string = "bn"): string {
  if (!date) return "";
  const d = typeof date === "object" && date instanceof Date ? date : new Date(date);
  if (isNaN(d.getTime())) return locale === "bn" ? toBengaliDigits(String(date)) : String(date);
  const datePart = formatDate(d, locale);
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  const timeDigits = `${String(hours).padStart(2, "0")}:${minutes}`;
  const localizedTime = locale === "bn" ? toBengaliDigits(timeDigits) : timeDigits;
  return `${datePart} ${localizedTime} ${ampm}`;
}

/**
 * Generate auto label, e.g. "ফ্ল্যাট, ১,২০০ বর্গফুট, আগ্রাবাদ"
 */
export function generateAutoLabel(
  category: string,
  size: number | string,
  unit: string,
  area: string,
  locale: string = "bn"
): string {
  const formattedSize = locale === "bn" ? toBengaliDigits(size) : String(size);
  const localizedUnit = getUnitLabel(unit, (locale === "en" ? "en" : "bn") as Locale);
  return `${category}, ${formattedSize} ${localizedUnit}, ${area}`;
}
