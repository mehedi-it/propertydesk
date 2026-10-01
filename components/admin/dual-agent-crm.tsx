"use client";

import React, { useState, useMemo } from "react";
import { useLanguage } from "@/lib/i18n";
import { Icon } from "@/components/ui";

export interface FollowUpItem {
  id: string;
  target_type: string;
  target_id: string;
  company_id: string | null;
  note: string;
  priority_status: string;
  next_follow_up_at: number | null;
  created_at: number;
}

export interface PartnerProjectItem {
  id: string;
  company_id: string;
  contact_id: string | null;
  name: string;
  location: string | null;
  category: string | null;
  price_terms: string | null;
  commission_terms: string | null;
  status: string;
}

export interface PartnerContactItem {
  id: string;
  company_id: string;
  name: string;
  designation: string | null;
  mobile: string;
  whatsapp: string | null;
  email: string | null;
  notes: string | null;
  projects: PartnerProjectItem[];
  followUps: FollowUpItem[];
}

export interface PartnerCompanyItem {
  id: string;
  name: string;
  address: string | null;
  area: string | null;
  phone: string | null;
  website: string | null;
  notes: string | null;
  is_active: number;
  contacts: PartnerContactItem[];
  projects: PartnerProjectItem[];
  followUps: FollowUpItem[];
}

export interface SubAgentItem {
  id: string;
  name: string;
  mobile: string;
  whatsapp: string | null;
  working_area: string | null;
  specialty: string | null;
  assigned_leads: string | null;
  commission_notes: string | null;
  is_active: number;
  followUps: FollowUpItem[];
}

interface DualAgentCrmProps {
  initialCompanies: PartnerCompanyItem[];
  initialSubAgents: SubAgentItem[];
}

type FilterPill = "all" | "today" | "overdue" | "active";

function isTodayTs(ts: number | null): boolean {
  if (!ts) return false;
  const d = new Date(ts);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
}

function isOverdueTs(ts: number | null): boolean {
  if (!ts) return false;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return ts < startOfToday.getTime();
}

function formatWaNumber(num: string): string {
  const digits = num.replace(/\D/g, "");
  if (digits.startsWith("880")) return digits;
  if (digits.startsWith("0")) return `88${digits}`;
  return `880${digits}`;
}

