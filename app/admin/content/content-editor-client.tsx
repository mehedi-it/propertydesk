"use client";

import { useLanguage } from "@/lib/i18n";
import { useState, useEffect } from "react";
import {
  CONTENT_REGISTRY,
  PAGE_GROUPS,
  ContentRegistryItem,
  getRegistryItem,
} from "@/lib/content/registry";
import {
  adminSaveSectionContentAction,
  adminRestoreContentAction,
  adminGetContentHistoryAction,
} from "@/lib/actions/content";
import { renderSafeMarkup } from "@/lib/content/markup";

interface Props {
  initialValues: Record<string, string>;
  initialPage: string;
  initialKey?: string;
  initialLang: "bn" | "en";
}

export function ContentEditorClient({
  initialValues,
  initialPage,
  initialKey,
  initialLang,
}: Props) {
  const { t } = useLanguage();
  const [activePage, setActivePage] = useState<string>(initialPage);
  const [lang, setLang] = useState<"bn" | "en">(initialLang);
  const [values, setValues] = useState<Record<string, string>>(initialValues);
  const [dirtyKeys, setDirtyKeys] = useState<Set<string>>(new Set());
  const [savingSection, setSavingSection] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [selectedKeyForHistory, setSelectedKeyForHistory] = useState<string | null>(initialKey || null);
  const [historyItems, setHistoryItems] = useState<
    Array<{ id: string; userId: string | null; previousValue: string; updatedValue: string; createdAt: number }>
  >([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  // Group registry items for active page by section
  const pageItems = Object.values(CONTENT_REGISTRY).filter((it) => it.page === activePage);
  const sections = Array.from(new Set(pageItems.map((it) => it.section)));

  // Load history when a key is selected
  useEffect(() => {
    if (selectedKeyForHistory) {
      setIsLoadingHistory(true);
      adminGetContentHistoryAction(selectedKeyForHistory, lang)
        .then((items) => setHistoryItems(items))
        .catch(() => setHistoryItems([]))
        .finally(() => setIsLoadingHistory(false));
    } else {
      setHistoryItems([]);
    }
  }, [selectedKeyForHistory, lang]);

  const handleFieldChange = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    setDirtyKeys((prev) => new Set(prev).add(key));
  };

  const handleResetToDefault = (item: ContentRegistryItem) => {
    const defaultVal = lang === "en" && item.defaultEn ? item.defaultEn : item.defaultBn;
    setValues((prev) => ({ ...prev, [item.key]: defaultVal }));
    setDirtyKeys((prev) => new Set(prev).add(item.key));
  };

  const handleSaveSection = async (section: string) => {
    setSavingSection(section);
    setStatusMessage(null);

    const sectionItems = pageItems.filter((it) => it.section === section);
    const formData = new FormData();
    formData.append("lang", lang);
    formData.append("page", activePage);
    formData.append("section", section);

    for (const item of sectionItems) {
      formData.append(item.key, values[item.key] ?? "");
    }

    const res = await adminSaveSectionContentAction(formData);
    setSavingSection(null);

    if (res.ok) {
      setStatusMessage({ type: "success", text: `সেকশন '${section}' সফলভাবে সংরক্ষিত হয়েছে` });
      setDirtyKeys((prev) => {
        const next = new Set(prev);
        sectionItems.forEach((it) => next.delete(it.key));
        return next;
      });
      if (selectedKeyForHistory) {
        adminGetContentHistoryAction(selectedKeyForHistory, lang).then(setHistoryItems);
      }
    } else {
      setStatusMessage({ type: "error", text: res.error || "সংরক্ষণ ব্যর্থ হয়েছে" });
    }
  };

  const handleRestore = async (auditId: string) => {
    if (!confirm("আপনি কি নিশ্চিত যে পূর্ববর্তী এই সংস্করণটি পুনর্বহাল করতে চান?")) return;
    setStatusMessage(null);
    const res = await adminRestoreContentAction(auditId);
    if (res.ok) {
      setStatusMessage({ type: "success", text: "সফলভাবে পূর্ববর্তী সংস্করণ পুনরুদ্ধার করা হয়েছে" });
      if (selectedKeyForHistory) {
        // Refresh values
        adminGetContentHistoryAction(selectedKeyForHistory, lang).then((history) => {
          setHistoryItems(history);
          if (history.length > 0) {
            setValues((prev) => ({ ...prev, [selectedKeyForHistory]: history[0].updatedValue }));
          }
        });
      }
    } else {
      setStatusMessage({ type: "error", text: res.error || "পুনরুদ্ধার করা যায়নি" });
    }
  };

  const hasUnsavedChanges = dirtyKeys.size > 0;

  return (
    <div className="flex flex-col gap-space-lg w-full">
      {/* Top Banner & Control Ribbon */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md bg-surface-container-lowest p-space-lg rounded-xl shadow-sm border border-surface-container">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary-container text-secondary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[20px]">edit_note</span>
            </span>
            <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
              Visual CMS &amp; Static Text Registry
            </span>
          </div>
          <h1 className="font-headline-md text-headline-md text-primary font-bold">
            {t("pages.admin_content_content_editor_client_tsx.txt_1")}{" "}
            <span className="font-body-md text-body-md text-on-surface-variant font-normal">
              (Live Content Management &amp; Audit Log Engine)
            </span>
          </h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {t("pages.admin_content_content_editor_client_tsx.txt_2")}</p>
        </div>

        {/* Language switch & Unsaved Alert */}
        <div className="flex flex-wrap items-center gap-space-sm">
          {hasUnsavedChanges && (
            <div className="px-space-md py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-900 text-xs font-bold flex items-center gap-1.5 animate-pulse">
              <span className="material-symbols-outlined text-[16px]">warning</span>
              <span>{t("pages.admin_content_content_editor_client_tsx.txt_3")}{dirtyKeys.size})</span>
            </div>
          )}

          <div className="inline-flex rounded-lg border border-surface-container p-1 bg-surface-container-low">
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                lang === "bn"
                  ? "bg-primary text-on-primary shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {t("pages.admin_content_content_editor_client_tsx.txt_bn")}</button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                lang === "en"
                  ? "bg-primary text-on-primary shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              English (EN)
            </button>
          </div>
        </div>
      </div>

      {statusMessage && (
        <div
          className={`p-space-md rounded-lg text-sm font-bold flex items-center gap-2 ${
            statusMessage.type === "success"
              ? "bg-secondary-fixed/30 border border-secondary text-primary"
              : "bg-error-container/40 border border-error text-error"
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">
            {statusMessage.type === "success" ? "check_circle" : "error"}
          </span>
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Main Grid: Left Page Picker + Right Forms & Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        {/* Left Column: Page Picker (3 cols) */}
        <div className="lg:col-span-3 bg-surface-container-lowest rounded-xl p-space-md shadow-sm border border-surface-container flex flex-col gap-1 sticky top-20">
          <div className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-secondary">
            {t("pages.admin_content_content_editor_client_tsx.txt_select_page")}</div>
          {PAGE_GROUPS.map((p) => {
            const count = Object.values(CONTENT_REGISTRY).filter((it) => it.page === p.id).length;
            const isSelected = activePage === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  if (hasUnsavedChanges && !confirm("আপনার সংরক্ষণ না করা পরিবর্তন রয়েছে। আপনি কি অন্য পৃষ্ঠায় যেতে চান?")) {
                    return;
                  }
                  setActivePage(p.id);
                  setSelectedKeyForHistory(null);
                }}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-all text-left ${
                  isSelected
                    ? "bg-primary text-on-primary font-bold shadow-xs"
                    : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                }`}
              >
                <span>{p.label}</span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isSelected ? "bg-on-primary/20 text-on-primary" : "bg-surface-container text-on-surface-variant"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Middle Column: Form per section (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-space-lg">
          {sections.map((sectionName) => {
            const items = pageItems.filter((it) => it.section === sectionName);
            const isSaving = savingSection === sectionName;

            return (
              <div
                key={sectionName}
                className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-surface-container flex flex-col gap-space-md"
              >
                {/* Section Header */}
                <div className="flex items-center justify-between border-b border-surface-container pb-space-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-secondary"></span>
                    <h2 className="font-headline-sm text-headline-sm text-primary capitalize font-bold">
                      {t("pages.admin_content_content_editor_client_tsx.txt_6")}{sectionName}
                    </h2>
                    <span className="text-xs text-on-surface-variant">({items.length} {t("pages.admin_content_content_editor_client_tsx.txt_7")}</span>
                  </div>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleSaveSection(sectionName)}
                    className="px-space-md py-1.5 bg-secondary text-on-secondary hover:bg-secondary-fixed transition-all text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-xs disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined text-[16px]">save</span>
                    <span>{isSaving ? "সংরক্ষণ হচ্ছে..." : "সেকশন সংরক্ষণ"}</span>
                  </button>
                </div>

                {/* Fields in section */}
                <div className="flex flex-col gap-space-md">
                  {items.map((item) => {
                    const currentVal = values[item.key] ?? "";
                    const isDirty = dirtyKeys.has(item.key);
                    const defaultVal = lang === "en" && item.defaultEn ? item.defaultEn : item.defaultBn;
                    const isFocused = selectedKeyForHistory === item.key;

                    return (
                      <div
                        key={item.key}
                        id={`field-${item.key}`}
                        className={`flex flex-col gap-1.5 p-space-sm rounded-lg transition-all ${
                          isFocused
                            ? "bg-secondary-fixed/10 ring-2 ring-secondary"
                            : "bg-surface-container-low/40"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-primary flex items-center gap-1">
                            <span>{item.label}</span>
                            {isDirty && (
                              <span className="w-2 h-2 rounded-full bg-amber-500" title="Unsaved changes"></span>
                            )}
                          </label>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedKeyForHistory(item.key)}
                              className="text-[11px] text-secondary hover:underline font-semibold flex items-center gap-0.5"
                            >
                              <span className="material-symbols-outlined text-[12px]">history</span>
                              <span>{t("pages.admin_content_content_editor_client_tsx.txt_8")}</span>
                            </button>
                            <span className="text-outline/40">•</span>
                            <button
                              type="button"
                              onClick={() => handleResetToDefault(item)}
                              className="text-[11px] text-on-surface-variant hover:text-primary transition-colors flex items-center gap-0.5"
                              title="Reset to default copy"
                            >
                              <span className="material-symbols-outlined text-[12px]">restart_alt</span>
                              <span>{t("pages.admin_content_content_editor_client_tsx.txt_9")}</span>
                            </button>
                          </div>
                        </div>

                        {item.type === "text" && (
                          <input
                            type="text"
                            value={currentVal}
                            onChange={(e) => handleFieldChange(item.key, e.target.value)}
                            onFocus={() => setSelectedKeyForHistory(item.key)}
                            maxLength={item.maxLength}
                            className="w-full px-3 py-2 bg-surface-container-lowest border border-surface-container rounded-lg text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary font-body-md"
                          />
                        )}

                        {item.type === "textarea" && (
                          <textarea
                            rows={3}
                            value={currentVal}
                            onChange={(e) => handleFieldChange(item.key, e.target.value)}
                            onFocus={() => setSelectedKeyForHistory(item.key)}
                            maxLength={item.maxLength}
                            className="w-full px-3 py-2 bg-surface-container-lowest border border-surface-container rounded-lg text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary font-body-md"
                          />
                        )}

                        {item.type === "longtext" && (
                          <textarea
                            rows={8}
                            value={currentVal}
                            onChange={(e) => handleFieldChange(item.key, e.target.value)}
                            onFocus={() => setSelectedKeyForHistory(item.key)}
                            className="w-full px-3 py-2 bg-surface-container-lowest border border-surface-container rounded-lg text-sm text-on-surface font-mono text-xs focus:outline-none focus:ring-1 focus:ring-primary"
                          />
                        )}

                        <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
                          <span>
                            {item.allowedPlaceholders ? (
                              <span className="text-secondary font-semibold">
                                {t("pages.admin_content_content_editor_client_tsx.txt_10")}{item.allowedPlaceholders.join(", ")}
                              </span>
                            ) : item.type === "longtext" ? (
                              <span>{t("pages.admin_content_content_editor_client_tsx.txt_h1_h2_bold_textlink")}</span>
                            ) : (
                              <span className="text-outline font-mono">[{item.key}]</span>
                            )}
                          </span>
                          {item.maxLength && (
                            <span className={currentVal.length > item.maxLength ? "text-error font-bold" : ""}>
                              {currentVal.length} / {item.maxLength}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Live Preview & History (3 cols) */}
        <div className="lg:col-span-3 flex flex-col gap-space-md sticky top-20">
          {/* Live Preview Card */}
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm border border-surface-container flex flex-col gap-space-sm">
            <div className="flex items-center justify-between border-b border-surface-container pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">visibility</span>
                <span>{t("pages.admin_content_content_editor_client_tsx.txt_live_preview")}</span>
              </span>
              <span className="text-[10px] text-on-surface-variant font-mono">
                {selectedKeyForHistory || "Select key"}
              </span>
            </div>

            {selectedKeyForHistory ? (
              <div className="p-space-sm bg-surface-container-low/40 rounded-lg max-h-72 overflow-y-auto">
                <div className="text-xs font-bold text-secondary mb-1">
                  {getRegistryItem(selectedKeyForHistory)?.label}
                </div>
                {getRegistryItem(selectedKeyForHistory)?.type === "longtext" ? (
                  <div className="text-xs leading-relaxed">
                    {renderSafeMarkup(values[selectedKeyForHistory] ?? "")}
                  </div>
                ) : (
                  <div className="text-xs text-on-surface font-body-md whitespace-pre-wrap leading-relaxed">
                    {values[selectedKeyForHistory] ?? ""}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-on-surface-variant italic py-4 text-center">
                {t("pages.admin_content_content_editor_client_tsx.txt_13")}</p>
            )}
          </div>

          {/* Audit History & Restore Card */}
          <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm border border-surface-container flex flex-col gap-space-sm">
            <div className="flex items-center justify-between border-b border-surface-container pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">history</span>
                <span>{t("pages.admin_content_content_editor_client_tsx.txt_last_10_changes")}</span>
              </span>
            </div>

            {isLoadingHistory ? (
              <div className="text-xs text-on-surface-variant py-4 text-center">{t("pages.admin_content_content_editor_client_tsx.txt_15")}</div>
            ) : selectedKeyForHistory && historyItems.length > 0 ? (
              <div className="flex flex-col gap-2 max-h-96 overflow-y-auto">
                {historyItems.map((h) => (
                  <div
                    key={h.id}
                    className="p-2 rounded bg-surface-container-low text-xs flex flex-col gap-1 border border-surface-container"
                  >
                    <div className="flex items-center justify-between text-[11px] text-on-surface-variant">
                      <span>{new Date(h.createdAt).toLocaleString("bn-BD")}</span>
                      <button
                        type="button"
                        onClick={() => handleRestore(h.id)}
                        className="px-2 py-0.5 bg-primary text-on-primary hover:bg-primary-container text-[10px] font-bold rounded transition-all"
                      >
                        {t("pages.admin_content_content_editor_client_tsx.txt_16")}</button>
                    </div>
                    <div className="line-clamp-2 text-on-surface text-[11px] italic bg-surface-container-lowest p-1 rounded">
                      "{h.updatedValue || "(empty)"}"
                    </div>
                  </div>
                ))}
              </div>
            ) : selectedKeyForHistory ? (
              <p className="text-xs text-on-surface-variant italic py-3 text-center">
                {t("pages.admin_content_content_editor_client_tsx.txt_-")}</p>
            ) : (
              <p className="text-xs text-on-surface-variant italic py-3 text-center">
                {t("pages.admin_content_content_editor_client_tsx.txt_18")}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

