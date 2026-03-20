"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "@/lib/db";
import { settings, auditLogs } from "@/db/schema";
import { eq, and, isNull } from "drizzle-orm";
import { requireRole, isDemoUser, DEMO_READONLY_ERROR } from "@/lib/auth";
import { encryptSecret } from "@/lib/crypto";
import { HttpGatewayConfig, httpGatewayProvider } from "@/lib/sms/providers/http-gateway";

export async function saveSmsGatewayConfigAction(formData: FormData) {
  const admin = await requireRole("admin");
  if (isDemoUser(admin)) {
    return { success: false, error: DEMO_READONLY_ERROR };
  }
  const db = await getDb();
  const now = Date.now();

  const provider_name = String(formData.get("provider_name") || "Custom SMS Gateway").trim();
  const method = (String(formData.get("method") || "POST").toUpperCase() === "GET" ? "GET" : "POST") as "GET" | "POST";
  const url = String(formData.get("url") || "").trim();
  const format = (String(formData.get("format") || "form").toLowerCase()) as "query" | "form" | "json";
  const param_to = String(formData.get("param_to") || "to").trim();
  const param_message = String(formData.get("param_message") || "message").trim();
  const param_sender = String(formData.get("param_sender") || "sender_id").trim();
  const sender_id = String(formData.get("sender_id") || "PropertyDesk").trim();
  const param_api_key = String(formData.get("param_api_key") || "api_key").trim();
  const rawApiKey = String(formData.get("api_key") || "").trim();
  const extra_params = String(formData.get("extra_params") || "").trim();
  const number_format = (String(formData.get("number_format") || "8801XXXXXXXXX")) as any;
  const success_rule = String(formData.get("success_rule") || "2xx").trim();
  const enabled = formData.get("enabled") === "true" || formData.get("enabled") === "on";

  // Fetch existing config to preserve encrypted key if no new key is supplied
  const existingRow = await db
    .select({ value: settings.value })
    .from(settings)
    .where(and(eq(settings.key, "sms_gateway_config"), isNull(settings.deleted_at)))
    .get();

  let api_key_encrypted = "";
  if (existingRow?.value) {
    try {
      const parsed = JSON.parse(existingRow.value) as HttpGatewayConfig;
      api_key_encrypted = parsed.api_key_encrypted || "";
    } catch {}
  }

  if (rawApiKey && rawApiKey !== "••••••••") {
    // Encrypt with AES-GCM
    api_key_encrypted = await encryptSecret(rawApiKey);
  }

  const configObj: HttpGatewayConfig = {
    provider_name,
    method,
    url,
    format,
    param_to,
    param_message,
    param_sender,
    sender_id,
    param_api_key,
    api_key_encrypted,
    extra_params,
    number_format,
    success_rule,
    enabled,
  };

  const jsonValue = JSON.stringify(configObj);

  if (existingRow) {
    await db
      .update(settings)
      .set({ value: jsonValue, updated_at: now })
      .where(eq(settings.key, "sms_gateway_config"));
  } else {
    await db.insert(settings).values({
      id: `set_gw_${now}`,
      key: "sms_gateway_config",
      value: jsonValue,
      category: "sms",
      created_at: now,
      updated_at: now,
    });
  }

  await db.insert(auditLogs).values({
    id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
    user_id: admin.id,
    action: "UPDATE_SMS_GATEWAY_CONFIG",
    record_type: "settings",
    record_id: "sms_gateway_config",
    updated_value: JSON.stringify({ provider_name, url, method, enabled }),
    created_at: now,
    updated_at: now,
  });

  revalidatePath("/admin/sms/gateway");
  revalidatePath("/admin");
  revalidatePath("/admin/system");

  return { success: true, message: "এসএমএস গেটওয়ে সেটিংস সফলভাবে সংরক্ষিত হয়েছে।" };
}

export async function testSmsGatewayAction(testMobile: string, testMsg: string) {
  const admin = await requireRole("admin");
  if (isDemoUser(admin)) {
    return { ok: false, error: DEMO_READONLY_ERROR };
  }
  if (!testMobile) {
    return { ok: false, error: "পরীক্ষামূলক মোবাইল নম্বর দিন।" };
  }
  const text = testMsg || "PropertyDesk: এটি একটি পরীক্ষামূলক টেস্ট বার্তা।";
  return await httpGatewayProvider.send(testMobile, text);
}

