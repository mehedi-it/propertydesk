"use server";

import { revalidatePath } from "next/cache";
import { requireRole, isDemoUser, DEMO_READONLY_ERROR } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { processMatchJobs } from "@/lib/matching";
import { processSmsQueue } from "@/lib/sms";
import { auditLogs, settings } from "@/db/schema";

export async function adminTriggerMatchingAction(): Promise<{ ok: boolean; message: string }> {
  const admin = await requireRole("admin");
  if (isDemoUser(admin)) {
    return { ok: false, message: DEMO_READONLY_ERROR };
  }
  const db = await getDb();
  const now = Date.now();

  try {
    const result = await processMatchJobs(50, db);

    // Audit log
    await db.insert(auditLogs).values({
      id: `audit_sys_match_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "manual_match_job_trigger",
      record_type: "system_job",
      record_id: "match",
      updated_value: JSON.stringify(result),
      created_at: now,
    });

    // Update settings
    await db
      .insert(settings)
      .values({
        id: "set_cron_match_last_run",
        key: "cron_match_last_run_at",
        value: String(now),
        category: "system",
        created_at: now,
        updated_at: now,
      })
      .onConflictDoUpdate({
        target: [settings.key],
        set: { value: String(now), updated_at: now },
      });

    await db
      .insert(settings)
      .values({
        id: "set_cron_match_last_result",
        key: "cron_match_last_result",
        value: JSON.stringify({ ok: true, ...result, timestamp: now }),
        category: "system",
        created_at: now,
        updated_at: now,
      })
      .onConflictDoUpdate({
        target: [settings.key],
        set: { value: JSON.stringify({ ok: true, ...result, timestamp: now }), updated_at: now },
      });

    revalidatePath("/admin/system");
    return {
      ok: true,
      message: `ম্যাচিং প্রসেস সফল: ${result.processed} টি জব প্রসেস হয়েছে, ${result.succeeded} টি সফল হয়েছে।`,
    };
  } catch (err: any) {
    return { ok: false, message: `ম্যাচিং রান ব্যর্থ হয়েছে: ${err.message}` };
  }
}

export async function adminTriggerSmsQueueAction(): Promise<{ ok: boolean; message: string }> {
  const admin = await requireRole("admin");
  if (isDemoUser(admin)) {
    return { ok: false, message: DEMO_READONLY_ERROR };
  }
  const db = await getDb();
  const now = Date.now();

  try {
    const result = await processSmsQueue(50);

    // Audit log
    await db.insert(auditLogs).values({
      id: `audit_sys_sms_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "manual_sms_queue_trigger",
      record_type: "system_job",
      record_id: "sms",
      updated_value: JSON.stringify(result),
      created_at: now,
    });

    // Update settings
    await db
      .insert(settings)
      .values({
        id: "set_cron_sms_last_run",
        key: "cron_sms_last_run_at",
        value: String(now),
        category: "system",
        created_at: now,
        updated_at: now,
      })
      .onConflictDoUpdate({
        target: [settings.key],
        set: { value: String(now), updated_at: now },
      });

    await db
      .insert(settings)
      .values({
        id: "set_cron_sms_last_result",
        key: "cron_sms_last_result",
        value: JSON.stringify({ ok: true, ...result, timestamp: now }),
        category: "system",
        created_at: now,
        updated_at: now,
      })
      .onConflictDoUpdate({
        target: [settings.key],
        set: { value: JSON.stringify({ ok: true, ...result, timestamp: now }), updated_at: now },
      });

    revalidatePath("/admin/system");
    return {
      ok: true,
      message: `এসএমএস কিউ প্রসেস সফল: ${result.sent} টি পাঠানো হয়েছে, ${result.failed} টি ব্যর্থ হয়েছে।`,
    };
  } catch (err: any) {
    return { ok: false, message: `এসএমএস প্রসেসিং ব্যর্থ হয়েছে: ${err.message}` };
  }
}

