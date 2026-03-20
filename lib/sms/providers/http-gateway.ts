import { SmsProvider } from "../types";
import { getDb } from "@/lib/db";
import { settings } from "@/db/schema";
import { eq, and, isNull } from "drizzle-orm";
import { decryptSecret } from "@/lib/crypto";

export interface HttpGatewayConfig {
  provider_name?: string;
  method?: "GET" | "POST";
  url?: string;
  format?: "query" | "form" | "json";
  param_to?: string;
  param_message?: string;
  param_sender?: string;
  sender_id?: string;
  param_api_key?: string;
  api_key_encrypted?: string;
  extra_params?: string; // key=value&key2=value2 or JSON
  number_format?: "8801XXXXXXXXX" | "01XXXXXXXXX" | "plus8801XXXXXXXXX";
  success_rule?: string; // string that body must contain, or "2xx"
  enabled?: boolean;
}

export async function getHttpGatewayConfig(): Promise<HttpGatewayConfig | null> {
  try {
    const db = await getDb();
    const row = await db
      .select({ value: settings.value })
      .from(settings)
      .where(and(eq(settings.key, "sms_gateway_config"), isNull(settings.deleted_at)))
      .get();

    if (!row || !row.value) return null;
    return JSON.parse(row.value) as HttpGatewayConfig;
  } catch {
    return null;
  }
}

export const httpGatewayProvider: SmsProvider = {
  name: "http_gateway",
  async send(to: string, text: string): Promise<{ ok: boolean; id?: string; error?: string }> {
    const config = await getHttpGatewayConfig();
    if (!config || !config.enabled || !config.url) {
      return { ok: false, error: "Custom HTTP SMS gateway is not configured or disabled." };
    }

    let apiKey = "";
    if (config.api_key_encrypted) {
      try {
        apiKey = await decryptSecret(config.api_key_encrypted);
      } catch (err: any) {
        return { ok: false, error: `Failed to decrypt API key: ${err?.message || "Invalid key"}` };
      }
    }

    // Format phone number
    let formattedNumber = to.replace(/\D/g, "");
    if (config.number_format === "01XXXXXXXXX") {
      if (formattedNumber.startsWith("880")) formattedNumber = formattedNumber.slice(2);
    } else if (config.number_format === "plus8801XXXXXXXXX") {
      if (!formattedNumber.startsWith("880")) formattedNumber = "88" + formattedNumber;
      formattedNumber = "+" + formattedNumber;
    } else {
      // Default: 8801XXXXXXXXX
      if (!formattedNumber.startsWith("880")) formattedNumber = "88" + formattedNumber;
    }

    const method = config.method || "POST";
    const paramTo = config.param_to || "to";
    const paramMsg = config.param_message || "message";
    const paramApiKey = config.param_api_key || "api_key";
    const paramSender = config.param_sender || "sender_id";
    const senderId = config.sender_id || "";

    // Parse extra params
    const extra: Record<string, string> = {};
    if (config.extra_params) {
      try {
        if (config.extra_params.trim().startsWith("{")) {
          Object.assign(extra, JSON.parse(config.extra_params));
        } else {
          const params = new URLSearchParams(config.extra_params);
          params.forEach((val, key) => {
            extra[key] = val;
          });
        }
      } catch {}
    }

    const payloadObj: Record<string, string> = {
      ...extra,
      [paramTo]: formattedNumber,
      [paramMsg]: text,
    };
    if (paramApiKey && apiKey) payloadObj[paramApiKey] = apiKey;
    if (paramSender && senderId) payloadObj[paramSender] = senderId;

    try {
      let reqUrl = config.url;
      const headers: Record<string, string> = {};
      let body: any = undefined;

      if (method === "GET" || config.format === "query") {
        const u = new URL(reqUrl);
        Object.entries(payloadObj).forEach(([k, v]) => u.searchParams.set(k, v));
        reqUrl = u.toString();
      } else if (config.format === "json") {
        headers["Content-Type"] = "application/json";
        body = JSON.stringify(payloadObj);
      } else {
        // default: form-urlencoded
        headers["Content-Type"] = "application/x-www-form-urlencoded";
        const formParams = new URLSearchParams();
        Object.entries(payloadObj).forEach(([k, v]) => formParams.set(k, v));
        body = formParams.toString();
      }

      const res = await fetch(reqUrl, {
        method,
        headers,
        body,
      });

      const resText = await res.text();
      const statusOk = res.ok;

      // Check success rule
      let success = statusOk;
      if (config.success_rule && config.success_rule.trim()) {
        const rule = config.success_rule.trim();
        if (rule !== "2xx") {
          success = success && resText.toLowerCase().includes(rule.toLowerCase());
        }
      }

      if (!success) {
        return {
          ok: false,
          error: `Gateway returned HTTP ${res.status}: ${resText.slice(0, 200)}`,
        };
      }

      return {
        ok: true,
        id: `gw_${Date.now()}`,
      };
    } catch (err: any) {
      return {
        ok: false,
        error: `HTTP dispatch error: ${err?.message || "Unknown network error"}`,
      };
    }
  },
};

