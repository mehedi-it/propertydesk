import { normalizeBdMobile } from "@/lib/validators/phone";
import { getSetting } from "@/lib/settings";

/**
 * Builds a WhatsApp URL: https://wa.me/<number without +>?text=<encoded message>
 * @param number Bangladeshi mobile number (raw or canonical)
 * @param message Bangla message text to pre-fill
 */
export function buildWhatsAppLink(number: string, message?: string): string {
  if (!number) return "";
  const normalized = normalizeBdMobile(number) || number;
  const digitsOnly = normalized.replace(/\D/g, "");
  if (!digitsOnly) return "";
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digitsOnly}${query}`;
}

/**
 * Retrieves the configured WhatsApp number from settings and generates a WhatsApp URL.
 * Returns empty string if number is not set.
 */
export async function getWhatsAppLink(message?: string): Promise<string> {
  const num =
    (await getSetting("whatsapp_number")) ||
    (await getSetting("site_whatsapp_number")) ||
    (await getSetting("phone")) ||
    (await getSetting("site_contact_phone")) ||
    "";
  if (!num) return "";
  return buildWhatsAppLink(num, message);
}

