/**
 * Bangladesh Mobile Phone Normalizer and Validator for PropertyDesk
 *
 * Rules:
 * 1. Trim whitespace and hyphens/dashes.
 * 2. Accept only:
 *    - 01XXXXXXXXX (11 digits, starts with 01[3-9]) -> +8801XXXXXXXXX
 *    - 1XXXXXXXXX (10 digits, starts with 1[3-9]) -> +8801XXXXXXXXX
 *    - 8801XXXXXXXXX (13 digits, starts with 8801[3-9]) -> +8801XXXXXXXXX
 *    - +8801XXXXXXXXX (14 chars, starts with +8801[3-9]) -> +8801XXXXXXXXX
 * 3. Reject everything else:
 *    - Operator prefixes outside 3-9 (e.g. 012, 010, 011 are invalid)
 *    - 10 digits starting with 0 (e.g. 0171234567)
 *    - 12 or more digits
 *    - Letters or invalid symbols
 *    - Foreign country codes (e.g. +91...)
 *
 * Valid canonical format: +8801[3-9]\d{8} (total 14 characters, 10 digits after +880)
 */

export const CANONICAL_BD_MOBILE_REGEX = /^\+8801[3-9]\d{8}$/;
export const BD_PHONE_ERROR_BN = "সঠিক বাংলাদেশী মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)";

export function normalizeBdMobile(input: string | null | undefined): string | null {
  if (!input || typeof input !== "string") return null;

  // Trim spaces and dashes
  const cleaned = input.trim().replace(/[\s\-]/g, "");
  if (!cleaned) return null;

  let candidate: string;

  if (/^\+8801[3-9]\d{8}$/.test(cleaned)) {
    candidate = cleaned;
  } else if (/^8801[3-9]\d{8}$/.test(cleaned)) {
    candidate = `+${cleaned}`;
  } else if (/^01[3-9]\d{8}$/.test(cleaned)) {
    candidate = `+88${cleaned}`;
  } else if (/^1[3-9]\d{8}$/.test(cleaned)) {
    candidate = `+880${cleaned}`;
  } else {
    return null;
  }

  return CANONICAL_BD_MOBILE_REGEX.test(candidate) ? candidate : null;
}

export function isValidBdMobile(input: string | null | undefined): boolean {
  return normalizeBdMobile(input) !== null;
}

