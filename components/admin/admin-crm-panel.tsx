"use client";

import { useState, useActionState } from "react";
import { useLanguage } from "@/lib/i18n";
import type { AdminCrmData } from "@/lib/serializers/property";
import {
  adminReassignOwnerAction,
  adminAddFollowupAction,
  type PropertyActionState,
} from "@/lib/actions/property";
import { OwnerSelectorBlock, type SelectableUser } from "./owner-selector-block";

interface AdminCrmPanelProps {
  propertyId: string;
  adminId: string;
  currentOwnerId: string;
  ownerName: string | null;
  ownerMobile: string | null;
  ownerEmail: string | null;
  ownerRole: string | null;
  listingAgentName: string | null;
  sourceCompany: string | null;
  adminCrm: AdminCrmData | null;
  usersList: SelectableUser[];
}

export function AdminCrmPanel({
  propertyId,
  adminId,
  currentOwnerId,
  ownerName,
  ownerMobile,
  ownerEmail,
  ownerRole,
  listingAgentName,
  sourceCompany,
  adminCrm,
  usersList,
}: AdminCrmPanelProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [showReassign, setShowReassign] = useState(false);

  const boundReassign = adminReassignOwnerAction.bind(null, propertyId);
  const [reassignState, reassignAction, isReassignPending] = useActionState<
    PropertyActionState,
    FormData
  >(boundReassign, {});

  const boundFollowup = adminAddFollowupAction.bind(null, propertyId);
  const [followupState, followupAction, isFollowupPending] = useActionState<
    PropertyActionState,
    FormData
  >(boundFollowup, {});

  const todayIso = new Date().toISOString().slice(0, 10);
  const nextDate = adminCrm?.next_followup_date || null;
  const isOverdue = Boolean(
    nextDate && adminCrm?.followup_status !== "completed" && nextDate < todayIso
  );
  const isDueToday = Boolean(
    nextDate && adminCrm?.followup_status !== "completed" && nextDate === todayIso
  );

  return (
    <div className="space-y-space-md">
      {/* Owner / Source Reassignment Box */}
      <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm border border-surface-container space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-primary text-label-lg flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px] text-secondary">assignment_ind</span>
            <span>{isEn ? "Assigned Account & Source" : "অ্যাসাইনকৃত মালিক / সোর্স"}</span>
          </h3>
          <button
            type="button"
            onClick={() => setShowReassign((v) => !v)}
            className="px-2.5 py-1 rounded bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-[14px]">edit</span>
            <span>{showReassign ? (isEn ? "Close" : "বন্ধ") : (isEn ? "Reassign" : "পরিবর্তন")}</span>
          </button>
        </div>

        <div className="p-2.5 bg-surface-container-low rounded-lg text-xs space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-on-surface">{ownerName || "—"}</span>
            {ownerRole && (
              <span className="px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-bold uppercase text-[10px]">
                {ownerRole}
              </span>
            )}
          </div>
          <div className="font-numerical-data text-on-surface-variant">{ownerMobile || "—"}</div>
          {ownerEmail && <div className="text-on-surface-variant truncate">{ownerEmail}</div>}
          {sourceCompany && (
            <div className="text-secondary font-semibold">
              {isEn ? "Source:" : "সোর্স:"} {sourceCompany}
            </div>
          )}
          <div className="pt-1 border-t border-surface-container text-[11px] text-on-surface-variant">
            <strong>{isEn ? "Representing Agent:" : "প্রতিনিধি এজেন্ট:"}</strong>{" "}
            {listingAgentName || (isEn ? "PropertyDesk Admin" : "প্রপার্টিডেস্ক অ্যাডমিন")}
          </div>
        </div>

        {reassignState?.success && (
          <div className="p-2 rounded bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold">
            {reassignState.message}
          </div>
        )}
        {reassignState?.error && (
          <div className="p-2 rounded bg-error-container text-on-error-container text-xs font-semibold">
            {reassignState.error}
          </div>
        )}

        {showReassign && (
          <form action={reassignAction} className="space-y-2.5 pt-2 border-t border-surface-container">
            <OwnerSelectorBlock
              usersList={usersList}
              adminId={adminId}
              defaultOwnerId={currentOwnerId}
              compact
            />
            <button
              type="submit"
              disabled={isReassignPending}
              className="w-full py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60"
            >
              <span className="material-symbols-outlined text-[15px]">save</span>
              <span>
                {isReassignPending
                  ? isEn
                    ? "Updating..."
                    : "আপডেট হচ্ছে..."
                  : isEn
                  ? "Save Account Assignment"
                  : "অ্যাকাউন্ট অ্যাসাইনমেন্ট সেভ করুন"}
              </span>
            </button>
          </form>
        )}
      </div>

      {/* Follow-Up Reminder & History CRM Box */}
      <div className="bg-surface-container-lowest rounded-lg p-space-md shadow-sm border border-surface-container space-y-3">
        <div className="flex items-center justify-between gap-2 border-b border-surface-container pb-2">
          <h3 className="font-bold text-primary text-label-lg flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px] text-primary">calendar_month</span>
            <span>{isEn ? "Follow-Up & Call History" : "ফলো-আপ ও কল হিস্ট্রি"}</span>
          </h3>
          {adminCrm?.followup_status && (
            <span
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                adminCrm.followup_status === "completed"
                  ? "bg-secondary-fixed text-on-secondary-fixed"
                  : adminCrm.followup_status === "contacted"
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-secondary-container text-on-secondary-container"
              }`}
            >
              {adminCrm.followup_status}
            </span>
          )}
        </div>

        {/* Next Follow-up Reminder Banner */}
        <div
          className={`p-2.5 rounded-lg text-xs flex items-center justify-between gap-2 ${
            isOverdue
              ? "bg-error-container text-on-error-container font-bold"
              : isDueToday
              ? "bg-secondary-container text-on-secondary-container font-bold"
              : "bg-surface-container-low text-on-surface-variant"
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px]">
              {isOverdue ? "warning" : "schedule"}
            </span>
            <span>{isEn ? "Next Follow-Up:" : "পরবর্তী ফলো-আপ:"}</span>
          </div>
          <span className="font-numerical-data font-bold">
            {nextDate
              ? `${nextDate}${isOverdue ? (isEn ? " (OVERDUE)" : " (সময় পার)") : isDueToday ? (isEn ? " (TODAY)" : " (আজ)") : ""}`
              : isEn
              ? "Not Scheduled"
              : "নির্ধারিত নয়"}
          </span>
        </div>

        {followupState?.success && (
          <div className="p-2 rounded bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold">
            {followupState.message}
          </div>
        )}
        {followupState?.error && (
          <div className="p-2 rounded bg-error-container text-on-error-container text-xs font-semibold">
            {followupState.error}
          </div>
        )}

        {/* Log Follow-Up Form */}
        <form action={followupAction} className="space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] font-semibold text-on-surface block mb-1">
                {isEn ? "Next Callback Date" : "পরবর্তী তারিখ"}
              </label>
              <input
                type="date"
                name="next_followup_date"
                defaultValue={nextDate || ""}
                className="w-full h-9 px-2 bg-surface-container-low rounded border border-surface-container text-xs font-numerical-data"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-on-surface block mb-1">
                {isEn ? "Status" : "স্ট্যাটাস"}
              </label>
              <select
                name="followup_status"
                defaultValue={adminCrm?.followup_status || "contacted"}
                className="w-full h-9 px-2 bg-surface-container-low rounded border border-surface-container text-xs"
              >
                <option value="pending">Pending</option>
                <option value="contacted">Contacted</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          <textarea
            name="followup_note"
            rows={2}
            placeholder={
              isEn
                ? "Log call summary, owner price update, or reminder..."
                : "কল বা আলোচনার সারসংক্ষেপ ও পরবর্তী করণীয় লিখুন..."
            }
            className="w-full p-2 bg-surface-container-low rounded border border-surface-container text-xs focus:outline-none focus:border-primary"
          />

          <button
            type="submit"
            disabled={isFollowupPending}
            className="w-full py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 transition-colors"
          >
            <span className="material-symbols-outlined text-[15px]">add_circle</span>
            <span>
              {isFollowupPending
                ? isEn
                  ? "Saving..."
                  : "সংরক্ষণ হচ্ছে..."
                : isEn
                ? "Log Follow-Up & Reminder"
                : "ফলো-আপ নোট সংরক্ষণ করুন"}
            </span>
          </button>
        </form>

        {/* History Feed */}
        <div className="pt-2 border-t border-surface-container space-y-2 max-h-64 overflow-y-auto">
          <div className="text-[11px] font-bold uppercase tracking-wider text-outline flex items-center gap-1">
            <span className="material-symbols-outlined text-[14px]">history</span>
            <span>
              {isEn ? "Follow-Up Log" : "পূর্ববর্তী ফলো-আপ ইতিহাস"} ({adminCrm?.history?.length || 0})
            </span>
          </div>

          {adminCrm?.history && adminCrm.history.length > 0 ? (
            adminCrm.history.map((entry, idx) => (
              <div
                key={`${entry.at}-${idx}`}
                className="p-2 rounded bg-surface-container-low border border-surface-container/60 text-xs space-y-1"
              >
                <div className="flex items-center justify-between gap-2 text-[10px] text-outline">
                  <span className="font-bold text-primary">{entry.by}</span>
                  <span className="font-numerical-data">
                    {new Date(entry.at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-on-surface leading-snug">{entry.note}</p>
                {(entry.next_date || entry.status) && (
                  <div className="flex items-center gap-2 text-[10px] text-secondary font-semibold">
                    {entry.status && <span className="uppercase">[{entry.status}]</span>}
                    {entry.next_date && (
                      <span className="font-numerical-data">Next: {entry.next_date}</span>
                    )}
                  </div>
                )}
              </div>
            ))
          ) : (
            <p className="text-xs text-on-surface-variant text-center py-3 bg-surface-container-low rounded">
              {isEn ? "No follow-up history recorded yet." : "এখনও কোনো ফলো-আপ নোট যুক্ত হয়নি।"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

