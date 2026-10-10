"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { Icon } from "@/components/ui";
import { MediaSelector, type MediaItem } from "./media-selector";

interface MediaFieldProps {
  name?: string;
  labelBn?: string;
  labelEn?: string;
  hintBn?: string;
  hintEn?: string;
  multiple?: boolean;
  folder?: string;
  onChange?: (items: MediaItem[]) => void;
}

export function MediaField({
  name = "media_ids",
  labelBn = "ছবি বা ডকুমেন্ট নির্বাচন করুন / আপলোড করুন",
  labelEn = "Select or Upload Media",
  hintBn = "আপনার আপলোড করা মিডিয়া লাইব্রেরি থেকে বাছাই করুন অথবা নতুন ছবি আপলোড করুন",
  hintEn = "Choose from your personal Media Library or upload new files",
  multiple = true,
  folder = "propertydesk/uploads",
  onChange,
}: MediaFieldProps) {
  const { locale } = useLanguage();
  const isBn = locale === "bn";

  const [isOpen, setIsOpen] = useState(false);
  const [selectedItems, setSelectedItems] = useState<MediaItem[]>([]);

  const handleSelect = (items: MediaItem[]) => {
    setSelectedItems(items);
    onChange?.(items);
  };

  const removeItem = (id: string) => {
    const next = selectedItems.filter((item) => item.id !== id);
    setSelectedItems(next);
    onChange?.(next);
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Hidden form value containing JSON array of selected media IDs */}
      <input
        type="hidden"
        name={name}
        value={JSON.stringify(selectedItems.map((i) => i.id))}
      />

      {/* Selected Previews Grid */}
      {selectedItems.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {selectedItems.map((item) => (
            <div
              key={item.id}
              className="relative rounded-xl overflow-hidden border border-outline-variant/60 bg-surface-container-low group"
            >
              <div className="aspect-video w-full bg-slate-100 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${item.url}?w=300`}
                  alt={item.filename}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2 flex items-center justify-between gap-1 bg-white">
                <span className="text-[11px] font-medium text-on-surface truncate">
                  {item.filename}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="p-1 text-error hover:bg-error-container rounded cursor-pointer shrink-0"
                  aria-label="Remove"
                >
                  <Icon name="delete" className="text-[15px]" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Clickable Media Library Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="w-full border-2 border-dashed border-outline-variant hover:border-primary transition-colors rounded-xl p-5 text-center bg-surface-container-low/40 hover:bg-surface-container-low cursor-pointer flex flex-col items-center justify-center gap-1.5"
      >
        <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
          <Icon name="add_photo_alternate" className="text-[26px]" />
        </div>
        <span className="text-sm font-bold text-primary">
          {isBn ? labelBn : labelEn}
        </span>
        <span className="text-xs text-on-surface-variant">
          {isBn ? hintBn : hintEn}
        </span>
        <span className="mt-1 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-on-primary text-[11px] font-bold">
          <Icon name="perm_media" className="text-[14px]" />
          <span>
            {selectedItems.length > 0
              ? isBn
                ? `মিডিয়া পরিবর্তন করুন (${selectedItems.length})`
                : `Change Selected Media (${selectedItems.length})`
              : isBn
              ? "মিডিয়া লাইব্রেরি খুলুন"
              : "Open Media Library"}
          </span>
        </span>
      </button>

      <MediaSelector
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSelect={handleSelect}
        multiple={multiple}
        initialSelectedIds={selectedItems.map((i) => i.id)}
        folder={folder}
      />
    </div>
  );
}
