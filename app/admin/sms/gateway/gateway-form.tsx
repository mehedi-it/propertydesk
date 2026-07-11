"use client";

import { useLanguage } from "@/lib/i18n";
import { useState } from "react";
import { HttpGatewayConfig } from "@/lib/sms/providers/http-gateway";
import { saveSmsGatewayConfigAction, testSmsGatewayAction } from "@/lib/actions/sms-gateway";

interface Props {
  initialConfig: HttpGatewayConfig | null;
}

export function SmsGatewayForm({ initialConfig }: Props) {
  const { t, locale } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Test SMS state
  const [testNumber, setTestNumber] = useState("+8801788326333");
  const [testTesting, setTestTesting] = useState(false);
  const [testResult, setTestResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    const formData = new FormData(e.currentTarget);
    try {
      const res = await saveSmsGatewayConfigAction(formData);
      if (res.success) {
        setMessage(res.message || "সেটিংস সফলভাবে সংরক্ষিত হয়েছে।");
      } else {
        setError(res.error || "সংরক্ষণ ব্যর্থ হয়েছে");
      }
    } catch (err: any) {
      setError(err?.message || "ত্রুটি ঘটেছে");
    } finally {
      setLoading(false);
    }
  };

  const handleTestSms = async () => {
    setTestTesting(true);
    setTestResult(null);
    try {
      const res = await testSmsGatewayAction(testNumber, "PropertyDesk: এটি একটি পরীক্ষামূলক টেস্ট বার্তা।");
      setTestResult(res);
    } catch (err: any) {
      setTestResult({ ok: false, error: err?.message || "নেটওয়ার্ক ত্রুটি" });
    } finally {
      setTestTesting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {message && (
        <div className="p-4 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-sm font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px]">check_circle</span>
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-rose-50 text-rose-800 border border-rose-200 text-sm font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px]">error</span>
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex flex-col">
            <h2 className="text-lg font-bold text-slate-900">{t("dashboard_extra.extra_204")}</h2>
            <span className="text-xs text-slate-500">
              {t("dashboard_extra.extra_205")}</span>
          </div>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              name="enabled"
              value="true"
              defaultChecked={initialConfig?.enabled ?? false}
              className="w-4 h-4 rounded text-[#0F2A4A] focus:ring-0"
            />
            <span className="text-sm font-bold text-slate-800">{t("dashboard_extra.extra_206")}</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_207")}</label>
            <input
              name="provider_name"
              defaultValue={initialConfig?.provider_name || "Greenweb BD"}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#0F2A4A]"
              placeholder={t("dashboard_extra.extra_208")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_209")}</label>
            <select
              name="method"
              defaultValue={initialConfig?.method || "POST"}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold focus:outline-none focus:border-[#0F2A4A]"
            >
              <option value="POST">POST</option>
              <option value="GET">GET</option>
            </select>
          </div>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_210")}</label>
            <input
              name="url"
              required
              defaultValue={initialConfig?.url || ""}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0F2A4A]"
              placeholder="https://api.greenweb.com.bd/api.php"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_211")}</label>
            <select
              name="format"
              defaultValue={initialConfig?.format || "form"}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#0F2A4A]"
            >
              <option value="form">x-www-form-urlencoded (Standard)</option>
              <option value="query">URL Query Params</option>
              <option value="json">application/json</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_212")}</label>
            <select
              name="number_format"
              defaultValue={initialConfig?.number_format || "8801XXXXXXXXX"}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#0F2A4A]"
            >
              <option value="8801XXXXXXXXX">8801XXXXXXXXX (13 Digits)</option>
              <option value="01XXXXXXXXX">01XXXXXXXXX (11 Digits)</option>
              <option value="plus8801XXXXXXXXX">+8801XXXXXXXXX</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_213")}</label>
            <input
              name="param_api_key"
              defaultValue={initialConfig?.param_api_key || "token"}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0F2A4A]"
              placeholder={t("dashboard_extra.extra_214")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_215")}</label>
            <input
              name="api_key"
              type="password"
              defaultValue={initialConfig?.api_key_encrypted ? "••••••••" : ""}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0F2A4A]"
              placeholder={t("dashboard_extra.extra_216")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_217")}</label>
            <input
              name="param_to"
              defaultValue={initialConfig?.param_to || "to"}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0F2A4A]"
              placeholder={t("dashboard_extra.extra_218")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_219")}</label>
            <input
              name="param_message"
              defaultValue={initialConfig?.param_message || "message"}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0F2A4A]"
              placeholder={t("dashboard_extra.extra_220")}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_221")}</label>
            <input
              name="sender_id"
              defaultValue={initialConfig?.sender_id || "PropertyDesk"}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-[#0F2A4A]"
              placeholder="PropertyDesk"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_222")}</label>
            <input
              name="success_rule"
              defaultValue={initialConfig?.success_rule || "2xx"}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0F2A4A]"
              placeholder={t("dashboard_extra.extra_223")}
            />
          </div>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-700">{t("dashboard_extra.extra_224")}</label>
            <input
              name="extra_params"
              defaultValue={initialConfig?.extra_params || ""}
              className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#0F2A4A]"
              placeholder="json=1&type=unicode"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
          <button
            type="submit"
            disabled={loading}
            className="py-2.5 px-6 bg-[#0F2A4A] hover:bg-[#1B3B60] text-white font-bold text-sm rounded-xl transition-all shadow-sm flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">save</span>
            <span>{loading ? (locale === "en" ? "Saving..." : "সংরক্ষণ হচ্ছে...") : (locale === "en" ? "Save Configuration" : "কনফিগারেশন সংরক্ষণ করুন")}</span>
          </button>
        </div>
      </form>

      {/* Live Test Panel */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-4">
        <div className="flex flex-col">
          <h3 className="text-base font-bold text-slate-900">{t("dashboard_extra.extra_225")}</h3>
          <span className="text-xs text-slate-500">
            {t("dashboard_extra.extra_226")}</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <input
            value={testNumber}
            onChange={(e) => setTestNumber(e.target.value)}
            className="h-10 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono w-full sm:w-64 focus:outline-none focus:border-[#0F2A4A]"
            placeholder="+8801788326333"
          />
          <button
            type="button"
            onClick={handleTestSms}
            disabled={testTesting}
            className="h-10 px-5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">send</span>
            <span>{testTesting ? (locale === "en" ? "Sending..." : "পাঠানো হচ্ছে...") : (locale === "en" ? "Send Test SMS" : "টেস্ট এসএমএস পাঠান")}</span>
          </button>
        </div>

        {testResult && (
          <div
            className={`p-4 rounded-xl border text-xs font-mono flex flex-col gap-1 ${
              testResult.ok
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-rose-50 border-rose-200 text-rose-900"
            }`}
          >
            <div className="font-bold flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">
                {testResult.ok ? "check_circle" : "error"}
              </span>
              <span>{testResult.ok ? (locale === "en" ? "Test SMS Successful!" : "টেস্ট এসএমএস সফল!") : (locale === "en" ? "Test SMS Failed" : "টেস্ট এসএমএস ব্যর্থ হয়েছে")}</span>
            </div>
            {testResult.id && <div>Dispatch ID: {testResult.id}</div>}
            {testResult.error && <div>Error: {testResult.error}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