export function DualAgentCrm({
  initialCompanies,
  initialSubAgents,
}: DualAgentCrmProps) {
  const { locale } = useLanguage();
  const isBn = locale === "bn";

  const [activeTab, setActiveTab] = useState<"partner" | "sub_agent">("partner");
  const [companies, setCompanies] = useState<PartnerCompanyItem[]>(initialCompanies);
  const [subAgents, setSubAgents] = useState<SubAgentItem[]>(initialSubAgents);
  const [search, setSearch] = useState("");
  const [filterPill, setFilterPill] = useState<FilterPill>("all");
  const [loading, setLoading] = useState(false);

  // Modal states
  const [showAddCompany, setShowAddCompany] = useState(false);
  const [showAddContactFor, setShowAddContactFor] = useState<string | null>(null);
  const [showAddProjectFor, setShowAddProjectFor] = useState<{
    companyId: string;
    contactId?: string;
  } | null>(null);
  const [showAddSubAgent, setShowAddSubAgent] = useState(false);
  const [followUpModal, setFollowUpModal] = useState<{
    targetType: "partner_contact" | "sub_agent";
    targetId: string;
    targetName: string;
    companyId?: string;
  } | null>(null);

  const refreshCrm = async () => {
    const res = await fetch("/api/admin/agent-crm", { cache: "no-store" });
    const data = (await res.json()) as {
      companies?: PartnerCompanyItem[];
      subAgents?: SubAgentItem[];
    };
    if (data.companies) setCompanies(data.companies);
    if (data.subAgents) setSubAgents(data.subAgents);
  };

  const postCrm = async (payload: Record<string, any>) => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/agent-crm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = (await res.json()) as { error?: string };
        throw new Error(d.error || "Failed to save");
      }
      await refreshCrm();
    } finally {
      setLoading(false);
    }
  };

  const deleteCrm = async (entity: string, id: string) => {
    if (!window.confirm(isBn ? "আপনি কি এটি মুছে ফেলতে চান?" : "Confirm delete?")) return;
    setLoading(true);
    try {
      await fetch(`/api/admin/agent-crm?entity=${entity}&id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      await refreshCrm();
    } finally {
      setLoading(false);
    }
  };

  const filteredCompanies = useMemo(() => {
    const q = search.toLowerCase().trim();
    return companies.filter((comp) => {
      if (filterPill === "active" && comp.is_active !== 1) return false;
      if (filterPill === "today") {
        const hasToday = comp.followUps.some(
          (f) => f.priority_status === "follow_up_today" || isTodayTs(f.next_follow_up_at)
        );
        if (!hasToday) return false;
      }
      if (filterPill === "overdue") {
        const hasOverdue = comp.followUps.some(
          (f) => f.priority_status !== "closed" && isOverdueTs(f.next_follow_up_at)
        );
        if (!hasOverdue) return false;
      }
      if (!q) return true;
      const inComp =
        comp.name.toLowerCase().includes(q) ||
        (comp.phone || "").toLowerCase().includes(q) ||
        (comp.area || "").toLowerCase().includes(q);
      const inContacts = comp.contacts.some(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.mobile.toLowerCase().includes(q) ||
          (c.designation || "").toLowerCase().includes(q)
      );
      const inProjects = comp.projects.some((p) => p.name.toLowerCase().includes(q));
      return inComp || inContacts || inProjects;
    });
  }, [companies, search, filterPill]);

  const filteredSubAgents = useMemo(() => {
    const q = search.toLowerCase().trim();
    return subAgents.filter((ag) => {
      if (filterPill === "active" && ag.is_active !== 1) return false;
      if (filterPill === "today") {
        const hasToday = ag.followUps.some(
          (f) => f.priority_status === "follow_up_today" || isTodayTs(f.next_follow_up_at)
        );
        if (!hasToday) return false;
      }
      if (filterPill === "overdue") {
        const hasOverdue = ag.followUps.some(
          (f) => f.priority_status !== "closed" && isOverdueTs(f.next_follow_up_at)
        );
        if (!hasOverdue) return false;
      }
      if (!q) return true;
      return (
        ag.name.toLowerCase().includes(q) ||
        ag.mobile.toLowerCase().includes(q) ||
        (ag.working_area || "").toLowerCase().includes(q) ||
        (ag.assigned_leads || "").toLowerCase().includes(q)
      );
    });
  }, [subAgents, search, filterPill]);

  const priorityBadge = (status: string) => {
    switch (status) {
      case "follow_up_today":
        return {
          label: isBn ? "আজকের ফলো-আপ" : "Follow-Up Today",
          cls: "bg-amber-100 text-amber-800 border-amber-200",
        };
      case "interested":
        return {
          label: isBn ? "আগ্রহী" : "Interested",
          cls: "bg-emerald-100 text-emerald-800 border-emerald-200",
        };
      case "closed":
        return {
          label: isBn ? "সম্পন্ন" : "Closed",
          cls: "bg-slate-200 text-slate-700 border-slate-300",
        };
      default:
        return {
          label: isBn ? "আসন্ন" : "Upcoming",
          cls: "bg-blue-100 text-blue-800 border-blue-200",
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Dual Role Tabs */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-xs flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("partner")}
          className={`flex-1 min-w-[240px] py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === "partner"
              ? "bg-[#0F2A4A] text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Icon name="corporate_fare" className="text-[20px] text-[#FEBB2B]" />
          <span>
            {isBn
              ? "আমি যাদের এজেন্ট (পার্টনার কোম্পানি)"
              : "Partner Real Estate Companies (I Am Their Agent)"}
          </span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-white/20">
            {companies.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("sub_agent")}
          className={`flex-1 min-w-[240px] py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === "sub_agent"
              ? "bg-[#0F2A4A] text-white shadow-sm"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          <Icon name="badge" className="text-[20px] text-[#FEBB2B]" />
          <span>
            {isBn
              ? "আমার অধীনস্থ এজেন্ট (ফিল্ড এজেন্ট)"
              : "My Agents (Agents Working Under Me)"}
          </span>
          <span className="px-2 py-0.5 rounded-full text-xs bg-white/20">
            {subAgents.length}
          </span>
        </button>
      </div>

      {/* Contact-System Search & Quick Filter Pills */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Icon
            name="search"
            className="text-[20px] text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isBn
                ? "কোম্পানি, ব্যক্তির নাম, ফোন নম্বর বা প্রজেক্ট খুঁজুন..."
                : "Search company, contact name, phone, or project..."
            }
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#0F2A4A]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "all", label: isBn ? "সবগুলো" : "All" },
            { id: "today", label: isBn ? "আজকের ফলো-আপ" : "Today's Follow-ups" },
            { id: "overdue", label: isBn ? "বকেয়া ফলো-আপ" : "Overdue" },
            { id: "active", label: isBn ? "সক্রিয়" : "Active" },
          ].map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setFilterPill(pill.id as FilterPill)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                filterPill === pill.id
                  ? "bg-[#0F2A4A] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {pill.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() =>
              activeTab === "partner" ? setShowAddCompany(true) : setShowAddSubAgent(true)
            }
            className="px-4 py-2 rounded-xl bg-[#FEBB2B] text-[#00152F] hover:bg-[#ffca52] font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Icon name="add" className="text-[18px]" />
            <span>
              {activeTab === "partner"
                ? isBn
                  ? "নতুন কোম্পানি যোগ"
                  : "Add Company"
                : isBn
                ? "নতুন এজেন্ট যোগ"
                : "Add Sub-Agent"}
            </span>
          </button>
        </div>
      </div>

      {/* TAB 1: PARTNER COMPANIES */}
      {activeTab === "partner" && (
        <div className="space-y-5">
          {filteredCompanies.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500 text-sm">
              {isBn
                ? "কোনো পার্টনার কোম্পানি পাওয়া যায়নি। নতুন কোম্পানি যোগ করুন।"
                : "No partner companies found. Click 'Add Company' to create one."}
            </div>
          ) : (
            filteredCompanies.map((comp) => (
              <div
                key={comp.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
              >
                {/* Company Header */}
                <div className="p-5 sm:p-6 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-lg font-bold text-[#0F2A4A]">{comp.name}</h3>
                      {comp.area && (
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-200 text-slate-700 font-semibold">
                          {comp.area}
                        </span>
                      )}
                    </div>
                    {comp.address && (
                      <p className="text-xs text-slate-600">{comp.address}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                      {comp.phone && <span>📞 {comp.phone}</span>}
                      {comp.website && <span>🌐 {comp.website}</span>}
                    </div>
                    {comp.notes && (
                      <p className="text-xs text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200 mt-2">
                        {comp.notes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddContactFor(comp.id)}
                      className="px-3 py-1.5 rounded-xl bg-[#0F2A4A] text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Icon name="person_add" className="text-[15px]" />
                      <span>{isBn ? "কন্টাক্ট যোগ" : "Add Contact"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddProjectFor({ companyId: comp.id })}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 hover:bg-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Icon name="apartment" className="text-[15px]" />
                      <span>{isBn ? "প্রজেক্ট যোগ" : "Add Project"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCrm("company", comp.id)}
                      className="p-1.5 rounded-xl text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Delete Company"
                    >
                      <Icon name="delete" className="text-[18px]" />
                    </button>
                  </div>
                </div>

                {/* Contacts & Projects Grid */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      {isBn
                        ? `যোগাযোগের ব্যক্তিবর্গ (${comp.contacts.length})`
                        : `Contact Persons (${comp.contacts.length})`}
                    </h4>

                    {comp.contacts.length === 0 ? (
                      <p className="text-xs text-slate-400">
                        {isBn ? "কোনো কন্টাক্ট যোগ করা হয়নি" : "No contact persons added yet."}
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {comp.contacts.map((contact) => {
                          const latestFollowUp = contact.followUps[0];
                          const badge = latestFollowUp
                            ? priorityBadge(latestFollowUp.priority_status)
                            : null;

                          return (
                            <div
                              key={contact.id}
                              className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 flex flex-col justify-between gap-3"
                            >
                              <div className="space-y-2">
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <div className="font-bold text-slate-900 text-sm">
                                      {contact.name}
                                    </div>
                                    {contact.designation && (
                                      <div className="text-xs text-slate-500">
                                        {contact.designation}
                                      </div>
                                    )}
                                  </div>
                                  {badge && (
                                    <span
                                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.cls}`}
                                    >
                                      {badge.label}
                                    </span>
                                  )}
                                </div>

                                <div className="flex flex-wrap items-center gap-2 pt-1">
                                  <a
                                    href={`tel:${contact.mobile}`}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold hover:bg-emerald-100"
                                  >
                                    <Icon name="call" className="text-[14px]" />
                                    <span>{contact.mobile}</span>
                                  </a>
                                  <a
                                    href={`https://wa.me/${formatWaNumber(
                                      contact.whatsapp || contact.mobile
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#25D366]/10 text-[#128C7E] border border-[#25D366]/30 text-xs font-bold hover:bg-[#25D366]/20"
                                  >
                                    <Icon name="chat" className="text-[14px]" />
                                    <span>WhatsApp</span>
                                  </a>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setFollowUpModal({
                                        targetType: "partner_contact",
                                        targetId: contact.id,
                                        targetName: `${contact.name} (${comp.name})`,
                                        companyId: comp.id,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F2A4A] text-white text-xs font-bold cursor-pointer"
                                  >
                                    <Icon name="add_comment" className="text-[14px]" />
                                    <span>{isBn ? "ফলো-আপ নোট" : "Add Follow-Up"}</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setShowAddProjectFor({
                                        companyId: comp.id,
                                        contactId: contact.id,
                                      })
                                    }
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 text-[11px] font-semibold cursor-pointer"
                                  >
                                    <Icon name="add" className="text-[14px]" />
                                    <span>{isBn ? "প্রজেক্ট" : "Project"}</span>
                                  </button>
                                </div>

                                {/* Linked Projects under this contact */}
                                {contact.projects.length > 0 && (
                                  <div className="pt-2 space-y-1">
                                    <span className="text-[10px] font-bold uppercase text-slate-400">
                                      {isBn ? "যুক্ত প্রজেক্টসমূহ:" : "Linked Projects:"}
                                    </span>
                                    {contact.projects.map((proj) => (
                                      <div
                                        key={proj.id}
                                        className="text-xs bg-white px-2.5 py-1.5 rounded-lg border border-slate-200 flex items-center justify-between gap-2"
                                      >
                                        <div>
                                          <span className="font-bold text-slate-800">{proj.name}</span>
                                          {proj.location && (
                                            <span className="text-slate-500"> • {proj.location}</span>
                                          )}
                                          {proj.commission_terms && (
                                            <span className="text-emerald-700 font-semibold ml-1">
                                              ({proj.commission_terms})
                                            </span>
                                          )}
                                        </div>
                                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold">
                                          {proj.status}
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {/* Recent Follow-Up Notes Timeline */}
                                {contact.followUps.length > 0 && (
                                  <div className="pt-2 space-y-1.5 border-t border-slate-200/70">
                                    {contact.followUps.slice(0, 3).map((fu) => (
                                      <div
                                        key={fu.id}
                                        className="text-xs bg-white p-2 rounded-lg border border-slate-200/80"
                                      >
                                        <div className="text-slate-800">{fu.note}</div>
                                        <div className="text-[10px] text-slate-400 mt-0.5 flex items-center justify-between">
                                          <span>
                                            {new Date(fu.created_at).toLocaleString(
                                              isBn ? "bn-BD" : "en-US"
                                            )}
                                          </span>
                                          {fu.next_follow_up_at && (
                                            <span className="text-amber-700 font-semibold">
                                              {isBn ? "পরবর্তী:" : "Next:"}{" "}
                                              {new Date(fu.next_follow_up_at).toLocaleDateString(
                                                isBn ? "bn-BD" : "en-US"
                                              )}
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Company-level Projects (unassigned to specific contact) */}
                  {comp.projects.filter((p) => !p.contact_id).length > 0 && (
                    <div className="pt-3 border-t border-slate-100">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                        {isBn ? "কোম্পানির অন্যান্য প্রজেক্ট" : "Other Company Projects"}
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {comp.projects
                          .filter((p) => !p.contact_id)
                          .map((proj) => (
                            <div
                              key={proj.id}
                              className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between gap-2"
                            >
                              <div>
                                <div className="font-bold text-slate-800">{proj.name}</div>
                                <div className="text-slate-500">
                                  {proj.location} {proj.price_terms ? `• ${proj.price_terms}` : ""}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => deleteCrm("project", proj.id)}
                                className="text-rose-500 hover:text-rose-700 cursor-pointer"
                              >
                                <Icon name="delete" className="text-[16px]" />
                              </button>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: MY AGENTS (SUB-AGENTS) */}
      {activeTab === "sub_agent" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredSubAgents.length === 0 ? (
            <div className="lg:col-span-2 bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500 text-sm">
              {isBn
                ? "কোনো অধীনস্থ এজেন্ট পাওয়া যায়নি। নতুন এজেন্ট যোগ করুন।"
                : "No sub-agents found. Click 'Add Sub-Agent' to create one."}
            </div>
          ) : (
            filteredSubAgents.map((ag) => {
              const latestFu = ag.followUps[0];
              const badge = latestFu ? priorityBadge(latestFu.priority_status) : null;

              return (
                <div
                  key={ag.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-[#0F2A4A]">{ag.name}</h3>
                        <p className="text-xs text-slate-500">
                          {ag.working_area || (isBn ? "চট্টগ্রাম অঞ্চল" : "Chattogram")}
                          {ag.specialty ? ` • ${ag.specialty}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {badge && (
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.cls}`}
                          >
                            {badge.label}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteCrm("sub_agent", ag.id)}
                          className="p-1 text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                        >
                          <Icon name="delete" className="text-[16px]" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`tel:${ag.mobile}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold"
                      >
                        <Icon name="call" className="text-[14px]" />
                        <span>{ag.mobile}</span>
                      </a>
                      <a
                        href={`https://wa.me/${formatWaNumber(ag.whatsapp || ag.mobile)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#25D366]/10 text-[#128C7E] border border-[#25D366]/30 text-xs font-bold"
                      >
                        <Icon name="chat" className="text-[14px]" />
                        <span>WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          setFollowUpModal({
                            targetType: "sub_agent",
                            targetId: ag.id,
                            targetName: ag.name,
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#0F2A4A] text-white text-xs font-bold cursor-pointer"
                      >
                        <Icon name="add_comment" className="text-[14px]" />
                        <span>{isBn ? "ফলো-আপ লগ" : "Log Follow-Up"}</span>
                      </button>
                    </div>

                    {ag.assigned_leads && (
                      <div className="text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        <strong className="text-slate-700">
                          {isBn ? "দায়িত্বপ্রাপ্ত লিড/প্রজেক্ট:" : "Assigned Leads:"}{" "}
                        </strong>
                        <span className="text-slate-600">{ag.assigned_leads}</span>
                      </div>
                    )}

                    {ag.commission_notes && (
                      <div className="text-xs text-emerald-800 bg-emerald-50/70 px-2.5 py-1.5 rounded-lg border border-emerald-200">
                        <strong>{isBn ? "কমিশন নোট:" : "Commission:"} </strong>
                        {ag.commission_notes}
                      </div>
                    )}

                    {ag.followUps.length > 0 && (
                      <div className="space-y-1.5 pt-2 border-t border-slate-100">
                        {ag.followUps.slice(0, 3).map((fu) => (
                          <div
                            key={fu.id}
                            className="text-xs bg-slate-50 p-2 rounded-lg border border-slate-200/80"
                          >
                            <div className="text-slate-800">{fu.note}</div>
                            <div className="text-[10px] text-slate-400 mt-0.5 flex items-center justify-between">
                              <span>
                                {new Date(fu.created_at).toLocaleString(
                                  isBn ? "bn-BD" : "en-US"
                                )}
                              </span>
                              {fu.next_follow_up_at && (
                                <span className="text-amber-700 font-semibold">
                                  {isBn ? "পরবর্তী:" : "Next:"}{" "}
                                  {new Date(fu.next_follow_up_at).toLocaleDateString(
                                    isBn ? "bn-BD" : "en-US"
                                  )}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* MODAL: ADD PARTNER COMPANY */}
      {showAddCompany && (
        <SimpleModal
          title={isBn ? "নতুন পার্টনার কোম্পানি যোগ করুন" : "Add Partner Real Estate Company"}
          onClose={() => setShowAddCompany(false)}
          loading={loading}
          onSubmit={async (fd) => {
            await postCrm({
              entity: "company",
              name: fd.get("name"),
              area: fd.get("area"),
              address: fd.get("address"),
              phone: fd.get("phone"),
              website: fd.get("website"),
              notes: fd.get("notes"),
            });
            setShowAddCompany(false);
          }}
        >
          <input name="name" required placeholder={isBn ? "কোম্পানির নাম *" : "Company Name *"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          <input name="area" placeholder={isBn ? "এলাকা (যেমন: আগ্রাবাদ)" : "Area (e.g. Agrabad)"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          <input name="address" placeholder={isBn ? "অফিসের ঠিকানা" : "Office Address"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          <div className="grid grid-cols-2 gap-2">
            <input name="phone" placeholder={isBn ? "ফোন" : "Phone"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
            <input name="website" placeholder={isBn ? "ওয়েবসাইট" : "Website"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          </div>
          <textarea name="notes" rows={2} placeholder={isBn ? "সাধারণ নোট" : "Overall Notes"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
        </SimpleModal>
      )}

      {/* MODAL: ADD CONTACT PERSON */}
      {showAddContactFor && (
        <SimpleModal
          title={isBn ? "নতুন যোগাযোগ ব্যক্তি যোগ করুন" : "Add Contact Person"}
          onClose={() => setShowAddContactFor(null)}
          loading={loading}
          onSubmit={async (fd) => {
            await postCrm({
              entity: "contact",
              company_id: showAddContactFor,
              name: fd.get("name"),
              designation: fd.get("designation"),
              mobile: fd.get("mobile"),
              whatsapp: fd.get("whatsapp"),
              email: fd.get("email"),
              notes: fd.get("notes"),
            });
            setShowAddContactFor(null);
          }}
        >
          <input name="name" required placeholder={isBn ? "নাম *" : "Full Name *"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          <input name="designation" placeholder={isBn ? "পদবি (যেমন: হেড অব সেলস)" : "Designation / Role"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          <div className="grid grid-cols-2 gap-2">
            <input name="mobile" required placeholder={isBn ? "মোবাইল নম্বর *" : "Mobile *"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
            <input name="whatsapp" placeholder="WhatsApp" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          </div>
          <input name="email" type="email" placeholder={isBn ? "ইমেইল" : "Email"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          <textarea name="notes" rows={2} placeholder={isBn ? "ব্যক্তিগত নোট" : "Personal Notes"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
        </SimpleModal>
      )}

      {/* MODAL: ADD PROJECT */}
      {showAddProjectFor && (
        <SimpleModal
          title={isBn ? "প্রজেক্ট যুক্ত করুন" : "Link Project / Property"}
          onClose={() => setShowAddProjectFor(null)}
          loading={loading}
          onSubmit={async (fd) => {
            await postCrm({
              entity: "project",
              company_id: showAddProjectFor.companyId,
              contact_id: showAddProjectFor.contactId || null,
              name: fd.get("name"),
              location: fd.get("location"),
              category: fd.get("category"),
              price_terms: fd.get("price_terms"),
              commission_terms: fd.get("commission_terms"),
              status: fd.get("status"),
            });
            setShowAddProjectFor(null);
          }}
        >
          <input name="name" required placeholder={isBn ? "প্রজেক্টের নাম *" : "Project Name *"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          <div className="grid grid-cols-2 gap-2">
            <input name="location" placeholder={isBn ? "অবস্থান" : "Location"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
            <input name="category" placeholder={isBn ? "ক্যাটাগরি (যেমন: ফ্ল্যাট)" : "Category"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input name="price_terms" placeholder={isBn ? "মূল্য শর্তাবলি" : "Price Terms"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
            <input name="commission_terms" placeholder={isBn ? "কমিশন শর্ত (যেমন: ২%)" : "Commission Terms"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          </div>
          <select name="status" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl">
            <option value="active">{isBn ? "সক্রিয় (Active)" : "Active"}</option>
            <option value="upcoming">{isBn ? "আসন্ন (Upcoming)" : "Upcoming"}</option>
            <option value="closed">{isBn ? "সম্পন্ন (Closed)" : "Closed"}</option>
          </select>
        </SimpleModal>
      )}

      {/* MODAL: ADD SUB-AGENT */}
      {showAddSubAgent && (
        <SimpleModal
          title={isBn ? "নতুন অধীনস্থ এজেন্ট যোগ করুন" : "Add Sub-Agent"}
          onClose={() => setShowAddSubAgent(false)}
          loading={loading}
          onSubmit={async (fd) => {
            await postCrm({
              entity: "sub_agent",
              name: fd.get("name"),
              mobile: fd.get("mobile"),
              whatsapp: fd.get("whatsapp"),
              working_area: fd.get("working_area"),
              specialty: fd.get("specialty"),
              assigned_leads: fd.get("assigned_leads"),
              commission_notes: fd.get("commission_notes"),
            });
            setShowAddSubAgent(false);
          }}
        >
          <input name="name" required placeholder={isBn ? "এজেন্টের নাম *" : "Agent Name *"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          <div className="grid grid-cols-2 gap-2">
            <input name="mobile" required placeholder={isBn ? "মোবাইল নম্বর *" : "Mobile *"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
            <input name="whatsapp" placeholder="WhatsApp" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input name="working_area" placeholder={isBn ? "কর্মক্ষেত্র / এলাকা" : "Working Area"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
            <input name="specialty" placeholder={isBn ? "বিশেষত্ব (যেমন: ফ্ল্যাট/প্লট)" : "Specialty"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          </div>
          <input name="assigned_leads" placeholder={isBn ? "দায়িত্বপ্রাপ্ত লিড বা প্রপার্টি" : "Assigned Leads / Properties"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
          <input name="commission_notes" placeholder={isBn ? "কমিশন নোট" : "Commission Notes"} className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl" />
        </SimpleModal>
      )}

      {/* MODAL: ADD FOLLOW-UP NOTE */}
      {followUpModal && (
        <SimpleModal
          title={`${isBn ? "ফলো-আপ নোট:" : "Follow-Up:"} ${followUpModal.targetName}`}
          onClose={() => setFollowUpModal(null)}
          loading={loading}
          onSubmit={async (fd) => {
            await postCrm({
              entity: "follow_up",
              target_type: followUpModal.targetType,
              target_id: followUpModal.targetId,
              company_id: followUpModal.companyId || null,
              note: fd.get("note"),
              priority_status: fd.get("priority_status"),
              next_follow_up_at: fd.get("next_follow_up_at") || null,
            });
            setFollowUpModal(null);
          }}
        >
          <textarea
            name="note"
            required
            rows={3}
            placeholder={isBn ? "কল বা মিটিংয়ের সারসংক্ষেপ লিখুন..." : "Write call or meeting notes..."}
            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
          />
          <div className="grid grid-cols-2 gap-2">
            <select name="priority_status" className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl">
              <option value="follow_up_today">{isBn ? "আজকের ফলো-আপ" : "Follow-Up Today"}</option>
              <option value="upcoming">{isBn ? "আসন্ন" : "Upcoming"}</option>
              <option value="interested">{isBn ? "আগ্রহী" : "Interested"}</option>
              <option value="closed">{isBn ? "সম্পন্ন" : "Closed"}</option>
            </select>
            <input
              name="next_follow_up_at"
              type="datetime-local"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
            />
          </div>
        </SimpleModal>
      )}
    </div>
  );
}

function SimpleModal({
  title,
  onClose,
  onSubmit,
  loading,
  children,
}: {
  title: string;
  onClose: () => void;
  onSubmit: (fd: FormData) => Promise<void>;
  loading: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 space-y-4 border border-slate-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="font-bold text-base text-[#0F2A4A]">{title}</h3>
          <button type="button" onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            await onSubmit(new FormData(e.currentTarget));
          }}
          className="space-y-3"
        >
          {children}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-[#0F2A4A] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
