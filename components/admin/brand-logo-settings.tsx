"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { Icon } from "@/components/ui";
import { MediaSelector, type MediaItem } from "@/components/common/media-selector";

interface BrandLogoSettingsProps {
  initialSettings?: Record<string, string>;
}

type LogoSlot = "header" | "footer" | "dashboard" | "favicon";

interface LogoCardProps {
  slot: LogoSlot;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  specsBn: string;
  specsEn: string;
  bgDark?: boolean;
}

export function BrandLogoSettings({ initialSettings }: BrandLogoSettingsProps) {
  const { locale } = useLanguage();
  const isBn = locale === "bn";

  // Timestamps for cache-busting live previews
  const [timestamps, setTimestamps] = useState<Record<string, number>>({
    header: Date.now(),
    footer: Date.now(),
    dashboard: Date.now(),
    favicon: Date.now(),
  });

  const [loadingSlot, setLoadingSlot] = useState<string | null>(null);
  const [activeMediaSlot, setActiveMediaSlot] = useState<LogoSlot | null>(null);
  const [feedback, setFeedback] = useState<{ slot: string; type: "success" | "error"; message: string } | null>(null);

  // Text Branding State
  const [siteTitleBn, setSiteTitleBn] = useState(initialSettings?.site_title_bn || "প্রপার্টিডেস্ক");
  const [siteTitleEn, setSiteTitleEn] = useState(initialSettings?.site_title_en || "PropertyDesk");
  const [siteTaglineBn, setSiteTaglineBn] = useState(
    initialSettings?.site_tagline_bn || "চট্টগ্রাম প্রাতিষ্ঠানিক রিয়েল এস্টেট প্ল্যাটফর্ম"
  );
  const [siteTaglineEn, setSiteTaglineEn] = useState(
    initialSettings?.site_tagline_en || "Chattogram Real Estate Exchange"
  );
  const [savingText, setSavingText] = useState(false);
  const [textFeedback, setTextFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const handleSelectFromMedia = async (slot: LogoSlot, selected: MediaItem[]) => {
    const item = selected[0];
    if (!item) return;

    setLoadingSlot(`${slot}-upload`);
    setFeedback(null);

    try {
      const formData = new FormData();
      formData.append("slot", slot);
      formData.append("action", "select_media");
      formData.append("media_id", item.id);
      formData.append("public_id", item.public_id);

      const res = await fetch("/api/admin/site-logo", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Update failed");
      }

      setTimestamps((prev) => ({ ...prev, [slot]: Date.now() }));
      setFeedback({
        slot,
        type: "success",
        message: isBn
          ? `${slot.toUpperCase()} সফলভাবে মিডিয়া লাইব্রেরি থেকে পরিবর্তন করা হয়েছে!`
          : `${slot.toUpperCase()} mark successfully updated from Media Library!`,
      });
    } catch (err: any) {
      setFeedback({
        slot,
        type: "error",
        message: err?.message || (isBn ? "আপডেট ব্যর্থ হয়েছে।" : "Update failed."),
      });
    } finally {
      setLoadingSlot(null);
    }
  };

  const handleReset = async (slot: LogoSlot) => {
    setLoadingSlot(`${slot}-reset`);
    setFeedback(null);

    try {
      const formData = new FormData();
      formData.append("slot", slot);
      formData.append("action", "reset");

      const res = await fetch("/api/admin/site-logo", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Reset failed");
      }

      setTimestamps((prev) => ({ ...prev, [slot]: Date.now() }));
      setFeedback({
        slot,
        type: "success",
        message: isBn
          ? `${slot.toUpperCase()} সফলভাবে ডিফল্ট অবস্থায় ফিরিয়ে আনা হয়েছে!`
          : `${slot.toUpperCase()} mark reset to default system brand!`,
      });
    } catch (err: any) {
      setFeedback({
        slot,
        type: "error",
        message: err?.message || (isBn ? "রিসেট ব্যর্থ হয়েছে।" : "Reset failed."),
      });
    } finally {
      setLoadingSlot(null);
    }
  };

  const handleSaveTextBranding = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingText(true);
    setTextFeedback(null);

    try {
      const formData = new FormData();
      formData.append("action", "save_branding");
      formData.append("site_title_bn", siteTitleBn);
      formData.append("site_title_en", siteTitleEn);
      formData.append("site_tagline_bn", siteTaglineBn);
      formData.append("site_tagline_en", siteTaglineEn);

      const res = await fetch("/api/admin/site-logo", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to save site title and tagline");
      }

      setTextFeedback({
        type: "success",
        message: isBn
          ? "সাইট শিরোনাম ও ট্যাগলাইন সফলভাবে সংরক্ষিত ও প্রকাশিত হয়েছে!"
          : "Site title and tagline successfully saved and published!",
      });
    } catch (err: any) {
      setTextFeedback({
        type: "error",
        message: err?.message || (isBn ? "সংরক্ষণ করা যায়নি।" : "Failed to save branding texts."),
      });
    } finally {
      setSavingText(false);
    }
  };

  const renderLogoCard = ({
    slot,
    titleBn,
    titleEn,
    descBn,
    descEn,
    specsBn,
    specsEn,
    bgDark = false,
  }: LogoCardProps) => {
    const isUploading = loadingSlot === `${slot}-upload`;
    const isResetting = loadingSlot === `${slot}-reset`;
    const currentTs = timestamps[slot] || Date.now();
    const logoUrl = `/api/site-logo/${slot}?t=${currentTs}`;

    return (
      <div
        key={slot}
        className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 flex flex-col justify-between shadow-xs gap-5"
      >
        <div className="space-y-4">
          {/* Card Header */}
          <div className="flex items-center justify-between gap-2 border-b border-outline-variant/40 pb-3">
            <div>
              <h3 className="font-bold text-on-surface text-base">
                {isBn ? titleBn : titleEn}
              </h3>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {isBn ? descBn : descEn}
              </p>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-primary/10 text-primary">
              {slot}
            </span>
          </div>

          {/* Preview Container */}
          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-on-surface-variant block">
              {isBn ? "লাইভ প্রিভিউ (বর্তমান ফাইল)" : "Live Preview (Active Mark)"}
            </span>
            <div
              className={`rounded-xl p-4 flex items-center justify-center min-h-[90px] border transition-colors ${
                bgDark
                  ? "bg-[#0F2A4A] border-[#00152F]"
                  : "bg-white border-slate-200"
              }`}
            >
              <img
                src={logoUrl}
                alt={`${slot} mark`}
                className={
                  slot === "favicon"
                    ? "h-9 w-9 object-contain"
                    : "h-10 w-auto max-w-full object-contain"
                }
                key={currentTs}
              />
            </div>
          </div>

          {/* Specs note */}
          <p className="text-[11px] text-on-surface-variant flex items-center gap-1">
            <Icon name="info" className="text-[14px] text-secondary shrink-0" />
            <span>{isBn ? specsBn : specsEn}</span>
          </p>

          {/* Feedback message for this slot */}
          {feedback && feedback.slot === slot && (
            <div
              className={`text-xs p-3 rounded-lg border font-medium flex items-center gap-2 ${
                feedback.type === "success"
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-rose-50 text-rose-800 border-rose-200"
              }`}
            >
              <Icon
                name={feedback.type === "success" ? "check_circle" : "error"}
                className="text-[16px] shrink-0"
              />
              <span>{feedback.message}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-2 pt-2 border-t border-outline-variant/40">
          <button
            type="button"
            disabled={isUploading || isResetting}
            onClick={() => setActiveMediaSlot(slot)}
            className="w-full sm:flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-primary text-on-primary hover:bg-primary/90 font-bold text-xs transition-colors cursor-pointer text-center disabled:opacity-50"
          >
            <Icon name={isUploading ? "hourglass_empty" : "perm_media"} className="text-[16px]" />
            <span>
              {isUploading
                ? isBn
                  ? "আপডেট হচ্ছে..."
                  : "Updating..."
                : isBn
                ? slot === "favicon"
                  ? "আইকন পরিবর্তন করুন"
                  : "লোগো পরিবর্তন করুন"
                : slot === "favicon"
                ? "Edit Icon"
                : "Edit Logo"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleReset(slot)}
            disabled={isUploading || isResetting}
            className="w-full sm:w-auto flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl border border-outline-variant text-on-surface-variant hover:bg-surface-container font-semibold text-xs transition-colors cursor-pointer disabled:opacity-50"
          >
            <Icon name="refresh" className="text-[15px]" />
            <span>
              {isResetting
                ? isBn
                  ? "রিসেট হচ্ছে..."
                  : "Resetting..."
                : isBn
                ? "ডিফল্ট ফিরিয়ে আনুন"
                : "Reset to Default"}
            </span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Intro Banner */}
      <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant/60 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Icon name="branding_watermark" className="text-[24px]" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-on-surface">
              {isBn ? "লোগো, ফেভিকন ও সাইট ব্র্যান্ডিং" : "Brand, Logo & Favicon Management"}
            </h2>
            <p className="text-xs text-on-surface-variant max-w-2xl mt-0.5">
              {isBn
                ? "ওয়েবসাইটের হেডার লোগো, ডার্ক নেভি ফুটার লোগো, ড্যাশবোর্ড সাইডবার, ব্রাউজার ফেভিকন এবং দ্বিভাষিক সাইট শিরোনাম ও ট্যাগলাইন পরিচালনা করুন। সমস্ত ব্র্যান্ড মিডিয়া ক্লাউডিনারি CDN এর মাধ্যমে ক্যাশড অবস্থায় পরিবেশিত হয়।"
                : "Manage public header logo, dark navy footer logo, dashboard sidebar mark, browser favicon, and bilingual site titles & taglines. All brand assets are served via high-speed Cloudinary CDN with automated edge caching."}
            </p>
          </div>
        </div>

        <div className="text-right shrink-0">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span>Cloudinary CDN: Active</span>
          </span>
        </div>
      </div>

      {/* Bilingual Site Title & Tagline Manager Card */}
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/60 p-6 shadow-xs flex flex-col gap-5">
        <div className="flex items-center justify-between border-b border-outline-variant/40 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-5 bg-primary rounded-full" />
            <h3 className="font-bold text-on-surface text-base">
              {isBn ? "সাইট শিরোনাম ও ট্যাগলাইন (Bilingual Title & Tagline)" : "Site Title & Tagline (Bilingual)"}
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-secondary bg-secondary/10 px-2.5 py-0.5 rounded-full">
            SEO & Social Graph
          </span>
        </div>

        <form onSubmit={handleSaveTextBranding} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Bangla Inputs */}
            <div className="space-y-4 bg-surface-container-low/40 p-4 rounded-xl border border-outline-variant/40">
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <span className="px-1.5 py-0.5 bg-primary/10 rounded text-xs">BN</span>
                <span>{isBn ? "বাংলা সংস্করণ (Bangla)" : "Bangla Version"}</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">
                  {isBn ? "সাইট শিরোনাম (Site Title)" : "Site Title (Bangla)"}
                </label>
                <input
                  type="text"
                  value={siteTitleBn}
                  onChange={(e) => setSiteTitleBn(e.target.value)}
                  placeholder="প্রপার্টিডেস্ক"
                  className="w-full px-3 py-2 text-sm bg-white border border-outline-variant rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                />
                <p className="text-[11px] text-on-surface-variant mt-1">
                  {isBn ? "ডিফল্ট: প্রপার্টিডেস্ক" : "Default: প্রপার্টিডেস্ক"}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">
                  {isBn ? "সাইট ট্যাগলাইন (Site Tagline / Slogan)" : "Site Tagline / Slogan (Bangla)"}
                </label>
                <input
                  type="text"
                  value={siteTaglineBn}
                  onChange={(e) => setSiteTaglineBn(e.target.value)}
                  placeholder="চট্টগ্রাম প্রাতিষ্ঠানিক রিয়েল এস্টেট প্ল্যাটফর্ম"
                  className="w-full px-3 py-2 text-sm bg-white border border-outline-variant rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                />
                <p className="text-[11px] text-on-surface-variant mt-1">
                  {isBn
                    ? "ডিফল্ট: চট্টগ্রাম প্রাতিষ্ঠানিক রিয়েল এস্টেট প্ল্যাটফর্ম"
                    : "Default: চট্টগ্রাম প্রাতিষ্ঠানিক রিয়েল এস্টেট প্ল্যাটফর্ম"}
                </p>
              </div>
            </div>

            {/* English Inputs */}
            <div className="space-y-4 bg-surface-container-low/40 p-4 rounded-xl border border-outline-variant/40">
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <span className="px-1.5 py-0.5 bg-primary/10 rounded text-xs">EN</span>
                <span>{isBn ? "ইংরেজি সংস্করণ (English)" : "English Version"}</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">
                  {isBn ? "সাইট শিরোনাম (Site Title)" : "Site Title (English)"}
                </label>
                <input
                  type="text"
                  value={siteTitleEn}
                  onChange={(e) => setSiteTitleEn(e.target.value)}
                  placeholder="PropertyDesk"
                  className="w-full px-3 py-2 text-sm bg-white border border-outline-variant rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                />
                <p className="text-[11px] text-on-surface-variant mt-1">
                  {isBn ? "ডিফল্ট: PropertyDesk" : "Default: PropertyDesk"}
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-on-surface mb-1">
                  {isBn ? "সাইট ট্যাগলাইন (Site Tagline / Slogan)" : "Site Tagline / Slogan (English)"}
                </label>
                <input
                  type="text"
                  value={siteTaglineEn}
                  onChange={(e) => setSiteTaglineEn(e.target.value)}
                  placeholder="Chattogram Real Estate Exchange"
                  className="w-full px-3 py-2 text-sm bg-white border border-outline-variant rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  required
                />
                <p className="text-[11px] text-on-surface-variant mt-1">
                  {isBn
                    ? "ডিফল্ট: Chattogram Real Estate Exchange"
                    : "Default: Chattogram Real Estate Exchange"}
                </p>
              </div>
            </div>
          </div>

          {/* Live Preview Box */}
          <div className="bg-[#00152F] text-white p-4 rounded-xl border border-[#0F2A4A] space-y-2">
            <span className="text-[11px] uppercase tracking-wider text-[#FEBB2B] font-bold block">
              {isBn ? "সার্চ ইঞ্জিন ও ব্রাউজার ট্যাব প্রিভিউ" : "Search Engine & Browser Tab Live Preview"}
            </span>
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-[#7A92B7] w-12 shrink-0">BN Tab:</span>
                <span className="text-[#FEBB2B] font-semibold truncate">
                  {siteTitleBn || "প্রপার্টিডেস্ক"} — {siteTaglineBn || "চট্টগ্রাম প্রাতিষ্ঠানিক রিয়েল এস্টেট প্ল্যাটফর্ম"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#7A92B7] w-12 shrink-0">EN Tab:</span>
                <span className="text-white font-semibold truncate">
                  {siteTitleEn || "PropertyDesk"} — {siteTaglineEn || "Chattogram Real Estate Exchange"}
                </span>
              </div>
            </div>
          </div>

          {textFeedback && (
            <div
              className={`text-xs p-3 rounded-lg border font-medium flex items-center gap-2 ${
                textFeedback.type === "success"
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-rose-50 text-rose-800 border-rose-200"
              }`}
            >
              <Icon
                name={textFeedback.type === "success" ? "check_circle" : "error"}
                className="text-[16px] shrink-0"
              />
              <span>{textFeedback.message}</span>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={savingText}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary/90 font-bold text-xs transition-colors shadow-xs disabled:opacity-50 cursor-pointer"
            >
              <Icon name={savingText ? "hourglass_empty" : "save"} className="text-[18px]" />
              <span>
                {savingText
                  ? isBn
                    ? "সংরক্ষণ হচ্ছে..."
                    : "Saving..."
                  : isBn
                  ? "সাইট শিরোনাম ও ট্যাগলাইন সংরক্ষণ করুন"
                  : "Save Site Title & Taglines"}
              </span>
            </button>
          </div>
        </form>
      </div>

      {/* Grid of 4 Mark Cards (Header, Footer, Dashboard, Favicon) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {renderLogoCard({
          slot: "header",
          titleBn: "হেডার লোগো",
          titleEn: "Header Logo",
          descBn: "পাবলিক ওয়েবসাইটের মূল হেডার নেভিগেশন",
          descEn: "Public portal top navigation bar",
          specsBn: "সুপারিশ: পিএনজি / এসভিজি / ওয়েবপি, উচ্চতা ~৪০ পিক্সেল, ট্রান্সপারেন্ট",
          specsEn: "Recommended: PNG/SVG/WebP, height ~40px, transparent background",
          bgDark: false,
        })}

        {renderLogoCard({
          slot: "footer",
          titleBn: "ফুটার লোগো",
          titleEn: "Footer Logo",
          descBn: "পাবলিক ওয়েবসাইটের ডার্ক নেভি ফুটার সেকশন",
          descEn: "Public portal dark navy footer section",
          specsBn: "সুপারিশ: ডার্ক ব্যাকগ্রাউন্ডের জন্য লাইট/সাদা ভ্যারিয়েন্ট",
          specsEn: "Recommended: Light/white variant suited for dark navy backgrounds",
          bgDark: true,
        })}

        {renderLogoCard({
          slot: "dashboard",
          titleBn: "ড্যাশবোর্ড লোগো",
          titleEn: "Dashboard Logo",
          descBn: "সকল রোল ড্যাশবোর্ড সাইডবার নেভিগেশন",
          descEn: "All role dashboard sidebar navigation header",
          specsBn: "সুপারিশ: কমপ্যাক্ট অনুভূমিক লোগো, উচ্চতা ~৩২ পিক্সেল",
          specsEn: "Recommended: Compact horizontal badge, height ~32px",
          bgDark: true,
        })}

        {renderLogoCard({
          slot: "favicon",
          titleBn: "সাইট আইকন / Favicon",
          titleEn: "Site Icon / Favicon",
          descBn: "ব্রাউজার ট্যাব ও বুকমার্ক আইকন",
          descEn: "Browser tab icon, bookmark badge & PWA mark",
          specsBn: "সুপারিশ: পিএনজি / আইসিও / এসভিজি / ওয়েবপি, ৩২x৩২ বা ৬৪x৬৪ পিক্সেল",
          specsEn: "Recommended: PNG/ICO/SVG/WebP, 32x32 or 64x64px square",
          bgDark: false,
        })}
      </div>

      {/* Centralized WordPress-style Media Library Modal */}
      <MediaSelector
        isOpen={activeMediaSlot !== null}
        onClose={() => setActiveMediaSlot(null)}
        onSelect={(selected) => {
          if (activeMediaSlot) {
            handleSelectFromMedia(activeMediaSlot, selected);
          }
        }}
        multiple={false}
        folder="propertydesk/branding"
        acceptSvgIco={true}
        title={
          activeMediaSlot
            ? isBn
              ? `${activeMediaSlot.toUpperCase()} এর জন্য মিডিয়া নির্বাচন করুন`
              : `Select Media for ${activeMediaSlot.toUpperCase()}`
            : undefined
        }
      />
    </div>
  );
}
