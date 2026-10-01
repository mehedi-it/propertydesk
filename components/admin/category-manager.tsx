"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n";
import { Icon } from "@/components/ui";
import type { CategoryNode } from "@/lib/categories";

interface CategoryManagerProps {
  initialTree: CategoryNode[];
}

export function CategoryManager({ initialTree }: CategoryManagerProps) {
  const { locale } = useLanguage();
  const isBn = locale === "bn";

  const [tree, setTree] = useState<CategoryNode[]>(initialTree);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null);

  // Form state for adding / editing
  const [editingId, setEditingId] = useState<string | null>(null);
  const [parentId, setParentId] = useState<string>("");
  const [nameBn, setNameBn] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [icon, setIcon] = useState("category");
  const [sortOrder, setSortOrder] = useState<number>(1);
  const [isActive, setIsActive] = useState<boolean>(true);

  const refreshTree = async () => {
    const res = await fetch("/api/admin/categories", { cache: "no-store" });
    const data = (await res.json()) as { categories?: CategoryNode[] };
    if (data.categories) setTree(data.categories);
  };

  const resetForm = () => {
    setEditingId(null);
    setParentId("");
    setNameBn("");
    setNameEn("");
    setIcon("category");
    setSortOrder(tree.length + 1);
    setIsActive(true);
  };

  const handleEdit = (node: CategoryNode) => {
    setEditingId(node.id);
    setParentId(node.parent_id || "");
    setNameBn(node.name_bn);
    setNameEn(node.name_en);
    setIcon(node.icon || "category");
    setSortOrder(node.sort_order);
    setIsActive(node.is_active === 1);
    setFeedback(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      const payload = {
        id: editingId || undefined,
        parent_id: parentId || null,
        name_bn: nameBn,
        name_en: nameEn,
        icon,
        sort_order: Number(sortOrder),
        is_active: isActive ? 1 : 0,
      };

      const res = await fetch("/api/admin/categories", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { success?: boolean; error?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Operation failed");
      }

      await refreshTree();
      resetForm();
      setFeedback({
        type: "success",
        message: isBn
          ? "ক্যাটাগরি সফলভাবে সংরক্ষণ ও প্রকাশিত হয়েছে!"
          : "Category saved and published!",
      });
    } catch (err: any) {
      setFeedback({
        type: "error",
        message: err?.message || (isBn ? "সংরক্ষণ ব্যর্থ হয়েছে" : "Failed to save category"),
      });
    } finally {
      setLoading(false);
    }
  };

  const handleToggleActive = async (node: CategoryNode) => {
    setLoading(true);
    try {
      await fetch("/api/admin/categories", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: node.id, is_active: node.is_active === 1 ? 0 : 1 }),
      });
      await refreshTree();
    } finally {
      setLoading(false);
    }
  };

  const handleMove = async (list: CategoryNode[], index: number, direction: -1 | 1) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= list.length) return;

    const current = list[index];
    const swapWith = list[targetIdx];
    setLoading(true);
    try {
      await Promise.all([
        fetch("/api/admin/categories", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: current.id, sort_order: targetIdx + 1 }),
        }),
        fetch("/api/admin/categories", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: swapWith.id, sort_order: index + 1 }),
        }),
      ]);
      await refreshTree();
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (node: CategoryNode) => {
    const msg = isBn
      ? `"${node.name_bn}" ক্যাটাগরিটি মুছে ফেলতে চান?`
      : `Delete category "${node.name_en}"?`;
    if (!window.confirm(msg)) return;
    setLoading(true);
    try {
      await fetch(`/api/admin/categories?id=${encodeURIComponent(node.id)}`, {
        method: "DELETE",
      });
      await refreshTree();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left 7 Cols: Hierarchical Tree */}
      <div className="lg:col-span-7 space-y-4">
        {tree.map((parent, pIdx) => (
          <div
            key={parent.id}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
          >
            {/* Main Category Row */}
            <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#0F2A4A] text-[#FEBB2B] flex items-center justify-center">
                  <Icon name={parent.icon || "category"} className="text-[20px]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-base">
                      {parent.name_bn}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">
                      ({parent.name_en})
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        parent.is_active === 1
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {parent.is_active === 1 ? (isBn ? "সক্রিয়" : "Active") : (isBn ? "নিষ্ক্রিয়" : "Inactive")}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    ID: {parent.id} • Order: {parent.sort_order}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={loading || pIdx === 0}
                  onClick={() => handleMove(tree, pIdx, -1)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                  title="Move Up"
                >
                  <Icon name="arrow_upward" className="text-[16px]" />
                </button>
                <button
                  type="button"
                  disabled={loading || pIdx === tree.length - 1}
                  onClick={() => handleMove(tree, pIdx, 1)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                  title="Move Down"
                >
                  <Icon name="arrow_downward" className="text-[16px]" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setParentId(parent.id);
                    setSortOrder(parent.children.length + 1);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-[#0F2A4A]/10 text-[#0F2A4A] hover:bg-[#0F2A4A]/20 text-xs font-bold cursor-pointer flex items-center gap-1"
                >
                  <Icon name="add" className="text-[15px]" />
                  <span>{isBn ? "সাব-ক্যাটাগরি" : "Sub"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleEdit(parent)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  title="Edit"
                >
                  <Icon name="edit" className="text-[16px]" />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleActive(parent)}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                  title="Toggle Active"
                >
                  <Icon name={parent.is_active === 1 ? "visibility" : "visibility_off"} className="text-[16px]" />
                </button>
              </div>
            </div>

            {/* Sub-Categories */}
            <div className="divide-y divide-slate-100">
              {parent.children.length === 0 ? (
                <div className="px-5 py-3 text-xs text-slate-400">
                  {isBn ? "কোনো সাব-ক্যাটাগরি নেই" : "No sub-categories yet"}
                </div>
              ) : (
                parent.children.map((sub, sIdx) => (
                  <div
                    key={sub.id}
                    className="px-5 py-3 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50/50"
                  >
                    <div className="flex items-center gap-3 pl-3 border-l-2 border-[#FEBB2B]">
                      <Icon name={sub.icon || "subdirectory_arrow_right"} className="text-[18px] text-slate-500" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm text-slate-800">{sub.name_bn}</span>
                          <span className="text-xs text-slate-500">({sub.name_en})</span>
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                              sub.is_active === 1
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {sub.is_active === 1 ? (isBn ? "সক্রিয়" : "Active") : (isBn ? "নিষ্ক্রিয়" : "Inactive")}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">
                          ID: {sub.id} • Order: {sub.sort_order}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={loading || sIdx === 0}
                        onClick={() => handleMove(parent.children, sIdx, -1)}
                        className="p-1 rounded border border-slate-200 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                      >
                        <Icon name="arrow_upward" className="text-[14px]" />
                      </button>
                      <button
                        type="button"
                        disabled={loading || sIdx === parent.children.length - 1}
                        onClick={() => handleMove(parent.children, sIdx, 1)}
                        className="p-1 rounded border border-slate-200 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
                      >
                        <Icon name="arrow_downward" className="text-[14px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEdit(sub)}
                        className="p-1 rounded border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                      >
                        <Icon name="edit" className="text-[14px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleActive(sub)}
                        className="p-1 rounded border border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                      >
                        <Icon name={sub.is_active === 1 ? "visibility" : "visibility_off"} className="text-[14px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(sub)}
                        className="p-1 rounded border border-rose-200 hover:bg-rose-50 text-rose-600 cursor-pointer"
                      >
                        <Icon name="delete" className="text-[14px]" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Right 5 Cols: Add / Edit Form */}
      <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sticky top-20">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h2 className="font-bold text-base text-[#0F2A4A]">
            {editingId
              ? isBn
                ? "ক্যাটাগরি সম্পাদনা"
                : "Edit Category"
              : isBn
              ? "নতুন ক্যাটাগরি / সাব-ক্যাটাগরি যোগ করুন"
              : "Add Category / Sub-Category"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              {isBn ? "নতুন ফর্ম" : "Reset"}
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {isBn ? "প্যারেন্ট ক্যাটাগরি (মূল ক্যাটাগরি হলে ফাঁকা রাখুন)" : "Parent Category (blank for Main Category)"}
            </label>
            <select
              value={parentId}
              onChange={(e) => setParentId(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F2A4A]"
            >
              <option value="">{isBn ? "— মূল ক্যাটাগরি (Main Category) —" : "— Main Category —"}</option>
              {tree.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name_bn} ({p.name_en})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {isBn ? "বাংলা নাম *" : "Bangla Name *"}
            </label>
            <input
              type="text"
              required
              value={nameBn}
              onChange={(e) => setNameBn(e.target.value)}
              placeholder="যেমন: ডুপ্লেক্স ফ্ল্যাট"
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F2A4A]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {isBn ? "ইংরেজি নাম *" : "English Name *"}
            </label>
            <input
              type="text"
              required
              value={nameEn}
              onChange={(e) => setNameEn(e.target.value)}
              placeholder="e.g. Duplex Flat"
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F2A4A]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isBn ? "সিরিয়াল ক্রম (Sort Order)" : "Sort Order"}
              </label>
              <input
                type="number"
                min={1}
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F2A4A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isBn ? "আইকন (Material Symbol)" : "Icon Name"}
              </label>
              <input
                type="text"
                value={icon}
                onChange={(e) => setIcon(e.target.value)}
                placeholder="apartment"
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F2A4A]"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 accent-[#0F2A4A] rounded"
            />
            <span>{isBn ? "পাবলিক মেনু ও সার্চে সক্রিয় রাখুন" : "Active on public menus & search"}</span>
          </label>

          {feedback && (
            <div
              className={`p-3 rounded-xl text-xs font-medium border ${
                feedback.type === "success"
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-rose-50 text-rose-800 border-rose-200"
              }`}
            >
              {feedback.message}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl bg-[#0F2A4A] text-white hover:bg-[#00152F] font-bold text-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            {loading
              ? isBn
                ? "সংরক্ষণ হচ্ছে..."
                : "Saving..."
              : editingId
              ? isBn
                ? "পরিবর্তন সংরক্ষণ করুন"
                : "Update Category"
              : isBn
              ? "ক্যাটাগরি যোগ করুন"
              : "Add Category"}
          </button>
        </form>
      </div>
    </div>
  );
}
