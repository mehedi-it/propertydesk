import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getHttpGatewayConfig } from "@/lib/sms/providers/http-gateway";
import { SmsGatewayForm } from "./gateway-form";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const config = await getHttpGatewayConfig();

  return (
    <DashboardShell role="admin" title={t("dashboard_extra.extra_227")}>
      <div className="w-full bg-surface min-h-screen px-margin-mobile lg:px-margin py-space-md flex flex-col gap-space-lg">
        {/* Header Breadcrumbs & Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Link href="/admin" className="hover:text-primary">{t("pages.admin_agents.txt_1")}</Link>
              <span>/</span>
              <Link href="/admin/sms/settings" className="hover:text-primary">{t("dashboard_extra.extra_228")}</Link>
              <span>/</span>
              <span className="text-slate-800 font-bold">{t("dashboard_extra.extra_229")}</span>
            </div>
            <h1 className="text-2xl font-extrabold text-[#0F2A4A] tracking-tight">
              {t("dashboard_extra.extra_230")}</h1>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 ${
                config?.enabled
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  config?.enabled ? "bg-emerald-600 animate-pulse" : "bg-slate-500"
                }`}
              />
              <span>
                {lang === "en"
                  ? (config?.enabled ? "Gateway Active (Online)" : "Gateway Inactive (Offline)")
                  : (config?.enabled ? "গেটওয়ে সক্রিয় (অনলাইন)" : "গেটওয়ে নিষ্ক্রিয় (অফলাইন)")}
              </span>
            </span>
          </div>
        </div>

        {/* Configuration Form Component */}
        <SmsGatewayForm initialConfig={config} />
      </div>
    </DashboardShell>
  );
}

