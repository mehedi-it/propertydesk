"use server";

import { headers } from "next/headers";
import { count, and, gte, eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { contactMessages, notifications } from "@/db/schema";
import { z } from "zod";
import { normalizeBdMobile, BD_PHONE_ERROR_BN } from "@/lib/validators/phone";
import { verifyTurnstile } from "@/lib/turnstile";

const contactSchema = z.object({
  name: z.string().min(2, "নাম ন্যূনতম ২ অক্ষরের হতে হবে"),
  mobile: z
    .string()
    .transform((val) => normalizeBdMobile(val))
    .refine((val): val is string => val !== null, {
      message: BD_PHONE_ERROR_BN,
    }),
  email: z.string().email("সঠিক ইমেইল এড্রেস দিন").optional().or(z.literal("")),
  subject: z.string().optional(),
  message: z.string().min(10, "বার্তা ন্যূনতম ১০ অক্ষরের হতে হবে"),
});

export type ContactFormState = {
  success?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
};

export async function submitContactMessageAction(
  prevState: any,
  formData: FormData
): Promise<ContactFormState> {
  const raw = {
    name: String(formData.get("name") || ""),
    mobile: String(formData.get("mobile") || ""),
    email: formData.get("email") ? String(formData.get("email")) : undefined,
    subject: formData.get("subject") ? String(formData.get("subject")) : undefined,
    message: String(formData.get("message") || ""),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    parsed.error.issues.forEach((err: any) => {
      const field = err.path.join(".");
      fieldErrors[field] = err.message;
    });
    return { success: false, error: "ফর্ম পূরণে কিছু ভুল রয়েছে", fieldErrors };
  }

  // Get client IP address
  const headerList = await headers();
  const ipAddress =
    headerList.get("cf-connecting-ip") ||
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "127.0.0.1";

  // Bot protection check
  const turnstileToken = formData.get("cf-turnstile-response") ? String(formData.get("cf-turnstile-response")) : null;
  const turnstileCheck = await verifyTurnstile(turnstileToken, ipAddress);
  if (!turnstileCheck.success) {
    return { success: false, error: turnstileCheck.error || "বোট ভেরিফিকেশন ব্যর্থ হয়েছে" };
  }

  const db = await getDb();
  const now = Date.now();
  const oneHourAgo = now - 60 * 60 * 1000;

  // Rate limit: 5 messages per hour per IP using D1 table
  const recentMessages = await db
    .select({ count: count() })
    .from(contactMessages)
    .where(
      and(
        eq(contactMessages.ip_address, ipAddress),
        gte(contactMessages.created_at, oneHourAgo)
      )
    )
    .get();

  if ((recentMessages?.count ?? 0) >= 5) {
    return {
      success: false,
      error: "আপনি এক ঘণ্টার মধ্যে সর্বোচ্চ বার্তা সীমা (৫টি) অতিক্রম করেছেন। কিছুক্ষণ পর আবার চেষ্টা করুন।",
    };
  }

  const messageId = `msg_${now}_${Math.random().toString(36).substring(2, 7)}`;

  await db.insert(contactMessages).values({
    id: messageId,
    name: parsed.data.name,
    mobile: parsed.data.mobile,
    email: parsed.data.email || null,
    subject: parsed.data.subject || null,
    message: parsed.data.message,
    ip_address: ipAddress,
    status: "new",
    created_at: now,
    updated_at: now,
  });

  // Notify admin in notifications table
  try {
    await db.insert(notifications).values({
      id: `notif_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: "usr_admin_master",
      event: "new_contact_message",
      title: "নতুন কন্টাক্ট বার্তা এসেছে",
      body: `প্রেরক: ${parsed.data.name} (${parsed.data.mobile})। বিষয়: ${parsed.data.subject || "সাধারণ বার্তা"}।`,
      read_at: null,
      created_at: now,
      updated_at: now,
    });
  } catch (nErr) {
    console.error("[submitContactMessageAction] Error creating admin notification:", nErr);
  }

  return { success: true };
}

