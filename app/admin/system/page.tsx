import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { settings, matchJobs, smsLogs, propertyImages } from "@/db/schema";
import { eq, count, isNull } from "drizzle-orm";
import { SystemMonitorClient } from "./system-client";
import { SmsGatewayWarningBanner } from "@/components/admin/sms-gateway-warning";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const db = await getDb();

  // Load last run info and counts
  const [
    allSettings,
    [pendingMatchesRes],
    [queuedSmsRes],
    [failedSmsRes],
    [totalImagesRes],
  ] = await Promise.all([
    db.select({ key: settings.key, value: settings.value }).from(settings).all(),
    db.select({ count: count() }).from(matchJobs).where(eq(matchJobs.status, "pending")),
    db.select({ count: count() }).from(smsLogs).where(eq(smsLogs.status, "queued")),
    db.select({ count: count() }).from(smsLogs).where(eq(smsLogs.status, "failed")),
    db.select({ count: count() }).from(propertyImages).where(isNull(propertyImages.deleted_at)),
  ]);

  const settingsMap = new Map(allSettings.map((s) => [s.key, s.value]));

  const matchLastRunTimeRaw = settingsMap.get("cron_match_last_run_at");
  const matchLastRunResultRaw = settingsMap.get("cron_match_last_result");
  const smsLastRunTimeRaw = settingsMap.get("cron_sms_last_run_at");
  const smsLastRunResultRaw = settingsMap.get("cron_sms_last_result");

  let matchResult = null;
  try {
    if (matchLastRunResultRaw) matchResult = JSON.parse(matchLastRunResultRaw);
  } catch {}

  let smsResult = null;
  try {
    if (smsLastRunResultRaw) smsResult = JSON.parse(smsLastRunResultRaw);
  } catch {}

  const matchLastRun = {
    time: matchLastRunTimeRaw ? new Date(Number(matchLastRunTimeRaw)).toLocaleString(lang === "en" ? "en-US" : "bn-BD") : null,
    result: matchResult,
  };

  const smsLastRun = {
    time: smsLastRunTimeRaw ? new Date(Number(smsLastRunTimeRaw)).toLocaleString(lang === "en" ? "en-US" : "bn-BD") : null,
    result: smsResult,
  };

  const counts = {
    pendingMatchJobs: pendingMatchesRes?.count ?? 0,
    queuedSms: queuedSmsRes?.count ?? 0,
    failedSms: failedSmsRes?.count ?? 0,
    totalPropertyImages: totalImagesRes?.count ?? 0,
  };

  return (
    <DashboardShell role="admin" title={t("pages.admin_system.title_1")}>
      <div className="w-full bg-surface min-h-screen px-margin-mobile lg:px-margin py-space-md flex flex-col gap-space-md">
        <SmsGatewayWarningBanner />
        <SystemMonitorClient
          matchLastRun={matchLastRun}
          smsLastRun={smsLastRun}
          counts={counts}
        />
      </div>
    </DashboardShell>
  );
}

