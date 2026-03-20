import { getDb } from "@/lib/db";
import { smsLogs, users, notifications, settings } from "@/db/schema";
import { eq, or, and, lte, isNull } from "drizzle-orm";
import { SmsProvider } from "./sms/types";
import { fakeSmsProvider } from "./sms/providers/fake";
import { bangladeshGatewayProvider } from "./sms/providers/bangladesh-gateway";
import { httpGatewayProvider, getHttpGatewayConfig } from "./sms/providers/http-gateway";
import { maskPin } from "./sms/mask";
import { getContent } from "@/lib/content/service";
import { getRegistryItem } from "@/lib/content/registry";

export { maskPin };

/**
 * Checks whether an active, working SMS gateway is configured (either env or D1 http_gateway).
 */
export async function isSmsGatewayConfigured(): Promise<boolean> {
  // Check custom HTTP gateway in D1
  try {
    const config = await getHttpGatewayConfig();
    if (config && config.enabled && config.url && config.api_key_encrypted) {
      return true;
    }
  } catch {}

  // Check env provider
  const envProvider = (process.env.SMS_PROVIDER || "").toLowerCase();
  if (
    (envProvider === "bangladesh_gateway" || envProvider === "greenweb" || envProvider === "bulksms") &&
    process.env.BD_SMS_API_KEY
  ) {
    return true;
  }

  return false;
}

/**
 * Returns the configured SMS delivery provider.
 * Reads SMS_PROVIDER from environment, default is 'fake'.
 */
export function getSmsProvider(): SmsProvider {
  const provider = (process.env.SMS_PROVIDER || "").toLowerCase();
  if (provider === "bangladesh_gateway" || provider === "greenweb" || provider === "bulksms") {
    return bangladeshGatewayProvider;
  }
  if (provider === "http_gateway" || provider === "custom") {
    return httpGatewayProvider;
  }
  return fakeSmsProvider;
}

const eventTitleMap: Record<string, string> = {
  account_created: "অ্যাকাউন্ট তৈরি",
  account_approved: "অ্যাকাউন্ট অনুমোদিত",
  account_rejected: "অ্যাকাউন্ট বাতিল",
  login_pin: "লগইন পিন",
  pin_reset: "নতুন লগইন পিন",
  property_submitted: "নতুন প্রপার্টি লিস্টিং দাখিল",
  property_approved: "প্রপার্টি অনুমোদিত",
  property_rejected: "প্রপার্টি বাতিল",
  property_correction_requested: "প্রপার্টি তথ্যে সংশোধন প্রয়োজন",
  new_buyer_requirement: "নতুন ক্রেতা রিকোয়ারমেন্ট",
  new_developer_requirement: "নতুন ডেভেলপার রিকোয়ারমেন্ট",
  new_match: "নতুন সম্ভাব্য ম্যাচ",
  match_approved: "নতুন প্রস্তাবিত ম্যাচ পাওয়া গেছে",
  visit_requested: "নতুন সাইট পরিদর্শন আবেদন",
  visit_confirmed: "সাইট পরিদর্শন নিশ্চিত হয়েছে",
  visit_rescheduled: "সাইট পরিদর্শন পুনঃনির্ধারিত হয়েছে",
  visit_completed: "সাইট পরিদর্শন সম্পন্ন",
  visit_cancelled: "সাইট পরিদর্শন বাতিল",
  offer_submitted: "নতুন অফার দাখিল",
  offer_countered: "পাল্টা অফার দাখিল",
  offer_accepted: "অফার গৃহীত",
  deal_created: "নতুন ডিল শুরু হয়েছে",
  deal_status_updated: "ডিল স্ট্যাটাস আপডেট",
};

/**
 * Formats an SMS template from the content registry with dynamic variables.
 */
export async function getSmsTextFromTemplate(
  templateKey: string,
  variables: Record<string, string>,
  lang: "bn" | "en" = "bn"
): Promise<string> {
  let template = await getContent(templateKey, lang);
  if (!template) {
    const item = getRegistryItem(templateKey);
    template = item ? (lang === "en" && item.defaultEn ? item.defaultEn : item.defaultBn) : "";
  }

  let text = template;
  for (const [varName, varVal] of Object.entries(variables)) {
    text = text.replaceAll(`{${varName}}`, varVal);
  }
  return text;
}

/**
 * Sends SMS through the configured SmsProvider adapter.
 */
export async function sendSms(
  recipient: string,
  message: string
): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const provider = getSmsProvider();
    const result = await provider.send(recipient, message);
    return {
      success: result.ok,
      id: result.id,
      error: result.error,
    };
  } catch (err: any) {
    return { success: false, error: err.message || "Failed to send SMS" };
  }
}

