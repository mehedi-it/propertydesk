import { getLang } from "@/lib/i18n/server";
import Link from "next/link";
import { desc, isNull } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import {
  partnerCompanies,
  partnerContacts,
  partnerProjects,
  subAgents,
  agentFollowUps,
} from "@/db/schema";
import { DualAgentCrm } from "@/components/admin/dual-agent-crm";

export const dynamic = "force-dynamic";

export default async function Page() {
  const lang = await getLang();
  const isEn = lang === "en";
  await requireRole("admin");
  const db = await getDb();

  const [companies, contacts, projects, agents, followUps] = await Promise.all([
    db
      .select()
      .from(partnerCompanies)
      .where(isNull(partnerCompanies.deleted_at))
      .orderBy(desc(partnerCompanies.created_at))
      .all(),
    db
      .select()
      .from(partnerContacts)
      .where(isNull(partnerContacts.deleted_at))
      .orderBy(desc(partnerContacts.created_at))
      .all(),
    db
      .select()
      .from(partnerProjects)
      .where(isNull(partnerProjects.deleted_at))
      .orderBy(desc(partnerProjects.created_at))
      .all(),
    db
      .select()
      .from(subAgents)
      .where(isNull(subAgents.deleted_at))
      .orderBy(desc(subAgents.created_at))
      .all(),
    db
      .select()
      .from(agentFollowUps)
      .where(isNull(agentFollowUps.deleted_at))
      .orderBy(desc(agentFollowUps.created_at))
      .all(),
  ]);

  const enrichedCompanies = companies.map((comp) => ({
    ...comp,
    contacts: contacts
      .filter((c) => c.company_id === comp.id)
      .map((c) => ({
        ...c,
        projects: projects.filter((p) => p.contact_id === c.id),
        followUps: followUps.filter(
          (f) => f.target_type === "partner_contact" && f.target_id === c.id
        ),
      })),
    projects: projects.filter((p) => p.company_id === comp.id),
    followUps: followUps.filter(
      (f) => f.target_type === "partner_contact" && f.company_id === comp.id
    ),
  }));

  const enrichedSubAgents = agents.map((ag) => ({
    ...ag,
    followUps: followUps.filter(
      (f) => f.target_type === "sub_agent" && f.target_id === ag.id
    ),
  }));

  return (
    <DashboardShell
      role="admin"
      title={isEn ? "Dual Agent System & Follow-Up CRM" : "ডুয়াল এজেন্ট ও ফলো-আপ সিআরএম"}
    >
      <div className="w-full px-space-lg py-space-lg bg-surface min-h-screen">
        <div className="flex flex-col gap-6 max-w-[1500px] mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-slate-500 text-xs font-medium">
            <Link href="/admin" className="hover:text-[#0F2A4A]">
              {isEn ? "Admin" : "অ্যাডমিন"}
            </Link>
            <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            <span className="text-[#0F2A4A] font-bold">
              {isEn ? "Dual Agent CRM" : "ডুয়াল এজেন্ট ও ফলো-আপ সিআরএম"}
            </span>
          </div>

          {/* Header */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs">
            <h1 className="text-xl sm:text-2xl font-bold text-[#0F2A4A]">
              {isEn
                ? "Dual Agent System & Contact-Style Follow-Up CRM"
                : "ডুয়াল এজেন্ট ও কন্টাক্ট-স্টাইল ফলো-আপ সিআরএম"}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              {isEn
                ? "Manage external partner real estate companies where you act as their agent, as well as sub-agents working under you, with instant search and follow-up reminders."
                : "বাহ্যিক পার্টনার রিয়েল এস্টেট কোম্পানি (আমি যাদের এজেন্ট) এবং আপনার অধীনস্থ ফিল্ড এজেন্টদের (আমার অধীনস্থ এজেন্ট) কন্টাক্ট, প্রজেক্ট ও ফলো-আপ নোট পরিচালনা করুন।"}
            </p>
          </div>

          <DualAgentCrm
            initialCompanies={enrichedCompanies}
            initialSubAgents={enrichedSubAgents}
          />
        </div>
      </div>
    </DashboardShell>
  );
}
