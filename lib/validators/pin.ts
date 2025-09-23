/**
 * PropertyDesk PIN Validation Rules
 * Exactly 6 characters: uppercase letters (A-Z), digits (0-9), and special characters (@, #, $)
 */

export const PIN_REGEX = /^[A-Z0-9@#$]{6}$/;

export const PIN_ERROR_BN =
  "পাসওয়ার্ড অবশ্যই ৬ অক্ষরের হতে হবে (বড় হাতের ইংরেজি বর্ণ, সংখ্যা অথবা @, #, $)";

export const PIN_ERROR_EN =
  "Password must be exactly 6 characters (uppercase letters, numbers, or @, #, $)";

export function normalizePin(input: string | null | undefined): string {
  if (!input || typeof input !== "string") return "";
  return input.trim().toUpperCase();
}

export function isValidPin(input: string | null | undefined): boolean {
  if (!input || typeof input !== "string") return false;
  return PIN_REGEX.test(input);
}