/**
 * Queues an SMS notification in `sms_logs` (status = "queued"),
 * creates an in-app notification in `notifications`.
 */
export async function queueSms(
  userId: string,
  event: string,
  message: string
): Promise<{ id: string; recipient: string; status: string }> {
  const db = await getDb();
  const now = Date.now();

  let recipient = userId;
  let targetUserId: string | null = null;

  if (userId.startsWith("usr_")) {
    targetUserId = userId;
    const user = await db
      .select({ id: users.id, mobile: users.mobile })
      .from(users)
      .where(eq(users.id, userId))
      .get();
    if (user?.mobile) {
      recipient = user.mobile;
    }
  } else {
    const user = await db
      .select({ id: users.id, mobile: users.mobile })
      .from(users)
      .where(eq(users.mobile, userId))
      .get();
    if (user) {
      targetUserId = user.id;
    }
  }

  const maskedMessage = maskPin(message);
  const logId = `sms_${now}_${Math.random().toString(36).substring(2, 7)}`;

  // Store in sms_logs
  await db.insert(smsLogs).values({
    id: logId,
    recipient,
    event,
    message_masked: maskedMessage,
    status: "queued",
    retry_count: 0,
    max_attempts: 3,
    created_at: now,
    updated_at: now,
  });

  // In-app notification center for every event
  if (targetUserId) {
    try {
      const notifId = `notif_${now}_${Math.random().toString(36).substring(2, 7)}`;
      const title = eventTitleMap[event] || "সিস্টেম বিজ্ঞপ্তি";
      await db.insert(notifications).values({
        id: notifId,
        user_id: targetUserId,
        event,
        title,
        body: maskedMessage,
        read_at: null,
        created_at: now,
        updated_at: now,
      });
    } catch (nErr) {
      console.error("[queueSms] Error creating notification:", nErr);
    }
  }

  // Print message to terminal for developer inspection / mock gateway (non-production only)
  if (process.env.NODE_ENV !== "production") {
    console.log("==================================================");
    console.log(`[SMS DISPATCH] Event: ${event}`);
    console.log(`[SMS DISPATCH] To: ${recipient}`);
    console.log(`[SMS DISPATCH] Message: ${maskedMessage}`);
    console.log("==================================================");
  }

  return { id: logId, recipient, status: "queued" };
}

/**
 * Processes queued and failed SMS logs in batches of 20.
 * Retries up to 3 times using backoff (1m, 5m, 30m), then marks failed.
 */
export async function processSmsQueue(batchSize = 20): Promise<{
  processed: number;
  sent: number;
  failed: number;
}> {
  const db = await getDb();
  const now = Date.now();

  const pendingSms = await db
    .select()
    .from(smsLogs)
    .where(
      and(
        or(eq(smsLogs.status, "queued"), eq(smsLogs.status, "failed")),
        lte(smsLogs.retry_count, 3),
        or(isNull(smsLogs.next_retry_at), lte(smsLogs.next_retry_at, now))
      )
    )
    .limit(batchSize)
    .all();

  let sent = 0;
  let failed = 0;

  for (const sms of pendingSms) {
    const currentAttempt = (sms.retry_count || 0) + 1;
    const res = await sendSms(sms.recipient, sms.message_masked);

    if (res.success) {
      await db
        .update(smsLogs)
        .set({
          status: "sent",
          retry_count: currentAttempt,
          sent_at: Date.now(),
          updated_at: Date.now(),
        })
        .where(eq(smsLogs.id, sms.id));
      sent++;
    } else {
      if (currentAttempt >= sms.max_attempts) {
        await db
          .update(smsLogs)
          .set({
            status: "failed",
            retry_count: currentAttempt,
            failure_reason: res.error || "Max retry attempts reached",
            updated_at: Date.now(),
          })
          .where(eq(smsLogs.id, sms.id));
        failed++;
      } else {
        const delays = [1 * 60 * 1000, 5 * 60 * 1000, 30 * 60 * 1000];
        const nextRetry = Date.now() + (delays[currentAttempt - 1] || 30 * 60 * 1000);
        await db
          .update(smsLogs)
          .set({
            status: "queued",
            retry_count: currentAttempt,
            next_retry_at: nextRetry,
            failure_reason: res.error,
            updated_at: Date.now(),
          })
          .where(eq(smsLogs.id, sms.id));
        failed++;
      }
    }
  }

  return { processed: pendingSms.length, sent, failed };
}
