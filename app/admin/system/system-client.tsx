"use client";

import { useLanguage } from "@/lib/i18n";
import { useState } from "react";
import { adminTriggerMatchingAction, adminTriggerSmsQueueAction } from "@/lib/actions/system";

interface Props {
  matchLastRun: { time: string | null; result: any };
  smsLastRun: { time: string | null; result: any };
  counts: {
    pendingMatchJobs: number;
    queuedSms: number;
    failedSms: number;
    totalPropertyImages: number;
  };
}

export function SystemMonitorClient({ matchLastRun, smsLastRun, counts }: Props) {
  const { t, locale } = useLanguage();
  const [isRunningMatch, setIsRunningMatch] = useState(false);
  const [isRunningSms, setIsRunningSms] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleRunMatch = async () => {
    setIsRunningMatch(true);
    setMessage(null);
    const res = await adminTriggerMatchingAction();
    setIsRunningMatch(false);
    setMessage({ type: res.ok ? "success" : "error", text: res.message });
  };

  const handleRunSms = async () => {
    setIsRunningSms(true);
    setMessage(null);
    const res = await adminTriggerSmsQueueAction();
    setIsRunningSms(false);
    setMessage({ type: res.ok ? "success" : "error", text: res.message });
  };

  return (
    <div className="flex flex-col gap-space-lg w-full">
      {/* Top Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-surface-container">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">memory</span>
            </span>
            <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
              Background Cron &amp; System Health Hub
            </span>
          </div>
          <h1 className="font-headline-md text-headline-md text-primary font-bold">
            {t("pages.admin_system_system_client_tsx.txt_1")}{" "}
            <span className="font-body-md text-body-md text-on-surface-variant font-normal">
              (Cron Jobs, SMS Queue &amp; Matching Engine)
            </span>
          </h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {t("pages.admin_system_system_client_tsx.txt_2")}</p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/api/health"
            target="_blank"
            className="px-3 py-1.5 rounded-lg bg-surface-container text-xs font-bold text-primary hover:bg-surface-container-high transition-colors flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>API Health Check Endpoint</span>
          </a>
        </div>
      </div>

      {message && (
        <div
          className={`p-space-md rounded-lg text-sm font-bold flex items-center gap-2 ${
            message.type === "success"
              ? "bg-secondary-fixed/30 border border-secondary text-primary"
              : "bg-error-container/40 border border-error text-error"
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">
            {message.type === "success" ? "check_circle" : "error"}
          </span>
          <span>{message.text}</span>
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
        <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-surface-container flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant text-xs font-bold uppercase tracking-wider">
            <span>{t("pages.admin_system_system_client_tsx.txt_3")}</span>
            <span className="material-symbols-outlined text-secondary text-[20px]">tune</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-primary font-numerical-data">
              {counts.pendingMatchJobs}
            </span>
            <span className="text-xs text-on-surface-variant">{t("dashboard_extra.extra_235")}</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-surface-container flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant text-xs font-bold uppercase tracking-wider">
            <span>{t("pages.admin_system_system_client_tsx.txt_5")}</span>
            <span className="material-symbols-outlined text-secondary text-[20px]">schedule_send</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-primary font-numerical-data">
              {counts.queuedSms}
            </span>
            <span className="text-xs text-on-surface-variant">{t("pages.admin_system_system_client_tsx.txt_6")}</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-surface-container flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant text-xs font-bold uppercase tracking-wider">
            <span>{t("dashboard_extra.extra_236")}</span>
            <span className="material-symbols-outlined text-error text-[20px]">error_outline</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className={`text-3xl font-extrabold font-numerical-data ${counts.failedSms > 0 ? "text-error" : "text-primary"}`}>
              {counts.failedSms}
            </span>
            <span className="text-xs text-on-surface-variant">{t("pages.admin_system_system_client_tsx.txt_8")}</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-surface-container flex flex-col justify-between">
          <div className="flex items-center justify-between text-on-surface-variant text-xs font-bold uppercase tracking-wider">
            <span>{t("dashboard_extra.extra_237")}</span>
            <span className="material-symbols-outlined text-primary text-[20px]">photo_library</span>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-primary font-numerical-data">
              {counts.totalPropertyImages}
            </span>
            <span className="text-xs text-on-surface-variant">{t("dashboard_extra.extra_238")}</span>
          </div>
        </div>
      </div>

      {/* Main Dual Job Control Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg">
        {/* Panel 1: Matching Cron Engine */}
        <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-surface-container flex flex-col justify-between gap-space-md">
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between border-b border-surface-container pb-space-sm">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">auto_awesome</span>
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                  {t("pages.admin_system_system_client_tsx.txt_match_cron")}</h2>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-surface-container font-mono text-primary font-bold">
                /api/cron/match
              </span>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed">
              {t("pages.admin_system_system_client_tsx.txt_10")}</p>

            <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant font-semibold">{t("pages.admin_system_system_client_tsx.txt_11")}</span>
                <span className="font-bold text-primary font-numerical-data">
                  {matchLastRun.time || (locale === "en" ? "Never run" : "কখনও রান হয়নি")}
                </span>
              </div>
              <div className="flex items-start justify-between gap-2 mt-1 pt-1 border-t border-surface-container">
                <span className="text-on-surface-variant font-semibold shrink-0">{t("pages.admin_system_system_client_tsx.txt_12")}</span>
                <pre className="font-mono text-[11px] text-primary truncate max-w-xs">
                  {JSON.stringify(matchLastRun.result || { status: "idle" })}
                </pre>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={isRunningMatch}
            onClick={handleRunMatch}
            className="w-full py-2.5 bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-bold text-xs rounded-lg transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[16px]">
              {isRunningMatch ? "sync" : "play_arrow"}
            </span>
            <span>{isRunningMatch ? (locale === "en" ? "Running matching..." : "ম্যাচিং রান হচ্ছে...") : (locale === "en" ? "Run Matching Now" : "এখনই ম্যাচিং চালু করুন")}</span>
          </button>
        </div>

        {/* Panel 2: SMS Dispatcher Queue */}
        <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-surface-container flex flex-col justify-between gap-space-md">
          <div className="flex flex-col gap-space-sm">
            <div className="flex items-center justify-between border-b border-surface-container pb-space-sm">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[22px]">sms</span>
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                  {t("pages.admin_system_system_client_tsx.txt_sms_queue_cron")}</h2>
              </div>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-surface-container font-mono text-primary font-bold">
                /api/cron/sms
              </span>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed">
              {t("pages.admin_system_system_client_tsx.txt_14")}</p>

            <div className="bg-surface-container-low p-space-md rounded-lg flex flex-col gap-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant font-semibold">{t("pages.admin_system_system_client_tsx.txt_11")}</span>
                <span className="font-bold text-primary font-numerical-data">
                  {smsLastRun.time || (locale === "en" ? "Never run" : "কখনও রান হয়নি")}
                </span>
              </div>
              <div className="flex items-start justify-between gap-2 mt-1 pt-1 border-t border-surface-container">
                <span className="text-on-surface-variant font-semibold shrink-0">{t("pages.admin_system_system_client_tsx.txt_12")}</span>
                <pre className="font-mono text-[11px] text-primary truncate max-w-xs">
                  {JSON.stringify(smsLastRun.result || { status: "idle" })}
                </pre>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={isRunningSms}
            onClick={handleRunSms}
            className="w-full py-2.5 bg-primary text-on-primary hover:bg-primary-container font-bold text-xs rounded-lg transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[16px]">
              {isRunningSms ? "sync" : "forward_to_inbox"}
            </span>
            <span>{isRunningSms ? (locale === "en" ? "Sending SMS..." : "এসএমএস পাঠানো হচ্ছে...") : (locale === "en" ? "Process SMS Queue Now" : "এখনই এসএমএস কিউ প্রসেস করুন")}</span>
          </button>
        </div>
      </div>

      {/* Panel 3: Images & Cloudinary Storage Optimization */}
      <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-surface-container flex flex-col justify-between gap-space-md">
        <div className="flex flex-col gap-space-sm">
          <div className="flex items-center justify-between border-b border-surface-container pb-space-sm flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[22px]">cloud_done</span>
              <h2 className="font-headline-sm text-headline-sm text-primary font-bold">
                {t("dashboard_extra.extra_239")}</h2>
            </div>
            <a
              href="/admin/media"
              className="text-xs px-3 py-1.5 rounded-lg bg-primary text-on-primary hover:bg-primary-container font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <span className="material-symbols-outlined text-[16px]">photo_library</span>
              <span>{t("dashboard_extra.extra_240")}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3 bg-surface-container-low rounded-lg text-xs">
              <span className="text-on-surface-variant block mb-1 font-semibold">{t("dashboard_extra.extra_241")}</span>
              <span className="text-2xl font-extrabold text-primary font-numerical-data">
                {counts.totalPropertyImages} <span className="text-xs font-normal">{t("pages.admin_approvals.txt_9")}</span>
              </span>
            </div>
            <div className="p-3 bg-surface-container-low rounded-lg text-xs">
              <span className="text-on-surface-variant block mb-1 font-semibold">{t("dashboard_extra.extra_242")}</span>
              <span className="text-2xl font-extrabold text-secondary font-numerical-data">
                25 <span className="text-xs font-normal">Credits / Month</span>
              </span>
            </div>
            <div className="p-3 bg-surface-container-low rounded-lg text-xs">
              <span className="text-on-surface-variant block mb-1 font-semibold">{t("dashboard_extra.extra_243")}</span>
              <span className="text-xs font-bold text-emerald-600 block mt-1 flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                Canvas 1600px + WebP 0.82
              </span>
            </div>
          </div>

          <div className="p-3 bg-surface-container-low rounded-lg text-xs text-on-surface-variant space-y-1.5 leading-relaxed">
            <p>
              <strong className="text-on-surface">{t("dashboard_extra.extra_244")}</strong> {t("dashboard_extra.extra_245")}</p>
            <p>
              {t("dashboard_extra.extra_246")}<strong>{t("dashboard_extra.extra_247")}</strong> {t("dashboard_extra.extra_248")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

