"use client";

import { useLanguage } from "@/lib/i18n";
import { useState } from "react";
import { SiteContentSettings, DEFAULT_SITE_CONTENT } from "@/lib/content-settings-types";
import { VisualContentEditor } from "@/components/admin/visual-content-editor";
import { BrandLogoSettings } from "@/components/admin/brand-logo-settings";
import {
  adminUpdateSettingsAction,
  adminAddCategoryAction,
  adminRenameCategoryAction,
  adminToggleCategoryAction,
  adminAddAreaAction,
  adminRenameAreaAction,
  adminToggleAreaAction,
} from "@/lib/actions/settings";

interface Props {
  settings: Record<string, string>;
  contentSettings?: SiteContentSettings;
  categoriesList: Array<{
    id: string;
    name_bn: string;
    name_en: string;
    is_active: number;
    description: string | null;
  }>;
  areasList: Array<{
    id: string;
    name_bn: string;
    name_en: string;
    upazila: string | null;
    is_active: number;
  }>;
}

export function SettingsClient({ settings, contentSettings, categoriesList, areasList }: Props) {
  const { t, locale } = useLanguage();
  const [activeTab, setActiveTab] = useState<
    "tab-units" | "tab-general" | "tab-security" | "tab-matching" | "tab-lists" | "tab-approvals" | "tab-uploads" | "tab-backup" | "tab-cms" | "tab-branding"
  >("tab-general");

  const [feedback, setFeedback] = useState<string | null>(null);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [editingArea, setEditingArea] = useState<string | null>(null);

  const tabs = [
    { id: "tab-general", labelBn: "সাধারণ ও যোগাযোগ", labelEn: "General & Contact", icon: "admin_panel_settings" },
    { id: "tab-branding", labelBn: "লোগো ও ব্র্যান্ডিং", labelEn: "Brand & Logo", icon: "branding_watermark" },
    { id: "tab-cms", labelBn: "সাইট কনটেন্ট এডিটর", labelEn: "Visual CMS Editor", icon: "edit_note" },
    { id: "tab-units", labelBn: "পরিমাপ একক", labelEn: "Measurement Units", icon: "straighten" },
    { id: "tab-security", labelBn: "লগইন ও পাসওয়ার্ড", labelEn: "Login & Password", icon: "pin" },
    { id: "tab-matching", labelBn: "টলারেন্স ও ম্যাচিং", labelEn: "Tolerances & Matching", icon: "tune" },
    { id: "tab-lists", labelBn: "ক্যাটাগরি ও এলাকা", labelEn: "Categories & Areas", icon: "list_alt" },
    { id: "tab-approvals", labelBn: "অনুমোদন পলিসি", labelEn: "Approval Policies", icon: "rule" },
    { id: "tab-uploads", labelBn: "আপলোড পলিসি", labelEn: "Upload Policies", icon: "upload_file" },
    { id: "tab-backup", labelBn: "সিস্টেম ব্যাকআপ", labelEn: "System Backup", icon: "database" },
  ] as const;

  return (
    <div className="flex flex-col w-full gap-space-lg">
      {/* Top Operational Banner / Control Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl shadow-sm">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-container text-secondary-container">
              <span className="material-symbols-outlined text-[20px]">tune</span>
            </span>
            <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase font-bold">
              Registry Engine Config • Chattogram Metro
            </span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">
            {t("pages.admin_settings_settings_client_tsx.txt_10")}{" "}
            <span className="text-on-surface-variant font-body-lg text-body-lg font-normal">
              (System Configuration & Operational Parameters)
            </span>
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-4xl">
            {t("pages.admin_settings_settings_client_tsx.txt_11")}</p>
        </div>

        {feedback && (
          <div className={`border px-4 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 ${
            feedback.includes("demo account") || feedback.includes("ডেমো") || feedback.includes("ত্রুটি")
              ? "bg-amber-500/15 border-amber-500 text-amber-950"
              : "bg-secondary-fixed/30 border-secondary text-primary"
          }`}>
            <span className={`material-symbols-outlined text-[20px] ${
              feedback.includes("demo account") || feedback.includes("ডেমো") || feedback.includes("ত্রুটি")
                ? "text-amber-600"
                : "text-secondary"
            }`}>
              {feedback.includes("demo account") || feedback.includes("ডেমো") || feedback.includes("ত্রুটি") ? "lock" : "check_circle"}
            </span>
            <span>{feedback}</span>
          </div>
        )}
      </div>

      {/* Real-time Institutional Status Ribbon */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[22px]">verified_user</span>
            </div>
            <div>
              <div className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                {t("pages.admin_settings_settings_client_tsx.txt_12")}</div>
              <div className="font-headline-sm text-headline-sm text-primary">Enforced &amp; Locked</div>
            </div>
          </div>
          <span className="inline-flex px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container-high text-primary font-bold">
            L5 Synced
          </span>
        </div>

        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[22px]">swap_horiz</span>
            </div>
            <div>
              <div className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                {t("pages.admin_settings_settings_client_tsx.txt_13")}</div>
              <div className="font-headline-sm text-headline-sm text-primary">{categoriesList.length} {t("pages.admin_settings_settings_client_tsx.txt_14")}{areasList.length} {t("pages.admin_settings_settings_client_tsx.txt_15")}</div>
            </div>
          </div>
          <span className="inline-flex px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed font-bold">
            {t("pages.admin_settings_settings_client_tsx.txt_16")}</span>
        </div>

        <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary-container">
              <span className="material-symbols-outlined text-[22px]">cloud_done</span>
            </div>
            <div>
              <div className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                {t("pages.admin_settings_settings_client_tsx.txt_ttl")}</div>
              <div className="font-headline-sm text-headline-sm text-primary">{t("pages.admin_settings_settings_client_tsx.txt_18")}</div>
            </div>
          </div>
          <span className="inline-flex px-2 py-0.5 rounded-full font-label-sm text-label-sm bg-surface-container-high text-primary font-bold">
            Fast Edge
          </span>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-surface-container-lowest rounded-xl p-1.5 shadow-sm overflow-x-auto">
        <div className="flex items-center gap-1 min-w-[760px]">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-space-md py-2.5 rounded-lg font-label-md text-label-md flex items-center gap-2 transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-on-primary font-bold shadow-sm"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
              }`}
              type="button"
            >
              <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
              <span>{locale === "en" ? tab.labelEn : tab.labelBn}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Branding: Brand & Logo Management */}
      {activeTab === "tab-branding" && (
        <BrandLogoSettings initialSettings={settings} />
      )}

      {/* Tab CMS: Visual Content Editor */}
      {activeTab === "tab-cms" && (
        <VisualContentEditor initialContent={contentSettings || DEFAULT_SITE_CONTENT} />
      )}

      {/* Tab 1: General & Contact Settings */}
      {activeTab === "tab-general" && (
        <form
          action={async (formData) => {
            try {
              await adminUpdateSettingsAction(formData);
              setFeedback("সাধারণ ও যোগাযোগের তথ্য সফলভাবে হালনাগাদ করা হয়েছে");
            } catch (err: any) {
              setFeedback(err?.message || "সংরক্ষণ করা যায়নি");
            }
          }}
          className="flex flex-col gap-space-md"
        >
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-4 bg-primary rounded-full"></span>
                <h2 className="font-headline-md text-headline-md text-primary font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_footer_amp_contact_page")}</h2>
              </div>
              <button
                type="submit"
                className="px-space-md py-2 bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-md text-label-md font-bold rounded-lg flex items-center gap-2 transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">save</span>
                <span>{t("common.bookmark")}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-label-md text-on-surface font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_company_name")}</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                    business
                  </span>
                  <input
                    name="company_name"
                    className="w-full h-10 pl-10 pr-space-sm bg-surface-container-low rounded-lg text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none"
                    type="text"
                    defaultValue={settings.company_name || "PropertyDesk"}
                    required
                  />
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("pages.admin_settings_settings_client_tsx.txt_21")}</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-label-md text-on-surface font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_client_representative")}</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                    person
                  </span>
                  <input
                    name="client_representative"
                    className="w-full h-10 pl-10 pr-space-sm bg-surface-container-low rounded-lg text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none"
                    type="text"
                    defaultValue={settings.client_representative || "Mehedi IT Solution"}
                    required
                  />
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("pages.admin_settings_settings_client_tsx.txt_23")}</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-label-md text-on-surface font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_master_support_email")}</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                    mail
                  </span>
                  <input
                    name="site_contact_email"
                    className="w-full h-10 pl-10 pr-space-sm bg-surface-container-low rounded-lg text-on-surface font-numerical-data text-numerical-data focus:bg-surface-container-lowest focus:outline-none"
                    type="email"
                    defaultValue={settings.site_contact_email || settings.email || "info@mehediit.com"}
                    required
                  />
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("pages.admin_settings_settings_client_tsx.txt_25")}</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-label-md text-on-surface font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_whatsapp_help_number")}</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                    chat
                  </span>
                  <input
                    name="whatsapp_number"
                    className="w-full h-10 pl-10 pr-space-sm bg-surface-container-low rounded-lg text-on-surface font-numerical-data text-numerical-data focus:bg-surface-container-lowest focus:outline-none"
                    type="text"
                    defaultValue={settings.whatsapp_number || settings.site_whatsapp_number || "+8801788326333"}
                    placeholder="+88018XXXXXXXX"
                  />
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("pages.admin_settings_settings_client_tsx.txt_27")}</span>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-label-md text-on-surface font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_support_helpline")}</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">
                    call
                  </span>
                  <input
                    name="phone"
                    className="w-full h-10 pl-10 pr-space-sm bg-surface-container-low rounded-lg text-on-surface font-numerical-data text-numerical-data focus:bg-surface-container-lowest focus:outline-none"
                    type="text"
                    defaultValue={settings.phone || settings.site_contact_phone || "+8801788326333"}
                    placeholder="+88018XXXXXXXX"
                    required
                  />
                </div>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("pages.admin_settings_settings_client_tsx.txt_29")}</span>
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="font-label-md text-label-md text-on-surface font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_official_address")}</label>
                <input
                  name="site_contact_address"
                  className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none"
                  type="text"
                  defaultValue={settings.site_contact_address || settings.office_address || "চাদঁগাও পেপসির মুখে, চাদঁগাও, চট্টগ্রাম।"}
                  required
                />
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("pages.admin_settings_settings_client_tsx.txt_31")}</span>
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="font-label-md text-label-md text-on-surface font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_office_working_hours")}</label>
                <input
                  name="site_office_hours"
                  className="w-full h-10 px-space-sm bg-surface-container-low rounded-lg text-on-surface font-body-md text-body-md focus:bg-surface-container-lowest focus:outline-none"
                  type="text"
                  defaultValue={settings.site_office_hours || settings.office_hours || "রবিবার - বৃহস্পতিবার, সকাল ৯:০০ - রাত ৮:০০"}
                  required
                />
              </div>

              {/* Social Media & Channels Section */}
              <div className="md:col-span-2 pt-space-md border-t border-surface-container flex flex-col gap-space-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-4 bg-secondary rounded-full"></span>
                    <h3 className="font-headline-sm text-headline-sm text-primary font-bold">
                      {t("contact.social_section_title")}
                    </h3>
                  </div>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    {t("contact.social_hint")}
                  </span>
                </div>

                {/* Visibility Toggles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm p-space-sm bg-surface-container-low rounded-lg">
                  <input type="hidden" name="social_show_header_submitted" value="1" />
                  <label className="flex items-center gap-2.5 text-xs text-primary font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      name="social_show_header"
                      value="1"
                      defaultChecked={settings.social_show_header !== "0" && settings.social_show_header !== "false"}
                      className="w-4 h-4 rounded text-primary focus:ring-secondary"
                    />
                    <span>{t("contact.social_show_header")}</span>
                  </label>

                  <input type="hidden" name="social_show_footer_submitted" value="1" />
                  <label className="flex items-center gap-2.5 text-xs text-primary font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      name="social_show_footer"
                      value="1"
                      defaultChecked={settings.social_show_footer !== "0" && settings.social_show_footer !== "false"}
                      className="w-4 h-4 rounded text-primary focus:ring-secondary"
                    />
                    <span>{t("contact.social_show_footer")}</span>
                  </label>
                </div>

                {/* Social URL Inputs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
                  {/* Facebook */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                      <span>{t("social.facebook")}</span>
                      <span className="text-outline text-[11px]">(Facebook URL)</span>
                    </label>
                    <input
                      name="facebook"
                      type="url"
                      placeholder="https://facebook.com/propertydesk"
                      defaultValue={settings.facebook || settings.social_facebook || ""}
                      className="w-full h-9 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:bg-surface-container-lowest focus:outline-none"
                    />
                  </div>

                  {/* Instagram */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                      <span>{t("social.instagram")}</span>
                      <span className="text-outline text-[11px]">(Instagram URL)</span>
                    </label>
                    <input
                      name="instagram"
                      type="url"
                      placeholder="https://instagram.com/propertydesk"
                      defaultValue={settings.instagram || settings.social_instagram || ""}
                      className="w-full h-9 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:bg-surface-container-lowest focus:outline-none"
                    />
                  </div>

                  {/* YouTube */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                      <span>{t("social.youtube")}</span>
                      <span className="text-outline text-[11px]">(YouTube Channel)</span>
                    </label>
                    <input
                      name="youtube"
                      type="url"
                      placeholder="https://youtube.com/@propertydesk"
                      defaultValue={settings.youtube || settings.social_youtube || ""}
                      className="w-full h-9 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:bg-surface-container-lowest focus:outline-none"
                    />
                  </div>

                  {/* LinkedIn */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                      <span>{t("social.linkedin")}</span>
                      <span className="text-outline text-[11px]">(LinkedIn URL)</span>
                    </label>
                    <input
                      name="linkedin"
                      type="url"
                      placeholder="https://linkedin.com/company/propertydesk"
                      defaultValue={settings.linkedin || settings.social_linkedin || ""}
                      className="w-full h-9 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:bg-surface-container-lowest focus:outline-none"
                    />
                  </div>

                  {/* X (Twitter) */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                      <span>{t("social.x")}</span>
                      <span className="text-outline text-[11px]">(X / Twitter URL)</span>
                    </label>
                    <input
                      name="x"
                      type="url"
                      placeholder="https://x.com/propertydesk"
                      defaultValue={settings.x || settings.social_x || ""}
                      className="w-full h-9 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:bg-surface-container-lowest focus:outline-none"
                    />
                  </div>

                  {/* TikTok */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                      <span>{t("social.tiktok")}</span>
                      <span className="text-outline text-[11px]">(TikTok URL)</span>
                    </label>
                    <input
                      name="tiktok"
                      type="url"
                      placeholder="https://tiktok.com/@propertydesk"
                      defaultValue={settings.tiktok || settings.social_tiktok || ""}
                      className="w-full h-9 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:bg-surface-container-lowest focus:outline-none"
                    />
                  </div>

                  {/* Telegram */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                      <span>{t("social.telegram")}</span>
                      <span className="text-outline text-[11px]">(Telegram Channel/Group)</span>
                    </label>
                    <input
                      name="telegram"
                      type="url"
                      placeholder="https://t.me/propertydesk"
                      defaultValue={settings.telegram || settings.social_telegram || ""}
                      className="w-full h-9 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:bg-surface-container-lowest focus:outline-none"
                    />
                  </div>

                  {/* Messenger */}
                  <div className="flex flex-col gap-1">
                    <label className="font-label-sm text-label-sm text-on-surface font-semibold flex items-center gap-1.5">
                      <span>{t("social.messenger")}</span>
                      <span className="text-outline text-[11px]">(Messenger Link)</span>
                    </label>
                    <input
                      name="messenger"
                      type="url"
                      placeholder="https://m.me/propertydesk"
                      defaultValue={settings.messenger || settings.social_messenger || ""}
                      className="w-full h-9 px-space-sm bg-surface-container-low rounded text-on-surface font-body-sm text-body-sm focus:bg-surface-container-lowest focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Tab 2: Size Units Conversion Settings */}
      {activeTab === "tab-units" && (
        <form
          action={async (formData) => {
            try {
              await adminUpdateSettingsAction(formData);
              setFeedback("পরিমাপ এককের রূপান্তর হার সফলভাবে হালনাগাদ করা হয়েছে");
            } catch (err: any) {
              setFeedback(err?.message || "সংরক্ষণ করা যায়নি");
            }
          }}
          className="flex flex-col gap-space-md"
        >
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-secondary-container rounded-full"></span>
                  <h2 className="font-headline-md text-headline-md text-primary font-bold">
                    {t("pages.admin_settings_settings_client_tsx.txt_33")}</h2>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  {t("pages.admin_settings_settings_client_tsx.txt_34")}</p>
              </div>
              <button
                type="submit"
                className="px-space-md py-2 bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-md text-label-md font-bold rounded-lg flex items-center gap-2 transition-all shadow-sm shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]">save</span>
                <span>{t("pages.admin_settings_settings_client_tsx.txt_35")}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md pt-space-xs">
              {/* Katha to Sqft */}
              <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between gap-space-md">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-headline-sm text-headline-sm text-primary">{t("pages.admin_settings_settings_client_tsx.txt_katha")}</span>
                    <span className="font-label-sm text-label-sm bg-primary text-on-primary px-2 py-0.5 rounded-full font-bold">
                      {t("pages.admin_settings_settings_client_tsx.txt_37")}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.admin_settings_settings_client_tsx.txt_sqft")}</p>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest p-2 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface-variant">{t("pages.admin_settings_settings_client_tsx.txt_39")}</span>
                  <input
                    name="unit_katha_to_sqft"
                    className="w-24 h-9 px-2 bg-surface-container text-right font-numerical-data text-numerical-data text-primary rounded-lg focus:outline-none"
                    type="number"
                    step="any"
                    defaultValue={settings.unit_katha_to_sqft || "720"}
                    required
                  />
                </div>
              </div>

              {/* Shatak to Sqft */}
              <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between gap-space-md">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-headline-sm text-headline-sm text-primary">{t("pages.admin_settings_settings_client_tsx.txt_decimal")}</span>
                    <span className="font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed px-2 py-0.5 rounded-full font-bold">
                      {t("units.decimal")}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.admin_settings_settings_client_tsx.txt_sqft")}</p>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest p-2 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface-variant">{t("pages.admin_settings_settings_client_tsx.txt_39")}</span>
                  <input
                    name="unit_shatak_to_sqft"
                    className="w-24 h-9 px-2 bg-surface-container text-right font-numerical-data text-numerical-data text-primary rounded-lg focus:outline-none"
                    type="number"
                    step="any"
                    defaultValue={settings.unit_shatak_to_sqft || "435.6"}
                    required
                  />
                </div>
              </div>

              {/* Bigha to Sqft */}
              <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between gap-space-md">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-headline-sm text-headline-sm text-primary">{t("pages.admin_settings_settings_client_tsx.txt_bigha")}</span>
                    <span className="font-label-sm text-label-sm bg-surface-container-high text-primary px-2 py-0.5 rounded-full font-bold">
                      {t("pages.admin_settings_settings_client_tsx.txt_42")}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.admin_settings_settings_client_tsx.txt_sqft")}</p>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest p-2 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface-variant">{t("pages.admin_settings_settings_client_tsx.txt_39")}</span>
                  <input
                    name="unit_bigha_to_sqft"
                    className="w-24 h-9 px-2 bg-surface-container text-right font-numerical-data text-numerical-data text-primary rounded-lg focus:outline-none"
                    type="number"
                    step="any"
                    defaultValue={settings.unit_bigha_to_sqft || "14400"}
                    required
                  />
                </div>
              </div>

              {/* SqM to Sqft */}
              <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col justify-between gap-space-md">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-headline-sm text-headline-sm text-primary">{t("pages.admin_settings_settings_client_tsx.txt_sq_m")}</span>
                    <span className="font-label-sm text-label-sm bg-surface-container-high text-primary px-2 py-0.5 rounded-full font-bold">
                      {t("pages.admin_settings_settings_client_tsx.txt_44")}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.admin_settings_settings_client_tsx.txt_sqft")}</p>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest p-2 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface-variant">{t("pages.admin_settings_settings_client_tsx.txt_39")}</span>
                  <input
                    name="unit_sqm_to_sqft"
                    className="w-24 h-9 px-2 bg-surface-container text-right font-numerical-data text-numerical-data text-primary rounded-lg focus:outline-none"
                    type="number"
                    step="any"
                    defaultValue={settings.unit_sqm_to_sqft || "10.7639"}
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Tab 3: Security & PIN Settings */}
      {activeTab === "tab-security" && (
        <form
          action={async (formData) => {
            try {
              await adminUpdateSettingsAction(formData);
              setFeedback("পিন ও লগইন নিরাপত্তা প্যারামিটার সফলভাবে হালনাগাদ করা হয়েছে");
            } catch (err: any) {
              setFeedback(err?.message || "সংরক্ষণ করা যায়নি");
            }
          }}
          className="flex flex-col gap-space-md"
        >
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-4 bg-error rounded-full"></span>
                <div>
                  <h2 className="font-headline-md text-headline-md text-primary font-bold">
                    {t("pages.admin_settings_settings_client_tsx.txt_l5_auth_guard")}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {t("pages.admin_settings_settings_client_tsx.txt_46")}</p>
                </div>
              </div>
              <button
                type="submit"
                className="px-space-md py-2 bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-md text-label-md font-bold rounded-lg flex items-center gap-2 transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">save</span>
                <span>{t("pages.admin_settings_settings_client_tsx.txt_47")}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-space-md">
              {/* Expiry */}
              <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between gap-space-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_settings_settings_client_tsx.txt_48")}</span>
                    <span className="material-symbols-outlined text-[18px] text-primary">timer</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {t("pages.admin_settings_settings_client_tsx.txt_49")}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    name="pin_expiry_hours"
                    className="w-20 h-9 px-2 bg-surface-container-lowest rounded text-primary font-numerical-data text-numerical-data"
                    type="number"
                    min="1"
                    max="168"
                    defaultValue={settings.pin_expiry_hours || "48"}
                    required
                  />
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-bold">{t("pages.admin_settings_settings_client_tsx.txt_hours")}</span>
                </div>
              </div>

              {/* Cooldown */}
              <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between gap-space-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_settings_settings_client_tsx.txt_51")}</span>
                    <span className="material-symbols-outlined text-[18px] text-primary">forward_to_inbox</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {t("pages.admin_settings_settings_client_tsx.txt_52")}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    name="pin_resend_cooldown_seconds"
                    className="w-20 h-9 px-2 bg-surface-container-lowest rounded text-primary font-numerical-data text-numerical-data"
                    type="number"
                    min="10"
                    max="300"
                    defaultValue={settings.pin_resend_cooldown_seconds || "60"}
                    required
                  />
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-bold">{t("pages.admin_settings_settings_client_tsx.txt_53")}</span>
                </div>
              </div>

              {/* Wrong Attempts */}
              <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between gap-space-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_settings_settings_client_tsx.txt_54")}</span>
                    <span className="material-symbols-outlined text-[18px] text-error">shield</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {t("pages.admin_settings_settings_client_tsx.txt_55")}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    name="pin_max_wrong_attempts"
                    className="w-20 h-9 px-2 bg-surface-container-lowest rounded text-primary font-numerical-data text-numerical-data"
                    type="number"
                    min="3"
                    max="10"
                    defaultValue={settings.pin_max_wrong_attempts || "5"}
                    required
                  />
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-bold">{t("pages.admin_settings_settings_client_tsx.txt_times")}</span>
                </div>
              </div>

              {/* Lockout Duration */}
              <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between gap-space-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_settings_settings_client_tsx.txt_57")}</span>
                    <span className="material-symbols-outlined text-[18px] text-secondary">hourglass_bottom</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {t("pages.admin_settings_settings_client_tsx.txt_58")}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    name="account_lock_minutes"
                    className="w-20 h-9 px-2 bg-surface-container-lowest rounded text-primary font-numerical-data text-numerical-data"
                    type="number"
                    min="5"
                    max="120"
                    defaultValue={settings.account_lock_minutes || "15"}
                    required
                  />
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-bold">{t("pages.admin_settings_settings_client_tsx.txt_59")}</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Tab 4: Matching Tolerances */}
      {activeTab === "tab-matching" && (
        <form
          action={async (formData) => {
            try {
              await adminUpdateSettingsAction(formData);
              setFeedback("ম্যাচিং টলারেন্স শতকরা হার সফলভাবে হালনাগাদ করা হয়েছে");
            } catch (err: any) {
              setFeedback(err?.message || "সংরক্ষণ করা যায়নি");
            }
          }}
          className="flex flex-col gap-space-md"
        >
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-4 bg-primary rounded-full"></span>
                <div>
                  <h2 className="font-headline-md text-headline-md text-primary font-bold">
                    {t("pages.admin_settings_settings_client_tsx.txt_matching_tolerances")}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {t("pages.admin_settings_settings_client_tsx.txt_partial_match")}</p>
                </div>
              </div>
              <button
                type="submit"
                className="px-space-md py-2 bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-md text-label-md font-bold rounded-lg flex items-center gap-2 transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">save</span>
                <span>{t("pages.admin_settings_settings_client_tsx.txt_62")}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
              <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between gap-space-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_settings_settings_client_tsx.txt_price_tolerance")}</span>
                    <span className="material-symbols-outlined text-[18px] text-primary">payments</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {t("pages.admin_settings_settings_client_tsx.txt_64")}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    name="price_tolerance_pct"
                    className="w-24 h-9 px-2 bg-surface-container-lowest rounded text-primary font-numerical-data text-numerical-data text-right"
                    type="number"
                    min="0"
                    max="100"
                    defaultValue={settings.price_tolerance_pct || "50"}
                    required
                  />
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-bold">{t("pages.admin_settings_settings_client_tsx.txt_65")}</span>
                </div>
              </div>

              <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col justify-between gap-space-sm">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_settings_settings_client_tsx.txt_size_tolerance")}</span>
                    <span className="material-symbols-outlined text-[18px] text-primary">square_foot</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {t("pages.admin_settings_settings_client_tsx.txt_67")}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    name="size_tolerance_pct"
                    className="w-24 h-9 px-2 bg-surface-container-lowest rounded text-primary font-numerical-data text-numerical-data text-right"
                    type="number"
                    min="0"
                    max="100"
                    defaultValue={settings.size_tolerance_pct || "20"}
                    required
                  />
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-bold">{t("pages.admin_settings_settings_client_tsx.txt_65")}</span>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* Tab 5: Categories & Areas Management */}
      {activeTab === "tab-lists" && (
        <div className="flex flex-col gap-space-lg">
          {/* Categories Section */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-headline-md text-headline-md text-primary font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_property_categories")}</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("dashboard_extra.extra_203")}</p>
              </div>
            </div>

            {/* Add Category Form */}
            <form
              action={async (formData) => {
                await adminAddCategoryAction(formData);
                setFeedback("নতুন ক্যাটাগরি যুক্ত করা হয়েছে");
              }}
              className="grid grid-cols-1 md:grid-cols-4 gap-space-sm p-space-sm bg-surface-container-low rounded-lg"
            >
              <input
                name="name_bn"
                placeholder={t("pages.admin_settings_settings_client_tsx.placeholder_70")}
                className="h-10 px-3 rounded bg-surface-container-lowest text-sm focus:outline-none"
                required
              />
              <input
                name="name_en"
                placeholder="English Name (e.g. Duplex)"
                className="h-10 px-3 rounded bg-surface-container-lowest text-sm focus:outline-none"
                required
              />
              <input
                name="description"
                placeholder={t("pages.admin_settings_settings_client_tsx.placeholder_71")}
                className="h-10 px-3 rounded bg-surface-container-lowest text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 px-4 bg-primary text-on-primary font-label-md text-sm font-bold rounded-lg flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">add</span>
                <span>{t("pages.admin_settings_settings_client_tsx.txt_72")}</span>
              </button>
            </form>

            {/* Categories Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-body-md text-body-md">
                <thead className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
                  <tr>
                    <th className="px-space-md py-3 font-bold">{t("pages.admin_settings_settings_client_tsx.txt_73")}</th>
                    <th className="px-space-md py-3 font-bold">{t("pages.admin_settings_settings_client_tsx.txt_74")}</th>
                    <th className="px-space-md py-3 font-bold">{t("pages.admin_settings_settings_client_tsx.txt_75")}</th>
                    <th className="px-space-md py-3 font-bold">{t("pages.admin_agents.txt_14")}</th>
                    <th className="px-space-md py-3 font-bold text-right">{t("pages.admin_deals.txt_21")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  {categoriesList.map((cat) => (
                    <tr key={cat.id} className="hover:bg-surface-container-low/60 transition-colors">
                      <td className="px-space-md py-3 text-xs font-mono text-outline">{cat.id}</td>
                      <td className="px-space-md py-3 font-bold text-primary">
                        {editingCategory === cat.id ? (
                          <form
                            action={async (formData) => {
                              await adminRenameCategoryAction(formData);
                              setEditingCategory(null);
                              setFeedback("ক্যাটাগরি নাম হালনাগাদ করা হয়েছে");
                            }}
                            className="flex items-center gap-2"
                          >
                            <input type="hidden" name="id" value={cat.id} />
                            <input
                              name="name_bn"
                              defaultValue={cat.name_bn}
                              className="h-8 px-2 bg-surface-container-lowest border rounded text-xs"
                              required
                            />
                            <input
                              name="name_en"
                              defaultValue={cat.name_en}
                              className="h-8 px-2 bg-surface-container-lowest border rounded text-xs"
                              required
                            />
                            <button
                              type="submit"
                              className="px-2 py-1 bg-primary text-on-primary rounded text-xs font-bold"
                            >
                              {t("common.save")}</button>
                            <button
                              type="button"
                              onClick={() => setEditingCategory(null)}
                              className="px-2 py-1 bg-surface-container rounded text-xs"
                            >
                              {t("status.cancelled")}</button>
                          </form>
                        ) : (
                          cat.name_bn
                        )}
                      </td>
                      <td className="px-space-md py-3 text-on-surface-variant">{cat.name_en}</td>
                      <td className="px-space-md py-3">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${
                            cat.is_active === 1
                              ? "bg-secondary-fixed text-on-secondary-fixed"
                              : "bg-error-container text-on-error-container"
                          }`}
                        >
                          {cat.is_active === 1 ? "সক্রিয়" : "নিষ্ক্রিয়"}
                        </span>
                      </td>
                      <td className="px-space-md py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingCategory(editingCategory === cat.id ? null : cat.id)}
                            className="px-2.5 py-1 rounded bg-surface-container-high hover:bg-surface-variant text-xs font-bold text-primary"
                          >
                            {t("pages.admin_settings_settings_client_tsx.txt_76")}</button>
                          <form
                            action={async (formData) => {
                              await adminToggleCategoryAction(formData);
                              setFeedback("ক্যাটাগরি স্ট্যাটাস পরিবর্তন করা হয়েছে");
                            }}
                          >
                            <input type="hidden" name="id" value={cat.id} />
                            <input type="hidden" name="is_active" value={cat.is_active === 1 ? "0" : "1"} />
                            <button
                              type="submit"
                              className={`px-2.5 py-1 rounded text-xs font-bold ${
                                cat.is_active === 1
                                  ? "bg-error-container text-on-error-container"
                                  : "bg-secondary-container text-on-secondary-container"
                              }`}
                            >
                              {cat.is_active === 1 ? "নিষ্ক্রিয় করুন" : "সক্রিয় করুন"}
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Areas Section */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-headline-md text-headline-md text-primary font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_chattogram_areas")}</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  {t("dashboard_extra.extra_203")}</p>
              </div>
            </div>

            {/* Add Area Form */}
            <form
              action={async (formData) => {
                await adminAddAreaAction(formData);
                setFeedback("নতুন এলাকা যুক্ত করা হয়েছে");
              }}
              className="grid grid-cols-1 md:grid-cols-4 gap-space-sm p-space-sm bg-surface-container-low rounded-lg"
            >
              <input
                name="name_bn"
                placeholder={t("pages.admin_settings_settings_client_tsx.placeholder_78")}
                className="h-10 px-3 rounded bg-surface-container-lowest text-sm focus:outline-none"
                required
              />
              <input
                name="name_en"
                placeholder="English Name (e.g. Chawkbazar)"
                className="h-10 px-3 rounded bg-surface-container-lowest text-sm focus:outline-none"
                required
              />
              <input
                name="upazila"
                placeholder={t("pages.admin_settings_settings_client_tsx.placeholder_bakalia")}
                className="h-10 px-3 rounded bg-surface-container-lowest text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 px-4 bg-primary text-on-primary font-label-md text-sm font-bold rounded-lg flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">add_location</span>
                <span>{t("pages.admin_settings_settings_client_tsx.txt_80")}</span>
              </button>
            </form>

            {/* Areas Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left font-body-md text-body-md">
                <thead className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase">
                  <tr>
                    <th className="px-space-md py-3 font-bold">{t("pages.admin_settings_settings_client_tsx.txt_81")}</th>
                    <th className="px-space-md py-3 font-bold">{t("pages.admin_settings_settings_client_tsx.txt_74")}</th>
                    <th className="px-space-md py-3 font-bold">{t("pages.admin_settings_settings_client_tsx.txt_75")}</th>
                    <th className="px-space-md py-3 font-bold">{t("pages.admin_settings_settings_client_tsx.txt_82")}</th>
                    <th className="px-space-md py-3 font-bold">{t("pages.admin_agents.txt_14")}</th>
                    <th className="px-space-md py-3 font-bold text-right">{t("pages.admin_deals.txt_21")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  {areasList.map((area) => (
                    <tr key={area.id} className="hover:bg-surface-container-low/60 transition-colors">
                      <td className="px-space-md py-3 text-xs font-mono text-outline">{area.id}</td>
                      <td className="px-space-md py-3 font-bold text-primary">
                        {editingArea === area.id ? (
                          <form
                            action={async (formData) => {
                              await adminRenameAreaAction(formData);
                              setEditingArea(null);
                              setFeedback("এলাকার নাম হালনাগাদ করা হয়েছে");
                            }}
                            className="flex items-center gap-2"
                          >
                            <input type="hidden" name="id" value={area.id} />
                            <input
                              name="name_bn"
                              defaultValue={area.name_bn}
                              className="h-8 px-2 bg-surface-container-lowest border rounded text-xs"
                              required
                            />
                            <input
                              name="name_en"
                              defaultValue={area.name_en}
                              className="h-8 px-2 bg-surface-container-lowest border rounded text-xs"
                              required
                            />
                            <button
                              type="submit"
                              className="px-2 py-1 bg-primary text-on-primary rounded text-xs font-bold"
                            >
                              {t("common.save")}</button>
                            <button
                              type="button"
                              onClick={() => setEditingArea(null)}
                              className="px-2 py-1 bg-surface-container rounded text-xs"
                            >
                              {t("status.cancelled")}</button>
                          </form>
                        ) : (
                          area.name_bn
                        )}
                      </td>
                      <td className="px-space-md py-3 text-on-surface-variant">{area.name_en}</td>
                      <td className="px-space-md py-3 text-xs text-on-surface-variant">{area.upazila || "—"}</td>
                      <td className="px-space-md py-3">
                        <span
                          className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${
                            area.is_active === 1
                              ? "bg-secondary-fixed text-on-secondary-fixed"
                              : "bg-error-container text-on-error-container"
                          }`}
                        >
                          {area.is_active === 1 ? "সক্রিয়" : "নিষ্ক্রিয়"}
                        </span>
                      </td>
                      <td className="px-space-md py-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingArea(editingArea === area.id ? null : area.id)}
                            className="px-2.5 py-1 rounded bg-surface-container-high hover:bg-surface-variant text-xs font-bold text-primary"
                          >
                            {t("pages.admin_settings_settings_client_tsx.txt_76")}</button>
                          <form
                            action={async (formData) => {
                              await adminToggleAreaAction(formData);
                              setFeedback("এলাকা স্ট্যাটাস পরিবর্তন করা হয়েছে");
                            }}
                          >
                            <input type="hidden" name="id" value={area.id} />
                            <input type="hidden" name="is_active" value={area.is_active === 1 ? "0" : "1"} />
                            <button
                              type="submit"
                              className={`px-2.5 py-1 rounded text-xs font-bold ${
                                area.is_active === 1
                                  ? "bg-error-container text-on-error-container"
                                  : "bg-secondary-container text-on-secondary-container"
                              }`}
                            >
                              {area.is_active === 1 ? "নিষ্ক্রিয় করুন" : "সক্রিয় করুন"}
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 6: Approvals Switch Policy */}
      {activeTab === "tab-approvals" && (
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-4 bg-secondary rounded-full"></span>
            <h2 className="font-headline-md text-headline-md text-primary font-bold">
              {t("pages.admin_settings_settings_client_tsx.txt_83")}</h2>
          </div>
          <div className="flex flex-col gap-space-sm divide-y divide-surface-container-low">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-sm first:pt-0">
              <div className="flex items-start gap-3 max-w-2xl">
                <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">person_search</span>
                <div>
                  <div className="font-label-lg text-label-lg text-primary">
                    {t("pages.admin_settings_settings_client_tsx.txt_buyer_request_verification")}</div>
                  <div className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                    {t("pages.admin_settings_settings_client_tsx.txt_85")}</div>
                </div>
              </div>
              <span className="font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed px-2.5 py-1 rounded-full font-bold">
                {t("pages.admin_settings_settings_client_tsx.txt_86")}</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-md">
              <div className="flex items-start gap-3 max-w-2xl">
                <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">domain_add</span>
                <div>
                  <div className="font-label-lg text-label-lg text-primary">
                    {t("pages.admin_settings_settings_client_tsx.txt_developer_land_demand")}</div>
                  <div className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                    {t("pages.admin_settings_settings_client_tsx.txt_rehab")}</div>
                </div>
              </div>
              <span className="font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed px-2.5 py-1 rounded-full font-bold">
                {t("pages.admin_settings_settings_client_tsx.txt_89")}</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md pt-space-md">
              <div className="flex items-start gap-3 max-w-2xl">
                <span className="material-symbols-outlined text-error text-[24px] mt-0.5">gavel</span>
                <div>
                  <div className="font-label-lg text-label-lg text-primary">
                    {t("pages.admin_settings_settings_client_tsx.txt_direct_publishing")}</div>
                  <div className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                    {t("pages.admin_settings_settings_client_tsx.txt_91")}</div>
                </div>
              </div>
              <span className="font-label-sm text-label-sm bg-error-container text-on-error-container px-2.5 py-1 rounded-full font-bold">
                {t("pages.admin_settings_settings_client_tsx.txt_92")}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 7: Uploads Policy */}
      {activeTab === "tab-uploads" && (
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-4 bg-primary rounded-full"></span>
            <div>
              <h2 className="font-headline-md text-headline-md text-primary font-bold">
                {t("pages.admin_settings_settings_client_tsx.txt_93")}</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {t("pages.admin_settings_settings_client_tsx.txt_94")}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-primary">photo_library</span>
                  <span className="font-headline-sm text-headline-sm text-primary">{t("pages.admin_settings_settings_client_tsx.txt_95")}</span>
                </div>
                <span className="font-label-sm text-label-sm bg-surface-container-high px-2 py-0.5 rounded-full text-primary font-bold">
                  Visual Assets
                </span>
              </div>
              <div className="space-y-2 mt-2">
                <div className="flex items-center justify-between bg-surface-container-lowest p-2.5 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface">{t("pages.admin_settings_settings_client_tsx.txt_96")}</span>
                  <span className="font-label-md text-label-md text-primary font-bold">JPG, JPEG, PNG, WEBP</span>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest p-2.5 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface">{t("pages.admin_settings_settings_client_tsx.txt_97")}</span>
                  <span className="font-numerical-data text-numerical-data text-primary">{t("pages.admin_settings_settings_client_tsx.txt_10_mb")}</span>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest p-2.5 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface">{t("pages.admin_settings_settings_client_tsx.txt_99")}</span>
                  <span className="font-numerical-data text-numerical-data text-primary">{t("pages.admin_settings_settings_client_tsx.txt_100")}</span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl flex flex-col gap-space-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[20px] text-primary">description</span>
                  <span className="font-headline-sm text-headline-sm text-primary">{t("pages.admin_settings_settings_client_tsx.txt_101")}</span>
                </div>
                <span className="font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed px-2 py-0.5 rounded-full font-bold">
                  Legal Deeds
                </span>
              </div>
              <div className="space-y-2 mt-2">
                <div className="flex items-center justify-between bg-surface-container-lowest p-2.5 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface">{t("pages.admin_settings_settings_client_tsx.txt_102")}</span>
                  <span className="font-label-md text-label-md text-primary font-bold">PDF, JPG (High Res)</span>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest p-2.5 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface">{t("pages.admin_settings_settings_client_tsx.txt_103")}</span>
                  <span className="font-numerical-data text-numerical-data text-primary">{t("pages.admin_settings_settings_client_tsx.txt_25_mb")}</span>
                </div>
                <div className="flex items-center justify-between bg-surface-container-lowest p-2.5 rounded-lg">
                  <span className="font-body-md text-body-md text-on-surface">{t("pages.admin_settings_settings_client_tsx.txt_105")}</span>
                  <span className="font-label-md text-label-md text-secondary font-bold">Cloudinary Authenticated Vault</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 8: System Backup (Read-only) */}
      {activeTab === "tab-backup" && (
        <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col gap-space-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-4 bg-primary-container rounded-full"></span>
              <div>
                <h2 className="font-headline-md text-headline-md text-primary font-bold">
                  {t("pages.admin_settings_settings_client_tsx.txt_read-only")}</h2>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {t("pages.admin_settings_settings_client_tsx.txt_cloudflare_d1_-")}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-high text-primary rounded-full font-label-sm text-label-sm font-bold w-fit">
              <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
              {t("pages.admin_settings_settings_client_tsx.txt_aes-256_gcm")}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            <div className="bg-surface-container-low p-space-md rounded-xl">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-bold">
                {t("pages.admin_settings_settings_client_tsx.txt_109")}</span>
              <div className="font-headline-sm text-headline-sm text-primary mt-1">Cloudflare D1 (SQLite)</div>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">
                {t("pages.admin_settings_settings_client_tsx.txt_-")}</span>
            </div>
            <div className="bg-surface-container-low p-space-md rounded-xl">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-bold">
                {t("pages.admin_settings_settings_client_tsx.txt_110")}</span>
              <div className="font-headline-sm text-headline-sm text-primary mt-1">Cloudinary Storage</div>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">{t("pages.admin_settings_settings_client_tsx.txt_111")}</span>
            </div>
            <div className="bg-surface-container-low p-space-md rounded-xl">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase font-bold">
                {t("pages.admin_settings_settings_client_tsx.txt_112")}</span>
              <div className="font-headline-sm text-headline-sm text-primary mt-1">{t("pages.admin_settings_settings_client_tsx.txt_113")}</div>
              <span className="font-body-sm text-body-sm text-on-surface-variant mt-1 block">{t("pages.admin_settings_settings_client_tsx.txt_114")}</span>
            </div>
          </div>
        </div>
      )}

      {/* Operational Footer Metadata */}
      <div className="flex flex-col sm:flex-row items-center justify-between p-space-md bg-surface-container-lowest rounded-xl shadow-sm text-on-surface-variant font-body-sm text-body-sm gap-2">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
          <span>
            {t("pages.admin_settings_settings_client_tsx.txt_115")}<strong>PropertyDesk Master Admin</strong>
          </span>
        </div>
        <div className="font-numerical-data text-numerical-data text-primary">
          Active Security Level: L5 Institutional Enforced
        </div>
      </div>
    </div>
  );
}

