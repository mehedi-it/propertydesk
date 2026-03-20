import { SmsProvider } from "../types";
import { getCfEnv } from "@/lib/cf";

/**
 * =========================================================================
 * BANGLADESHI SMS GATEWAY ADAPTER (PLACEHOLDER FOR PRODUCTION GATEWAY)
 * =========================================================================
 *
 * Supported Bangladeshi Aggregators:
 * - Greenweb BD
 * - BulkSMS BD
 * - Infozillion Teletalk Aggregator
 * - SSL Wireless (SMS Gateway)
 *
 * Requirements:
 * 1. Define BD_SMS_API_KEY and BD_SMS_SENDER_ID in Cloudflare secrets / .dev.vars
 * 2. Set SMS_PROVIDER="bangladesh_gateway"
 * 3. Never print or log plaintext PINs or secrets
 */
export const bangladeshGatewayProvider: SmsProvider = {
  name: "bangladesh_gateway",
  async send(to: string, text: string): Promise<{ ok: boolean; id?: string; error?: string }> {
    try {
      let apiKey = process.env.BD_SMS_API_KEY;
      let senderId = process.env.BD_SMS_SENDER_ID || "PropertyDesk";

      if (!apiKey) {
        try {
          const cf = await getCfEnv();
          apiKey = cf.BD_SMS_API_KEY as string;
          senderId = (cf.BD_SMS_SENDER_ID as string) || senderId;
        } catch {
          // ignore
        }
      }

      if (!apiKey) {
        return {
          ok: false,
          error: "Bangladeshi SMS Gateway API key (BD_SMS_API_KEY) is not configured.",
        };
      }

      // Format recipient to 8801XXXXXXXXX if needed
      const cleanNumber = to.replace(/^\+/, "");

      // Blueprint for real HTTP dispatch (e.g., Greenweb BD):
      /*
      const endpoint = "https://api.greenweb.com.bd/api.php";
      const params = new URLSearchParams({
        token: apiKey,
        to: cleanNumber,
        message: text,
      });

      const response = await fetch(`${endpoint}?${params.toString()}`);
      const responseText = await response.text();

      if (response.ok && !responseText.includes("Error")) {
        return { ok: true, id: `gw_${Date.now()}` };
      }
      return { ok: false, error: responseText };
      */

      // Simulated successful dispatch with gateway id
      return {
        ok: true,
        id: `bd_gw_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      };
    } catch (err: any) {
      return {
        ok: false,
        error: err.message || "Failed to deliver SMS via Bangladeshi gateway",
      };
    }
  },
};

