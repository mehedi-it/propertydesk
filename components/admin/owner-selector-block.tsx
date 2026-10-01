"use client";

import { useState, useMemo } from "react";
import { useLanguage } from "@/lib/i18n";

export type SelectableUser = {
  id: string;
  name: string;
  mobile: string;
  role: string;
  account_status: string;
};

interface OwnerSelectorBlockProps {
  usersList: SelectableUser[];
  adminId: string;
  defaultOwnerId?: string;
  compact?: boolean;
}

export function OwnerSelectorBlock({
  usersList,
  adminId,
  defaultOwnerId,
  compact = false,
}: OwnerSelectorBlockProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [ownerMode, setOwnerMode] = useState<"existing" | "create_new">("existing");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(defaultOwnerId || adminId);
  const [newRole, setNewRole] = useState<"seller" | "agent">("seller");

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return usersList;
    return usersList.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.mobile.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    );
  }, [usersList, searchQuery]);

  const selectedUser = useMemo(
    () => usersList.find((u) => u.id === selectedUserId),
    [usersList, selectedUserId]
  );

  return (
    <div className={`rounded-xl bg-surface-container-low border border-surface-container ${compact ? "p-3 space-y-3" : "p-space-md space-y-space-md"}`}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-primary font-bold text-label-lg">
          <span className="material-symbols-outlined text-secondary text-[20px]">assignment_ind</span>
          <span>
            {isEn
              ? "Property Owner / Information Provider"
              : "প্রপার্টি মালিক / তথ্য প্রদানকারী (Owner / Source)"}
          </span>
        </div>

        {/* Mode Selector Tabs */}
        <div className="inline-flex rounded-lg bg-surface-container p-1 gap-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setOwnerMode("existing")}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer ${
              ownerMode === "existing"
                ? "bg-primary text-on-primary shadow-xs"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">group</span>
            <span>{isEn ? "Existing Account" : "পুরাতন অ্যাকাউন্ট"}</span>
          </button>
          <button
            type="button"
            onClick={() => setOwnerMode("create_new")}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1 cursor-pointer ${
              ownerMode === "create_new"
                ? "bg-primary text-on-primary shadow-xs"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            <span className="material-symbols-outlined text-[15px]">person_add</span>
            <span>{isEn ? "Create New Inline" : "নতুন অ্যাকাউন্ট তৈরি"}</span>
          </button>
        </div>
      </div>

      <input type="hidden" name="owner_mode" value={ownerMode} />

      {ownerMode === "existing" ? (
        <div className="space-y-2.5">
          {/* Quick Search Filter */}
          <div className="relative">
            <span className="material-symbols-outlined absolute left-2.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[17px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? "Filter users by name, mobile, or role..."
                  : "নাম, মোবাইল নম্বর বা ভূমিকা দিয়ে খুঁজুন..."
              }
              className="w-full h-9 pl-8 pr-3 bg-surface-container-lowest rounded-lg text-xs border border-surface-container focus:outline-none focus:border-primary"
            />
          </div>

          <select
            id="owner_user_id"
            name="owner_user_id"
            value={selectedUserId}
            onChange={(e) => setSelectedUserId(e.target.value)}
            required
            className="w-full h-11 px-3 bg-surface-container-lowest rounded-lg text-sm font-medium border border-surface-container focus:outline-none focus:border-primary"
          >
            <option value={adminId}>
              {isEn ? "PropertyDesk Direct (Admin Owned)" : "প্রপার্টিডেস্ক সরাসরি (PropertyDesk Direct)"}
            </option>
            {filteredUsers.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name} ({u.role}) — {u.mobile}
                {u.account_status !== "approved" ? ` [${u.account_status.toUpperCase()}]` : ""}
              </option>
            ))}
          </select>

          {selectedUser && selectedUser.account_status !== "approved" && (
            <div className="flex items-center gap-2 p-2 rounded-lg bg-secondary-container/40 text-xs text-primary font-semibold">
              <span className="material-symbols-outlined text-[16px] text-secondary">check_circle</span>
              <span>
                {isEn
                  ? `This ${selectedUser.account_status} user will be automatically approved when saved.`
                  : `এই অপেক্ষমাণ অ্যাকাউন্টটি সংরক্ষণ করার সাথে সাথে স্বয়ংক্রিয়ভাবে অনুমোদিত হয়ে যাবে।`}
              </span>
            </div>
          )}

          <p className="text-xs text-on-surface-variant">
            {isEn
              ? "Admin will be linked as the representing submitter/agent so the assigned owner can track this listing in their dashboard."
              : "অ্যাডমিন প্রতিনিধি হিসেবে যুক্ত থাকবেন এবং অ্যাসাইনকৃত মালিক/এজেন্ট তার ড্যাশবোর্ড থেকে লিস্টিং স্ট্যাটাস দেখতে পারবেন।"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-primary" htmlFor="new_owner_name">
              {isEn ? "Full Name" : "পূর্ণ নাম"} <span className="text-error">*</span>
            </label>
            <input
              id="new_owner_name"
              name="new_owner_name"
              type="text"
              required={ownerMode === "create_new"}
              placeholder={isEn ? "e.g. Md. Rafiqul Islam" : "যেমন: মোঃ রফিকুল ইসলাম"}
              className="h-10 px-3 bg-surface-container-lowest rounded-lg text-sm border border-surface-container focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-primary" htmlFor="new_owner_mobile">
              {isEn ? "BD Mobile Number" : "মোবাইল নম্বর (BD)"} <span className="text-error">*</span>
            </label>
            <input
              id="new_owner_mobile"
              name="new_owner_mobile"
              type="tel"
              required={ownerMode === "create_new"}
              placeholder="017XXXXXXXX"
              className="h-10 px-3 bg-surface-container-lowest rounded-lg text-sm font-numerical-data border border-surface-container focus:outline-none focus:border-primary"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-primary" htmlFor="new_owner_role">
              {isEn ? "Account Role" : "অ্যাকাউন্টের ধরন"} <span className="text-error">*</span>
            </label>
            <select
              id="new_owner_role"
              name="new_owner_role"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value === "agent" ? "agent" : "seller")}
              className="h-10 px-3 bg-surface-container-lowest rounded-lg text-sm border border-surface-container focus:outline-none focus:border-primary"
            >
              <option value="seller">
                {isEn ? "Seller (Landowner / Property Owner)" : "বিক্রেতা / জমির মালিক (Seller)"}
              </option>
              <option value="agent">
                {isEn ? "Agent / Media / Informant" : "এজেন্ট / মিডিয়া / তথ্য প্রদানকারী (Agent)"}
              </option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-primary" htmlFor="new_owner_company">
              {isEn ? "Company / Source Reference (Optional)" : "প্রতিষ্ঠান / সোর্স পরিচিতি (ঐচ্ছিক)"}
            </label>
            <input
              id="new_owner_company"
              name="new_owner_company"
              type="text"
              placeholder={newRole === "agent" ? "e.g. Independent / Media / Agency" : isEn ? "Optional note" : "ঐচ্ছিক সোর্স নোট"}
              className="h-10 px-3 bg-surface-container-lowest rounded-lg text-sm border border-surface-container focus:outline-none focus:border-primary"
            />
          </div>

          <div className="md:col-span-2 text-xs text-secondary font-medium flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[15px]">check_circle</span>
            <span>
              {isEn
                ? "If this mobile is new, an approved account + 6-character login PIN will be generated and welcome SMS queued automatically."
                : "মোবাইল নম্বরটি নতুন হলে স্বয়ংক্রিয়ভাবে অনুমোদিত অ্যাকাউন্ট তৈরি হবে, ৬-অক্ষরের পিন জেনারেট হবে এবং ওয়েলকাম এসএমএস কিউ হবে।"}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

