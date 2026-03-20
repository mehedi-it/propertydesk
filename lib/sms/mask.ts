/**
 * Masks PINs or credentials in text before saving to database logs, audit logs, or notifications.
 * Replaces any 6-character PIN format ([A-Z0-9@#$]{6}) with a safe placeholder.
 */
export function maskPin(text: string): string {
  if (!text) return "";
  return text
    // Match PIN following Bangla or English labels
    .replace(/(পিন\s*[:ঃ]?\s*)([A-Z0-9@#$]{6})/gi, "$1******")
    .replace(/(PIN\s*[:ঃ]?\s*)([A-Z0-9@#$]{6})/gi, "$1******")
    // Match 6-digit numeric sequences
    .replace(/\b\d{6}\b/g, "******")
    // Match 6-char tokens containing uppercase letters or symbols
    .replace(/\b(?=[A-Z0-9@#$]{6}\b)(?=.*[A-Z@#$])[A-Z0-9@#$]{6}\b/g, "******");
}

