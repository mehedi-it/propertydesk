"use client";

import React, { useState, useMemo } from "react";
import { useLanguage } from "@/lib/i18n";
import { Icon } from "@/components/ui";
import type { ThanaItem, LocationAreaItem } from "@/lib/locations";

interface LocationManagerProps {
  initialThanas: ThanaItem[];
  initialAreas: LocationAreaItem[];
}

export function LocationManager({ initialThanas, initialAreas }: LocationManagerProps) {
  const { locale } = useLanguage();
  const isBn = locale === "bn";

  const [thanas, setThanas] = useState<ThanaItem[]>(initialThanas);
  const [areas, setAreas] = useState<LocationAreaItem[]>(initialAreas);
  const [selectedThanaId, setSelectedThanaId] = useState<number>(initialThanas[0]?.id || 1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  // Add Thana Form
  const [thanaBn, setThanaBn] = useState("");
  const [thanaEn, setThanaEn] = useState("");

  // Add Area Form + Duplicate Verification
  const [areaBn, setAreaBn] = useState("");
  const [areaEn, setAreaEn] = useState("");
  const [adminVerified, setAdminVerified] = useState(false);
  const [requiresVerification, setRequiresVerification] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error" | "warn"; message: string } | null>(null);

  const refreshData = async () => {
    const res = await fetch("/api/admin/locations", { cache: "no-store" });
    const data = (await res.json()) as { thanas?: ThanaItem[]; areas?: LocationAreaItem[] };
    if (data.thanas) setThanas(data.thanas);
    if (data.areas) setAreas(data.areas);
  };

  const filteredAreas = useMemo(() => {
    const q = search.toLowerCase().trim();
    return areas.filter((a) => {
      if (selectedThanaId && a.thana_id !== selectedThanaId) return false;
      if (!q) return true;
      return a.name_bn.toLowerCase().includes(q) || a.name_en.toLowerCase().includes(q);
    });
  }, [areas, selectedThanaId, search]);

  const handleAddThana = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/locations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "thana",
          name_bn: thanaBn,
          name_en: thanaEn,
          sort_order: thanas.length + 1,
        }),
      });
      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) throw new Error(data.error || "Failed");
      setThanaBn("");
      setThanaEn("");
      await refreshData();
      setFeedback({ type: "success", message: isBn ? "নতুন থানা যুক্ত হয়েছে!" : "Thana added!" });
    } catch (err: any) {
      setFeedback({ type: "error", message: err?.message || "Failed" });
    } finally {
      setLoading(false);
    }
  };

  const handleAddArea = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/admin/locations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "area",
          thana_id: selectedThanaId,
          name_bn: areaBn,
          name_en: areaEn,
          adminVerified,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
        requiresAdminVerification?: boolean;
      };
      if (res.status === 409 && data.requiresAdminVerification) {
        setRequiresVerification(true);
        setFeedback({ type: "warn", message: data.error || "Duplicate found in another Thana" });
        return;
      }
      if (!res.ok || !data.success) throw new Error(data.error || "Failed");

      setAreaBn("");
      setAreaEn("");
      setAdminVerified(false);
      setRequiresVerification(false);
      await refreshData();
      setFeedback({ type: "success", message: isBn ? "নতুন এলাকা যুক্ত হয়েছে!" : "Area added!" });
    } catch (err: any) {
      setFeedback({ type: "error", message: err?.message || "Failed" });
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (entity: "thana" | "area", id: number, currentActive: number) => {
    setLoading(true);
    try {
      await fetch("/api/admin/locations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entity, id, is_active: currentActive === 1 ? 0 : 1 }),
      });
      await refreshData();
    } finally {
      setLoading(false);
    }
  };

  const selectedThana = thanas.find((t) => t.id === selectedThanaId);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left 5 Cols: 16 Thanas List + Add Thana */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-bold text-sm text-[#0F2A4A]">
              {isBn ? `চট্টগ্রামের থানাসমূহ (${thanas.length})` : `Chattogram Thanas (${thanas.length})`}
            </h2>
          </div>
          <div className="divide-y divide-slate-100 max-h-[520px] overflow-y-auto">
            {thanas.map((t) => {
              const areaCount = areas.filter((a) => a.thana_id === t.id).length;
              const isSelected = t.id === selectedThanaId;
              return (
                <div
                  key={t.id}
                  onClick={() => {
                    setSelectedThanaId(t.id);
                    setRequiresVerification(false);
                    setAdminVerified(false);
                  }}
                  className={`px-4 py-3 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    isSelected ? "bg-[#0F2A4A] text-white" : "hover:bg-slate-50"
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm">
                      {t.name_bn}{" "}
                      <span className={`text-xs font-normal ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                        ({t.name_en})
                      </span>
                    </div>
                    <div className={`text-[11px] ${isSelected ? "text-[#FEBB2B]" : "text-slate-400"}`}>
                      {isBn ? `${areaCount}টি এলাকা` : `${areaCount} areas`}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggle("thana", t.id, t.is_active);
                    }}
                    className={`p-1.5 rounded-lg ${
                      isSelected ? "hover:bg-white/10 text-white" : "hover:bg-slate-200 text-slate-600"
                    }`}
                    title="Toggle Active"
                  >
                    <Icon name={t.is_active === 1 ? "visibility" : "visibility_off"} className="text-[16px]" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Add New Thana */}
        <form onSubmit={handleAddThana} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3">
          <h3 className="font-bold text-xs text-[#0F2A4A] uppercase tracking-wider">
            {isBn ? "নতুন থানা যোগ করুন" : "Add New Thana"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              required
              value={thanaBn}
              onChange={(e) => setThanaBn(e.target.value)}
              placeholder={isBn ? "বাংলা নাম *" : "Bangla Name *"}
              className="px-3 py-2 text-xs border border-slate-200 rounded-xl"
            />
            <input
              type="text"
              required
              value={thanaEn}
              onChange={(e) => setThanaEn(e.target.value)}
              placeholder={isBn ? "ইংরেজি নাম *" : "English Name *"}
              className="px-3 py-2 text-xs border border-slate-200 rounded-xl"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-xl bg-[#0F2A4A] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            {isBn ? "থানা যোগ করুন" : "Add Thana"}
          </button>
        </form>
      </div>

      {/* Right 7 Cols: Areas for Selected Thana + Add Area */}
      <div className="lg:col-span-7 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h2 className="font-bold text-base text-[#0F2A4A]">
                {selectedThana ? `${selectedThana.name_bn} (${selectedThana.name_en})` : ""}
              </h2>
              <p className="text-xs text-slate-500">
                {isBn ? `মোট ${filteredAreas.length}টি এলাকা` : `${filteredAreas.length} areas`}
              </p>
            </div>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isBn ? "এলাকা খুঁজুন..." : "Search areas..."}
              className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto">
            {filteredAreas.map((area) => (
              <div
                key={area.id}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-semibold text-sm text-slate-900 flex items-center gap-1.5">
                    <span>{area.name_bn}</span>
                    {area.is_verified_duplicate === 1 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                        {isBn ? "যাচাইকৃত ডুপ্লিকেট" : "Verified Multi-Thana"}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500">{area.name_en}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggle("area", area.id, area.is_active)}
                  className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 cursor-pointer"
                >
                  <Icon name={area.is_active === 1 ? "visibility" : "visibility_off"} className="text-[15px]" />
                </button>
              </div>
            ))}
          </div>

          {/* Add New Area Form */}
          <form onSubmit={handleAddArea} className="pt-4 border-t border-slate-100 space-y-3">
            <h3 className="font-bold text-xs text-[#0F2A4A] uppercase tracking-wider">
              {isBn
                ? `${selectedThana?.name_bn || ""}-এ নতুন এলাকা যোগ করুন`
                : `Add Area to ${selectedThana?.name_en || ""}`}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={areaBn}
                onChange={(e) => {
                  setAreaBn(e.target.value);
                  setRequiresVerification(false);
                }}
                placeholder={isBn ? "এলাকার বাংলা নাম *" : "Area Bangla Name *"}
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl"
              />
              <input
                type="text"
                required
                value={areaEn}
                onChange={(e) => setAreaEn(e.target.value)}
                placeholder={isBn ? "এলাকার ইংরেজি নাম *" : "Area English Name *"}
                className="px-3 py-2 text-xs border border-slate-200 rounded-xl"
              />
            </div>

            {requiresVerification && (
              <label className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={adminVerified}
                  onChange={(e) => setAdminVerified(e.target.checked)}
                  className="w-4 h-4 accent-[#0F2A4A]"
                />
                <span>প্রশাসনিক যাচাই সম্পন্ন — একাধিক থানায় অনুমোদন করুন</span>
              </label>
            )}

            {feedback && (
              <div
                className={`p-3 rounded-xl text-xs font-medium border ${
                  feedback.type === "success"
                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                    : feedback.type === "warn"
                    ? "bg-amber-50 text-amber-900 border-amber-200"
                    : "bg-rose-50 text-rose-800 border-rose-200"
                }`}
              >
                {feedback.message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-[#0F2A4A] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {isBn ? "এলাকা সংরক্ষণ করুন" : "Save Area"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
