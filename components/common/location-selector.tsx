"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useLanguage } from "@/lib/i18n";
import type { ThanaItem, LocationAreaItem } from "@/lib/locations";

interface LocationSelectorProps {
  initialThanas?: ThanaItem[];
  initialAreas?: LocationAreaItem[];
  thanaFieldName?: string;
  areaFieldName?: string;
  upazilaFieldName?: string;
  areaTextFieldName?: string;
  required?: boolean;
  showAllOption?: boolean;
  className?: string;
}

export function LocationSelector({
  initialThanas = [],
  initialAreas = [],
  thanaFieldName = "thana_id",
  areaFieldName = "location_area_id",
  upazilaFieldName = "upazila",
  areaTextFieldName = "area",
  required = false,
  showAllOption = true,
  className = "",
}: LocationSelectorProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [thanas, setThanas] = useState<ThanaItem[]>(initialThanas);
  const [areas, setAreas] = useState<LocationAreaItem[]>(initialAreas);
  const [selectedThanaId, setSelectedThanaId] = useState<string>("");
  const [selectedAreaId, setSelectedAreaId] = useState<string>("");
  const [areaSearch, setAreaSearch] = useState<string>("");

  useEffect(() => {
    if (initialThanas.length > 0 && initialAreas.length > 0) return;
    fetch("/api/locations")
      .then((r) => r.json())
      .then((d: any) => {
        if (Array.isArray(d?.thanas)) setThanas(d.thanas);
        if (Array.isArray(d?.areas)) setAreas(d.areas);
      })
      .catch(() => {});
  }, [initialThanas.length, initialAreas.length]);

  const filteredAreas = useMemo(() => {
    const q = areaSearch.toLowerCase().trim();
    return areas.filter((a) => {
      if (selectedThanaId && a.thana_id !== Number(selectedThanaId)) return false;
      if (!q) return true;
      return a.name_bn.toLowerCase().includes(q) || a.name_en.toLowerCase().includes(q);
    });
  }, [areas, selectedThanaId, areaSearch]);

  const selectedThanaObj = thanas.find((t) => String(t.id) === selectedThanaId);
  const selectedAreaObj = areas.find((a) => String(a.id) === selectedAreaId);

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${className}`}>
      {/* Hidden compatibility fields for upazila / area */}
      <input
        type="hidden"
        name={upazilaFieldName}
        value={selectedThanaObj ? (isEn ? selectedThanaObj.name_en : selectedThanaObj.name_bn) : ""}
      />
      <input
        type="hidden"
        name={areaTextFieldName}
        value={selectedAreaObj ? (isEn ? selectedAreaObj.name_en : selectedAreaObj.name_bn) : ""}
      />

      {/* Thana / Police Station */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          {isEn ? "Police Station / Thana" : "থানা / পুলিশ স্টেশন"}
        </label>
        <div className="relative flex items-center">
          <span className="material-symbols-outlined text-[20px] text-slate-400 absolute left-3.5 pointer-events-none">
            local_police
          </span>
          <select
            name={thanaFieldName}
            required={required}
            value={selectedThanaId}
            onChange={(e) => {
              setSelectedThanaId(e.target.value);
              setSelectedAreaId("");
              setAreaSearch("");
            }}
            className="w-full h-12 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:bg-white focus:border-[#0F2A4A] focus:outline-none transition-all cursor-pointer"
          >
            <option value="">
              {showAllOption
                ? isEn
                  ? "All Thanas (Chattogram)"
                  : "সকল থানা (চট্টগ্রাম)"
                : isEn
                ? "Select Thana"
                : "থানা নির্বাচন করুন"}
            </option>
            {thanas.map((t) => (
              <option key={t.id} value={String(t.id)}>
                {isEn ? t.name_en : t.name_bn}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Area — Auto Filtered by Thana */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            {isEn ? "Area (Auto Filter)" : "এলাকা (অটো ফিল্টার)"}
          </label>
          {selectedThanaId && (
            <input
              type="text"
              value={areaSearch}
              onChange={(e) => setAreaSearch(e.target.value)}
              placeholder={isEn ? "Quick filter..." : "খুঁজুন..."}
              className="px-2 py-0.5 text-[11px] bg-slate-100 border border-slate-200 rounded-md w-24 focus:outline-none focus:border-[#0F2A4A]"
            />
          )}
        </div>
        <div className="relative flex items-center">
          <span className="material-symbols-outlined text-[20px] text-slate-400 absolute left-3.5 pointer-events-none">
            location_on
          </span>
          <select
            name={areaFieldName}
            required={required}
            value={selectedAreaId}
            onChange={(e) => setSelectedAreaId(e.target.value)}
            className="w-full h-12 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm font-medium focus:bg-white focus:border-[#0F2A4A] focus:outline-none transition-all cursor-pointer"
          >
            <option value="">
              {showAllOption
                ? isEn
                  ? "All Areas"
                  : "সকল এলাকা"
                : isEn
                ? "Select Area"
                : "এলাকা নির্বাচন করুন"}
            </option>
            {filteredAreas.map((a) => (
              <option key={a.id} value={String(a.id)}>
                {isEn ? a.name_en : a.name_bn}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
