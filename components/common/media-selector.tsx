"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useLanguage } from "@/lib/i18n";
import { Icon } from "@/components/ui";

export interface MediaItem {
  id: string;
  public_id: string;
  url: string;
  filename: string;
  file_size: number;
  mime_type: string;
  folder: string;
  uploaded_by: string;
  role: string;
  uploaded_at: number;
  uploader_name?: string;
}

interface MediaSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (items: MediaItem[]) => void;
  multiple?: boolean;
  initialSelectedIds?: string[];
  folder?: string;
  title?: string;
  acceptSvgIco?: boolean;
}

function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function MediaSelector({
  isOpen,
  onClose,
  onSelect,
  multiple = false,
  initialSelectedIds = [],
  folder = "propertydesk/uploads",
  title,
  acceptSvgIco = false,
}: MediaSelectorProps) {
  const { locale } = useLanguage();
  const isBn = locale === "bn";

  const [activeTab, setActiveTab] = useState<"library" | "upload">("library");
  const [items, setItems] = useState<MediaItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedIds, setSelectedIds] = useState<string[]>(initialSelectedIds);
  const [focusedItem, setFocusedItem] = useState<MediaItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Upload state
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync initial selection only when modal opens
  useEffect(() => {
    if (isOpen) {
      setSelectedIds(initialSelectedIds);
      setActiveTab("library");
      setError(null);
      setUploadError(null);
    }
  }, [isOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchMedia = useCallback(
    async (targetPage: number, append: boolean) => {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      try {
        const params = new URLSearchParams({
          page: String(targetPage),
          limit: "24",
          _t: String(Date.now()),
        });
        if (debouncedQuery) params.set("q", debouncedQuery);

        const res = await fetch(`/api/media?${params.toString()}`, {
          cache: "no-store",
        });
        const data = (await res.json()) as {
          items?: MediaItem[];
          total?: number;
          hasMore?: boolean;
          error?: string;
        };

        if (!res.ok) {
          throw new Error(data.error || "Failed to load media");
        }

        const fetched = data.items || [];
        setItems((prev) => (append ? [...prev, ...fetched] : fetched));
        setTotal(data.total ?? fetched.length);
        setHasMore(Boolean(data.hasMore));
        setPage(targetPage);

        if (!append && fetched.length > 0) {
          setFocusedItem((prev) => prev || fetched[0]);
        }
      } catch (err: any) {
        setError(err?.message || (isBn ? "মিডিয়া লোড করা যায়নি" : "Failed to load media"));
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [debouncedQuery, isBn]
  );

  useEffect(() => {
    if (isOpen) {
      fetchMedia(1, false);
    }
  }, [isOpen, debouncedQuery]); // eslint-disable-line react-hooks/exhaustive-deps

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleSelect = (item: MediaItem) => {
    setFocusedItem(item);
    if (multiple) {
      setSelectedIds((prev) =>
        prev.includes(item.id) ? prev.filter((id) => id !== item.id) : [...prev, item.id]
      );
    } else {
      setSelectedIds([item.id]);
    }
  };

  const handleUploadFile = async (file: File) => {
    setUploading(true);
    setUploadError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      if (folder) formData.append("folder", folder);

      const res = await fetch("/api/media", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as {
        success?: boolean;
        item?: MediaItem;
        error?: string;
      };

      if (!res.ok || !data.success || !data.item) {
        throw new Error(data.error || "Upload failed");
      }

      const uploaded = data.item;
      setItems((prev) => [uploaded, ...prev]);
      setTotal((prev) => prev + 1);
      setFocusedItem(uploaded);

      if (multiple) {
        setSelectedIds((prev) => (prev.includes(uploaded.id) ? prev : [uploaded.id, ...prev]));
      } else {
        setSelectedIds([uploaded.id]);
      }

      setActiveTab("library");
    } catch (err: any) {
      setUploadError(err?.message || (isBn ? "আপলোড ব্যর্থ হয়েছে" : "Upload failed"));
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (item: MediaItem) => {
    const confirmMsg = isBn
      ? `"${item.filename}" স্থায়ীভাবে মুছে ফেলতে চান?`
      : `Permanently delete "${item.filename}"?`;
    if (!window.confirm(confirmMsg)) return;

    setDeletingId(item.id);
    try {
      const res = await fetch(`/api/media/${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Delete failed");
      }

      setItems((prev) => prev.filter((x) => x.id !== item.id));
      setSelectedIds((prev) => prev.filter((id) => id !== item.id));
      setTotal((prev) => Math.max(0, prev - 1));
      if (focusedItem?.id === item.id) {
        setFocusedItem(null);
      }
    } catch (err: any) {
      setError(err?.message || (isBn ? "মুছে ফেলা যায়নি" : "Failed to delete"));
    } finally {
      setDeletingId(null);
    }
  };

  const handleConfirm = () => {
    const chosen = items.filter((item) => selectedIds.includes(item.id));
    onSelect(chosen);
    onClose();
  };

  const acceptTypes = acceptSvgIco
    ? "image/png,image/jpeg,image/webp,image/svg+xml,image/x-icon,image/vnd.microsoft.icon"
    : "image/png,image/jpeg,image/webp";

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title || (isBn ? "মিডিয়া লাইব্রেরি" : "Media Library")}
    >
      <div className="bg-surface-container-lowest w-full max-w-6xl h-[88vh] max-h-[820px] rounded-2xl shadow-2xl border border-outline-variant flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-outline-variant/60 flex items-center justify-between gap-4 bg-surface-container-low/50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center">
              <Icon name="perm_media" className="text-[20px]" />
            </div>
            <div>
              <h2 className="font-bold text-base text-on-surface">
                {title || (isBn ? "মিডিয়া লাইব্রেরি (Media Library)" : "Media Library")}
              </h2>
              <p className="text-xs text-on-surface-variant">
                {isBn
                  ? `মোট ${total}টি ফাইল • ক্লিক করে নির্বাচন করুন বা নতুন আপলোড করুন`
                  : `${total} files • Select existing media or upload a new file`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors cursor-pointer"
            aria-label="Close"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        {/* Tabs & Search Toolbar */}
        <div className="px-5 py-2.5 border-b border-outline-variant/50 flex flex-wrap items-center justify-between gap-3 bg-white">
          <div className="flex items-center gap-1.5 bg-surface-container-low p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab("library")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === "library"
                  ? "bg-primary text-on-primary shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <Icon name="photo_library" className="text-[16px]" />
              <span>{isBn ? "মিডিয়া লাইব্রেরি" : "Media Library"}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("upload")}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 ${
                activeTab === "upload"
                  ? "bg-primary text-on-primary shadow-xs"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              <Icon name="cloud_upload" className="text-[16px]" />
              <span>{isBn ? "নতুন আপলোড" : "Upload New"}</span>
            </button>
          </div>

          {activeTab === "library" && (
            <div className="relative w-full sm:w-72">
              <Icon
                name="search"
                className="text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isBn ? "ফাইলের নাম খুঁজুন..." : "Search by filename..."}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-surface-container-low border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary"
              />
            </div>
          )}
        </div>

        {/* Main Workspace Body */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
          {activeTab === "upload" ? (
            <div className="flex-1 p-6 sm:p-10 flex flex-col items-center justify-center bg-surface-container-low/30">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) handleUploadFile(file);
                }}
                className={`w-full max-w-xl rounded-2xl border-2 border-dashed p-10 text-center transition-all flex flex-col items-center justify-center gap-4 ${
                  dragOver
                    ? "border-primary bg-primary/5"
                    : "border-outline-variant bg-white hover:border-primary/60"
                }`}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Icon
                    name={uploading ? "hourglass_empty" : "cloud_upload"}
                    className="text-[36px]"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-on-surface">
                    {uploading
                      ? isBn
                        ? "ক্লাউডিনারিতে আপলোড হচ্ছে..."
                        : "Uploading to Cloudinary..."
                      : isBn
                      ? "ছবি এখানে ড্র্যাগ করে আনুন অথবা ফাইল বাছাই করুন"
                      : "Drag & drop an image here, or browse"}
                  </h3>
                  <p className="text-xs text-on-surface-variant mt-1">
                    {acceptSvgIco
                      ? isBn
                        ? "সর্বোচ্চ ৫ মেগাবাইট (PNG, JPG, WebP, SVG, ICO)"
                        : "Max 5 MB (PNG, JPG, WebP, SVG, ICO)"
                      : isBn
                      ? "সর্বোচ্চ ৫ মেগাবাইট (PNG, JPG, WebP)"
                      : "Max 5 MB (PNG, JPG, WebP)"}
                  </p>
                </div>

                {uploadError && (
                  <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg">
                    {uploadError}
                  </div>
                )}

                <input
                  ref={fileInputRef}
                  type="file"
                  accept={acceptTypes}
                  className="hidden"
                  disabled={uploading}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleUploadFile(file);
                    e.target.value = "";
                  }}
                />
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 rounded-xl bg-primary text-on-primary hover:bg-primary/90 font-bold text-xs shadow-xs cursor-pointer disabled:opacity-50"
                >
                  {uploading
                    ? isBn
                      ? "অপেক্ষা করুন..."
                      : "Uploading..."
                    : isBn
                    ? "কম্পিউটার থেকে ফাইল বাছাই করুন"
                    : "Select File from Device"}
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Left Grid */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-surface-container-low/20">
                {error && (
                  <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                    {error}
                  </div>
                )}

                {loading ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {Array.from({ length: 10 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="aspect-square rounded-xl bg-surface-container animate-pulse"
                      />
                    ))}
                  </div>
                ) : items.length === 0 ? (
                  <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center p-6">
                    <Icon name="image_not_supported" className="text-[48px] text-outline mb-2" />
                    <p className="text-sm font-semibold text-on-surface">
                      {isBn ? "কোনো মিডিয়া পাওয়া যায়নি" : "No media files found"}
                    </p>
                    <p className="text-xs text-on-surface-variant mt-1 mb-4">
                      {isBn
                        ? "নতুন ছবি যোগ করতে 'নতুন আপলোড' ট্যাবে ক্লিক করুন।"
                        : "Switch to the 'Upload New' tab to upload your first file."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab("upload")}
                      className="px-4 py-2 rounded-lg bg-primary text-on-primary text-xs font-bold cursor-pointer"
                    >
                      {isBn ? "নতুন আপলোড করুন" : "Upload New"}
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
                      {items.map((item) => {
                        const isSelected = selectedIds.includes(item.id);
                        const isFocused = focusedItem?.id === item.id;

                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleSelect(item)}
                            className={`group relative rounded-xl overflow-hidden bg-white border text-left transition-all cursor-pointer flex flex-col ${
                              isSelected
                                ? "border-primary ring-2 ring-primary shadow-md"
                                : isFocused
                                ? "border-secondary ring-1 ring-secondary"
                                : "border-outline-variant/60 hover:border-primary/50"
                            }`}
                          >
                            <div className="relative aspect-square w-full bg-slate-100 overflow-hidden">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={`${item.url}?w=300`}
                                alt={item.filename}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                              />
                              {isSelected && (
                                <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md">
                                  <Icon name="check" className="text-[15px]" />
                                </span>
                              )}
                            </div>
                            <div className="p-2 bg-white border-t border-outline-variant/30">
                              <p className="text-[11px] font-semibold text-on-surface truncate">
                                {item.filename}
                              </p>
                              <p className="text-[10px] text-on-surface-variant font-numerical-data mt-0.5">
                                {new Date(item.uploaded_at).toLocaleDateString(
                                  isBn ? "bn-BD" : "en-US"
                                )}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {hasMore && (
                      <div className="mt-5 flex justify-center">
                        <button
                          type="button"
                          disabled={loadingMore}
                          onClick={() => fetchMedia(page + 1, true)}
                          className="px-4 py-2 rounded-lg border border-outline-variant bg-white hover:bg-surface-container text-xs font-semibold text-on-surface cursor-pointer disabled:opacity-50"
                        >
                          {loadingMore
                            ? isBn
                              ? "লোড হচ্ছে..."
                              : "Loading..."
                            : isBn
                            ? "আরও দেখুন"
                            : "Load More"}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Right Details Pane */}
              <div className="w-full lg:w-72 border-t lg:border-t-0 lg:border-l border-outline-variant/60 bg-white p-4 overflow-y-auto shrink-0">
                <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-3">
                  {isBn ? "ফাইলের বিবরণ (Attachment Details)" : "Attachment Details"}
                </h3>

                {focusedItem ? (
                  <div className="space-y-4">
                    <div className="rounded-xl overflow-hidden border border-outline-variant/50 bg-slate-100 aspect-video flex items-center justify-center">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`${focusedItem.url}?w=500`}
                        alt={focusedItem.filename}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-on-surface-variant block text-[11px]">
                          {isBn ? "ফাইলের নাম" : "Filename"}
                        </span>
                        <span className="font-semibold text-on-surface break-all">
                          {focusedItem.filename}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-on-surface-variant block text-[11px]">
                            {isBn ? "সাইজ" : "Size"}
                          </span>
                          <span className="font-numerical-data font-medium text-on-surface">
                            {formatFileSize(focusedItem.file_size)}
                          </span>
                        </div>
                        <div>
                          <span className="text-on-surface-variant block text-[11px]">
                            {isBn ? "ধরন" : "Type"}
                          </span>
                          <span className="font-mono text-[11px] text-on-surface">
                            {focusedItem.mime_type}
                          </span>
                        </div>
                      </div>

                      <div>
                        <span className="text-on-surface-variant block text-[11px]">
                          {isBn ? "আপলোড করেছেন" : "Uploaded By"}
                        </span>
                        <span className="font-medium text-on-surface">
                          {focusedItem.uploader_name || focusedItem.role} ({focusedItem.role})
                        </span>
                      </div>

                      <div>
                        <span className="text-on-surface-variant block text-[11px]">
                          {isBn ? "আপলোডের তারিখ" : "Uploaded Date"}
                        </span>
                        <span className="font-numerical-data text-on-surface">
                          {new Date(focusedItem.uploaded_at).toLocaleString(
                            isBn ? "bn-BD" : "en-US"
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-outline-variant/40">
                      <button
                        type="button"
                        disabled={deletingId === focusedItem.id}
                        onClick={() => handleDelete(focusedItem)}
                        className="w-full py-2 px-3 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <Icon name="delete" className="text-[16px]" />
                        <span>
                          {deletingId === focusedItem.id
                            ? isBn
                              ? "মুছে ফেলা হচ্ছে..."
                              : "Deleting..."
                            : isBn
                            ? "স্থায়ীভাবে মুছে ফেলুন"
                            : "Delete Permanently"}
                        </span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs text-on-surface-variant">
                    {isBn
                      ? "বিস্তারিত দেখতে যেকোনো একটি ছবিতে ক্লিক করুন।"
                      : "Click any file to view its details."}
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer Action Bar */}
        <div className="px-5 py-3 border-t border-outline-variant/60 bg-surface-container-low/50 flex items-center justify-between gap-3">
          <div className="text-xs text-on-surface-variant font-medium">
            {selectedIds.length > 0
              ? isBn
                ? `${selectedIds.length}টি ফাইল নির্বাচিত হয়েছে`
                : `${selectedIds.length} item(s) selected`
              : isBn
              ? "কোনো ফাইল নির্বাচিত হয়নি"
              : "No file selected"}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-outline-variant bg-white hover:bg-surface-container text-xs font-semibold text-on-surface cursor-pointer"
            >
              {isBn ? "বাতিল" : "Cancel"}
            </button>
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={handleConfirm}
              className="px-5 py-2 rounded-xl bg-primary text-on-primary hover:bg-primary/90 text-xs font-bold shadow-xs cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
            >
              <Icon name="check_circle" className="text-[16px]" />
              <span>
                {isBn
                  ? multiple && selectedIds.length > 1
                    ? `ছবি সিলেক্ট করুন (${selectedIds.length})`
                    : "ছবি সিলেক্ট করুন"
                  : multiple && selectedIds.length > 1
                  ? `Select Images (${selectedIds.length})`
                  : "Select Image"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
