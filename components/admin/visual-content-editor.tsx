"use client";

import { useState } from "react";
import { SiteContentSettings, DEFAULT_SITE_CONTENT } from "@/lib/content-settings-types";
import { adminUpdateContentSettingsAction } from "@/lib/actions/content";

interface Props {
  initialContent: SiteContentSettings;
}

export function VisualContentEditor({ initialContent }: Props) {
  const [formData, setFormData] = useState<SiteContentSettings>(initialContent);
  const [previewTab, setPreviewTab] = useState<"hero" | "ticker" | "ctas" | "trust">("hero");
  const [activeSection, setActiveSection] = useState<"hero" | "ticker" | "ctas" | "jv" | "workflow" | "trust">("hero");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (key: keyof SiteContentSettings, val: string) => {
    setFormData((prev) => ({ ...prev, [key]: val }));
  };

  const handleResetToDefault = (key: keyof SiteContentSettings) => {
    setFormData((prev) => ({ ...prev, [key]: DEFAULT_SITE_CONTENT[key] }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSaving(true);
    setStatusMessage(null);

    try {
      const data = new FormData();
      Object.entries(formData).forEach(([k, v]) => {
        data.append(k, v);
      });
      await adminUpdateContentSettingsAction(data);
      setStatusMessage("সকল কনটেন্ট সফলভাবে ডাটাবেজে সংরক্ষিত হয়েছে এবং ওয়েবসাইটে দৃশ্যমান!");
      setTimeout(() => setStatusMessage(null), 5000);
    } catch (err: any) {
      setStatusMessage(`ত্রুটি: ${err.message || "সংরক্ষণ করা যায়নি"}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-space-lg w-full">
      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-lowest p-space-md lg:p-space-lg rounded-xl shadow-sm border border-surface-container">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">edit_note</span>
            </span>
            <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
              Visual CMS &amp; Live Copy Engine
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-primary font-bold">
            ওয়েবসাইট কনটেন্ট ও ভিজ্যুয়াল এডিটর (Visual Content Editor)
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
            হোমপেজের ব্যানার, শিরোনাম, বিবরণী, টিকার এবং আইনি ট্রাস্ট ও প্রমোশনাল নোটিশগুলো অ্যাডমিন ড্যাশবোর্ড থেকে পরিবর্তন করুন।
          </p>
        </div>

        {statusMessage && (
          <div className="px-4 py-2 rounded-lg bg-secondary-fixed/30 border border-secondary text-primary font-bold text-sm flex items-center gap-2 animate-pulse">
            <span className="material-symbols-outlined text-[18px] text-secondary">check_circle</span>
            <span>{statusMessage}</span>
          </div>
        )}
      </div>

      {/* Main split grid: Editor Form on left, Real-time Visual Preview on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
        {/* LEFT COLUMN: Section Form Fields */}
        <div className="lg:col-span-7 xl:col-span-7 bg-surface-container-lowest p-space-md lg:p-space-lg rounded-xl shadow-sm border border-surface-container flex flex-col gap-space-md">
          {/* Section Selection Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-surface-container">
            <button
              type="button"
              onClick={() => {
                setActiveSection("hero");
                setPreviewTab("hero");
              }}
              className={`px-3 py-1.5 rounded-lg font-label-md text-label-md font-semibold transition-colors flex items-center gap-1 shrink-0 ${
                activeSection === "hero" ? "bg-primary text-on-primary" : "bg-surface-container hover:bg-surface-container-high text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">featured_play_list</span>
              <span>হিরো ও ব্যানার</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveSection("ticker");
                setPreviewTab("ticker");
              }}
              className={`px-3 py-1.5 rounded-lg font-label-md text-label-md font-semibold transition-colors flex items-center gap-1 shrink-0 ${
                activeSection === "ticker" ? "bg-primary text-on-primary" : "bg-surface-container hover:bg-surface-container-high text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">show_chart</span>
              <span>টিকার ও ইনডেক্স</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveSection("ctas");
                setPreviewTab("ctas");
              }}
              className={`px-3 py-1.5 rounded-lg font-label-md text-label-md font-semibold transition-colors flex items-center gap-1 shrink-0 ${
                activeSection === "ctas" ? "bg-primary text-on-primary" : "bg-surface-container hover:bg-surface-container-high text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">call_to_action</span>
              <span>সার্ভিস ও বাটন</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveSection("jv");
                setPreviewTab("hero");
              }}
              className={`px-3 py-1.5 rounded-lg font-label-md text-label-md font-semibold transition-colors flex items-center gap-1 shrink-0 ${
                activeSection === "jv" ? "bg-primary text-on-primary" : "bg-surface-container hover:bg-surface-container-high text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">handshake</span>
              <span>জেভি ডেভেলপমেন্ট</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveSection("workflow");
                setPreviewTab("trust");
              }}
              className={`px-3 py-1.5 rounded-lg font-label-md text-label-md font-semibold transition-colors flex items-center gap-1 shrink-0 ${
                activeSection === "workflow" ? "bg-primary text-on-primary" : "bg-surface-container hover:bg-surface-container-high text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">account_tree</span>
              <span>ওয়ার্কফ্লো ধাপ</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveSection("trust");
                setPreviewTab("trust");
              }}
              className={`px-3 py-1.5 rounded-lg font-label-md text-label-md font-semibold transition-colors flex items-center gap-1 shrink-0 ${
                activeSection === "trust" ? "bg-primary text-on-primary" : "bg-surface-container hover:bg-surface-container-high text-on-surface"
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              <span>ট্রাস্ট ও আইনি ডেক</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-space-lg">
            {/* SECTION 1: HERO */}
            {activeSection === "hero" && (
              <div className="flex flex-col gap-space-md animate-fadeIn">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <label className="font-label-md text-label-md text-primary font-bold">
                      হিরো ব্যাজ টেক্সট (Hero Badge)
                    </label>
                    <button
                      type="button"
                      onClick={() => handleResetToDefault("home_hero_badge")}
                      className="text-xs text-secondary hover:underline"
                    >
                      ডিফল্ট করুন
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.home_hero_badge}
                    onChange={(e) => handleChange("home_hero_badge", e.target.value)}
                    className="w-full h-11 px-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:bg-surface-container-lowest focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <label className="font-label-md text-label-md text-primary font-bold">
                      প্রধান হিরো শিরোনাম (Main Hero Headline)
                    </label>
                    <button
                      type="button"
                      onClick={() => handleResetToDefault("home_hero_title")}
                      className="text-xs text-secondary hover:underline"
                    >
                      ডিফল্ট করুন
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.home_hero_title}
                    onChange={(e) => handleChange("home_hero_title", e.target.value)}
                    className="w-full h-11 px-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:bg-surface-container-lowest focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <label className="font-label-md text-label-md text-primary font-bold">
                      হিরো সাবটাইটেল / সারসংক্ষেপ (Hero Subtitle &amp; Value Proposition)
                    </label>
                    <button
                      type="button"
                      onClick={() => handleResetToDefault("home_hero_subtitle")}
                      className="text-xs text-secondary hover:underline"
                    >
                      ডিফল্ট করুন
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={formData.home_hero_subtitle}
                    onChange={(e) => handleChange("home_hero_subtitle", e.target.value)}
                    className="w-full p-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:bg-surface-container-lowest focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* SECTION 2: TICKER */}
            {activeSection === "ticker" && (
              <div className="flex flex-col gap-space-md animate-fadeIn">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <label className="font-label-md text-label-md text-primary font-bold">
                      টিকার টাইটেল (Ticker Title)
                    </label>
                    <button
                      type="button"
                      onClick={() => handleResetToDefault("home_ticker_title")}
                      className="text-xs text-secondary hover:underline"
                    >
                      ডিফল্ট করুন
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.home_ticker_title}
                    onChange={(e) => handleChange("home_ticker_title", e.target.value)}
                    className="w-full h-11 px-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:bg-surface-container-lowest focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <label className="font-label-md text-label-md text-primary font-bold">
                      রেগুলেটেড ডেস্ক নোটিশ (Regional Desk Notice)
                    </label>
                    <button
                      type="button"
                      onClick={() => handleResetToDefault("home_ticker_notice")}
                      className="text-xs text-secondary hover:underline"
                    >
                      ডিফল্ট করুন
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.home_ticker_notice}
                    onChange={(e) => handleChange("home_ticker_notice", e.target.value)}
                    className="w-full h-11 px-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:bg-surface-container-lowest focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between">
                    <label className="font-label-md text-label-md text-primary font-bold">
                      অডিট স্ট্যাটাস ট্যাগ (Audit Badge Tag)
                    </label>
                    <button
                      type="button"
                      onClick={() => handleResetToDefault("home_ticker_tag")}
                      className="text-xs text-secondary hover:underline"
                    >
                      ডিফল্ট করুন
                    </button>
                  </div>
                  <input
                    type="text"
                    value={formData.home_ticker_tag}
                    onChange={(e) => handleChange("home_ticker_tag", e.target.value)}
                    className="w-full h-11 px-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:bg-surface-container-lowest focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* SECTION 3: CTAS */}
            {activeSection === "ctas" && (
              <div className="flex flex-col gap-space-md animate-fadeIn">
                <div className="p-3 bg-surface-container-low rounded-lg flex flex-col gap-2">
                  <span className="font-label-sm text-label-sm font-bold text-secondary uppercase">
                    বিক্রেতা / এজেন্ট অ্যাকশন কার্ড (Seller Card)
                  </span>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-primary">কার্ড শিরোনাম</label>
                    <input
                      type="text"
                      value={formData.home_seller_title}
                      onChange={(e) => handleChange("home_seller_title", e.target.value)}
                      className="w-full h-10 px-3 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-primary">কার্ড বিবরণী</label>
                    <textarea
                      rows={2}
                      value={formData.home_seller_desc}
                      onChange={(e) => handleChange("home_seller_desc", e.target.value)}
                      className="w-full p-2 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                    />
                  </div>
                </div>

                <div className="p-3 bg-surface-container-low rounded-lg flex flex-col gap-2">
                  <span className="font-label-sm text-label-sm font-bold text-secondary uppercase">
                    ক্রেতা / রিকোয়ারমেন্ট কার্ড (Buyer Card)
                  </span>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-primary">কার্ড শিরোনাম</label>
                    <input
                      type="text"
                      value={formData.home_buyer_title}
                      onChange={(e) => handleChange("home_buyer_title", e.target.value)}
                      className="w-full h-10 px-3 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-primary">কার্ড বিবরণী</label>
                    <textarea
                      rows={2}
                      value={formData.home_buyer_desc}
                      onChange={(e) => handleChange("home_buyer_desc", e.target.value)}
                      className="w-full p-2 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 4: JV */}
            {activeSection === "jv" && (
              <div className="flex flex-col gap-space-md animate-fadeIn">
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-primary font-bold">জেভি ব্যাজ টেক্সট</label>
                  <input
                    type="text"
                    value={formData.home_jv_badge}
                    onChange={(e) => handleChange("home_jv_badge", e.target.value)}
                    className="w-full h-11 px-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-primary font-bold">জেভি সেকশন শিরোনাম</label>
                  <input
                    type="text"
                    value={formData.home_jv_title}
                    onChange={(e) => handleChange("home_jv_title", e.target.value)}
                    className="w-full h-11 px-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-primary font-bold">জেভি সেকশন বিবরণী</label>
                  <textarea
                    rows={4}
                    value={formData.home_jv_desc}
                    onChange={(e) => handleChange("home_jv_desc", e.target.value)}
                    className="w-full p-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* SECTION 5: WORKFLOW */}
            {activeSection === "workflow" && (
              <div className="flex flex-col gap-space-md animate-fadeIn">
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-primary font-bold">ওয়ার্কফ্লো মূল শিরোনাম</label>
                  <input
                    type="text"
                    value={formData.home_workflow_title}
                    onChange={(e) => handleChange("home_workflow_title", e.target.value)}
                    className="w-full h-11 px-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label-md text-label-md text-primary font-bold">ওয়ার্কফ্লো সাব-শিরোনাম</label>
                  <textarea
                    rows={3}
                    value={formData.home_workflow_desc}
                    onChange={(e) => handleChange("home_workflow_desc", e.target.value)}
                    className="w-full p-3 rounded bg-surface-container-low text-on-surface font-body-md text-body-md border border-surface-container focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* SECTION 6: TRUST */}
            {activeSection === "trust" && (
              <div className="flex flex-col gap-space-md animate-fadeIn">
                <div className="p-3 bg-surface-container-low rounded-lg flex flex-col gap-2">
                  <span className="font-label-sm text-label-sm font-bold text-primary uppercase">১. গোপনীয়তা স্তম্ভ (Privacy Pillar)</span>
                  <input
                    type="text"
                    value={formData.home_trust_privacy_title}
                    onChange={(e) => handleChange("home_trust_privacy_title", e.target.value)}
                    className="w-full h-10 px-3 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={formData.home_trust_privacy_desc}
                    onChange={(e) => handleChange("home_trust_privacy_desc", e.target.value)}
                    className="w-full p-2 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                  />
                </div>

                <div className="p-3 bg-surface-container-low rounded-lg flex flex-col gap-2">
                  <span className="font-label-sm text-label-sm font-bold text-primary uppercase">২. মালিকানা দলিল ও নামজারি অডিট (Audit Pillar)</span>
                  <input
                    type="text"
                    value={formData.home_trust_audit_title}
                    onChange={(e) => handleChange("home_trust_audit_title", e.target.value)}
                    className="w-full h-10 px-3 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={formData.home_trust_audit_desc}
                    onChange={(e) => handleChange("home_trust_audit_desc", e.target.value)}
                    className="w-full p-2 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                  />
                </div>

                <div className="p-3 bg-surface-container-low rounded-lg flex flex-col gap-2">
                  <span className="font-label-sm text-label-sm font-bold text-primary uppercase">৩. চট্টগ্রাম ডেস্ক সাপোর্ট (Support Pillar)</span>
                  <input
                    type="text"
                    value={formData.home_trust_support_title}
                    onChange={(e) => handleChange("home_trust_support_title", e.target.value)}
                    className="w-full h-10 px-3 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={formData.home_trust_support_desc}
                    onChange={(e) => handleChange("home_trust_support_desc", e.target.value)}
                    className="w-full p-2 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm border border-surface-container focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="pt-space-sm border-t border-surface-container flex items-center justify-between">
              <span className="text-xs text-on-surface-variant flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">cached</span>
                সেভ করলে স্বয়ংক্রিয় ক্যাশ ক্লিয়ার ও সাইটে রিফ্লেক্ট হবে
              </span>
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2.5 rounded bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md font-bold transition-all shadow-sm flex items-center gap-2 disabled:opacity-50"
              >
                {isSaving ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>সংরক্ষণ হচ্ছে...</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">save</span>
                    <span>কনটেন্ট পরিবর্তন সংরক্ষণ করুন</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT COLUMN: Live Visual Preview Canvas */}
        <div className="lg:col-span-5 xl:col-span-5 sticky top-24 bg-surface-container-lowest p-space-md rounded-xl shadow-sm border border-surface-container flex flex-col gap-space-md">
          <div className="flex items-center justify-between border-b border-surface-container pb-2">
            <div className="flex items-center gap-1.5 font-label-sm text-label-sm font-bold text-primary">
              <span className="material-symbols-outlined text-secondary text-[18px]">visibility</span>
              <span>রিয়েল-টাইম লাইভ প্রিভিউ (Live Preview)</span>
            </div>
            <div className="flex items-center gap-1 text-xs">
              <button
                type="button"
                onClick={() => setPreviewTab("hero")}
                className={`px-2 py-0.5 rounded font-semibold ${
                  previewTab === "hero" ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface"
                }`}
              >
                হিরো
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab("ticker")}
                className={`px-2 py-0.5 rounded font-semibold ${
                  previewTab === "ticker" ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface"
                }`}
              >
                টিকার
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab("ctas")}
                className={`px-2 py-0.5 rounded font-semibold ${
                  previewTab === "ctas" ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface"
                }`}
              >
                সার্ভিস
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab("trust")}
                className={`px-2 py-0.5 rounded font-semibold ${
                  previewTab === "trust" ? "bg-primary text-on-primary" : "bg-surface-container text-on-surface"
                }`}
              >
                ট্রাস্ট
              </button>
            </div>
          </div>

          {/* PREVIEW CONTAINER */}
          <div className="rounded-lg border border-dashed border-outline-variant p-space-md bg-surface flex flex-col gap-space-md text-left overflow-hidden">
            {previewTab === "hero" && (
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary-container text-secondary-container text-xs font-semibold w-fit">
                  <span className="material-symbols-outlined text-[12px]">verified_user</span>
                  {formData.home_hero_badge}
                </span>
                <h3 className="font-headline-sm text-headline-sm text-primary font-bold leading-snug">
                  {formData.home_hero_title}
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-4">
                  {formData.home_hero_subtitle}
                </p>
                <div className="p-3 bg-surface-container-lowest rounded shadow-xs mt-2 border border-surface-container">
                  <div className="flex items-center gap-2 text-xs font-bold text-primary">
                    <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                    <span>সক্রিয় ক্যাটাগরি ও এরিয়া সার্চ ইঞ্জিন সক্রিয়</span>
                  </div>
                </div>
              </div>
            )}

            {previewTab === "ticker" && (
              <div className="flex flex-col gap-2 bg-surface-container-high p-3 rounded">
                <div className="flex items-center justify-between text-xs font-semibold text-on-surface-variant">
                  <div className="flex items-center gap-1.5 text-primary">
                    <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse"></span>
                    <span>{formData.home_ticker_title}</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded bg-surface-container-lowest text-primary text-[11px] shadow-xs">
                    {formData.home_ticker_tag}
                  </span>
                </div>
                <div className="text-xs text-secondary font-medium">
                  {formData.home_ticker_notice}
                </div>
              </div>
            )}

            {previewTab === "ctas" && (
              <div className="flex flex-col gap-2">
                <div className="p-3 rounded bg-surface-container-lowest border border-surface-container shadow-xs">
                  <span className="text-[11px] font-bold text-secondary uppercase">বিক্রেতা ডেস্ক</span>
                  <h4 className="font-label-lg text-label-lg font-bold text-primary">{formData.home_seller_title}</h4>
                  <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-2">{formData.home_seller_desc}</p>
                </div>
                <div className="p-3 rounded bg-surface-container-lowest border border-surface-container shadow-xs">
                  <span className="text-[11px] font-bold text-primary uppercase">ক্রেতা রিকোয়ারমেন্ট</span>
                  <h4 className="font-label-lg text-label-lg font-bold text-primary">{formData.home_buyer_title}</h4>
                  <p className="text-xs text-on-surface-variant mt-0.5 line-clamp-2">{formData.home_buyer_desc}</p>
                </div>
              </div>
            )}

            {previewTab === "trust" && (
              <div className="flex flex-col gap-2">
                <div className="p-2.5 rounded bg-surface-container-lowest border border-surface-container shadow-xs">
                  <h4 className="text-xs font-bold text-primary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-secondary">privacy_tip</span>
                    <span>{formData.home_trust_privacy_title}</span>
                  </h4>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 line-clamp-2">{formData.home_trust_privacy_desc}</p>
                </div>
                <div className="p-2.5 rounded bg-surface-container-lowest border border-surface-container shadow-xs">
                  <h4 className="text-xs font-bold text-primary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-secondary">fact_check</span>
                    <span>{formData.home_trust_audit_title}</span>
                  </h4>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 line-clamp-2">{formData.home_trust_audit_desc}</p>
                </div>
                <div className="p-2.5 rounded bg-surface-container-lowest border border-surface-container shadow-xs">
                  <h4 className="text-xs font-bold text-primary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-secondary">support_agent</span>
                    <span>{formData.home_trust_support_title}</span>
                  </h4>
                  <p className="text-[11px] text-on-surface-variant mt-0.5 line-clamp-2">{formData.home_trust_support_desc}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
