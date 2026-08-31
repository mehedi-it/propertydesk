import { NextRequest, NextResponse } from "next/server";
import { processSmsQueue } from "@/lib/sms";
import { getDb } from "@/lib/db";
import { settings } from "@/db/schema";

export const dynamic = "force-dynamic";

async function recordRun(result: any, isError = false) {
  try {
    const db = await getDb();
    const now = Date.now();
    await db
      .insert(settings)
      .values({
        id: "set_cron_sms_last_run",
        key: "cron_sms_last_run_at",
        value: String(now),
        category: "system",
        description: "Last run timestamp for cron SMS processing",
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
        value: JSON.stringify({ ok: !isError, ...result, timestamp: now }),
        category: "system",
        description: "Last run outcome for cron SMS processing",
        created_at: now,
        updated_at: now,
      })
      .onConflictDoUpdate({
        target: [settings.key],
        set: { value: JSON.stringify({ ok: !isError, ...result, timestamp: now }), updated_at: now },
      });
  } catch {
    // Ignore settings record errors in cron
  }
}

export async function GET(request: NextRequest) {
  const authHeader =
    request.headers.get("x-cron-secret") ||
    request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");

  const expectedSecret = process.env.CRON_SECRET;
  if (!expectedSecret || !authHeader || authHeader !== expectedSecret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await processSmsQueue(20);
    await recordRun(result, false);

    return NextResponse.json({
      success: true,
      timestamp: Date.now(),
      ...result,
    });
  } catch (error: any) {
    await recordRun({ error: error?.message }, true);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Internal error during cron sms processing",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  return GET(request);
}
