import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getDb } from "@/lib/db";
import { users } from "@/db/schema";
import { eq, and, isNull, desc, count } from "drizzle-orm";
import { approveUserAction, rejectUserAction } from "@/lib/actions/auth";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  const db = await getDb();
  const pendingUsers = await db
    .select()
    .from(users)
    .where(and(eq(users.account_status, "pending"), isNull(users.deleted_at)))
    .orderBy(desc(users.created_at))
    .all();

  const approvedCountRes = await db
    .select({ count: count() })
    .from(users)
    .where(and(eq(users.account_status, "approved"), isNull(users.deleted_at)))
    .get();

  const rejectedCountRes = await db
    .select({ count: count() })
    .from(users)
    .where(and(eq(users.account_status, "rejected"), isNull(users.deleted_at)))
    .get();
  return (
    <DashboardShell role="admin" title="Registration Approvals">
      <div className="w-full  bg-surface px-space-md py-space-md">
        <div className="flex flex-col w-full space-y-space-md">
{/* Top Headline & Administrative Policy Announcement Banner */}
<div className="flex flex-col gap-space-sm">
<div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
<div>
<div className="flex items-center gap-space-xs mb-1">
<span className="px-2 py-0.5 rounded-full bg-primary-container text-surface-container font-label-sm text-label-sm uppercase tracking-wider font-bold">Node Approvals</span>
<span className="text-on-surface-variant font-label-sm text-label-sm tracking-wide">SEC-CTG-GATEWAY-24</span>
</div>
<h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
          {t("pages.admin_approvals.txt_user_registration_approvals")}</h1>
<p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
          {t("pages.admin_approvals.txt_2")}</p>
</div>
{/* Action Cluster: Bulk Review & Ledger Sync */}
<div className="flex items-center gap-space-sm self-start md:self-auto">
<button className="h-9 px-space-md rounded-lg bg-surface-container-high text-on-surface hover:bg-surface-container flex items-center gap-2 font-label-md text-label-md shadow-sm transition-all" type="button">
<span className="material-symbols-outlined text-[18px]">rule_folder</span>
<span>{t("pages.admin_approvals.txt_3")}</span>
</button>
<button className="h-9 px-space-md rounded-lg bg-primary text-on-primary hover:bg-primary-container flex items-center gap-2 font-label-md text-label-md shadow-md transition-all" type="button">
<span className="material-symbols-outlined text-secondary-container text-[18px]">verified</span>
<span>{t("pages.admin_approvals.txt_queue_run")}</span>
</button>
</div>
</div>
{/* Security Policy Banner */}
<div className="w-full bg-surface-container-low rounded-xl p-space-md shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
<div className="flex items-start gap-space-sm">
<div className="w-9 h-9 rounded-lg bg-secondary-container/20 flex items-center justify-center shrink-0 mt-0.5">
<span className="material-symbols-outlined text-secondary font-bold text-[20px]">sms</span>
</div>
<div className="flex flex-col">
<span className="font-label-lg text-label-lg text-primary font-bold">{t("dashboard_extra.extra_184")}</span>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {t("pages.admin_approvals.txt_-_pin")}</p>
</div>
</div>
<div className="flex items-center gap-space-xs shrink-0 self-end md:self-auto font-numerical-data font-label-sm text-label-sm px-space-sm py-1 rounded bg-surface-container-lowest text-on-surface shadow-sm">
<span className="w-2 h-2 rounded-full bg-secondary-container animate-ping"></span>
<span className="text-on-surface-variant">{t("pages.admin_approvals.txt_7")}</span>
<span className="font-bold text-primary">GP / BL / Robi Direct SMPP</span>
</div>
</div>
</div>
{/* Operational Tab Bar with Live Metric Counters */}
<div className="w-full flex items-center gap-space-sm overflow-x-auto pb-1">
{/* Active Tab: Pending */}
<button className="flex items-center gap-space-sm px-space-md py-2.5 rounded-xl bg-surface-container-lowest text-primary font-label-md text-label-md shadow-md" type="button">
<span className="material-symbols-outlined text-secondary-container text-[20px]">hourglass_top</span>
<span className="font-bold">{t("pages.admin_approvals.txt_pending_approvals")}</span>
<span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed font-numerical-data font-bold text-label-sm shadow-sm">{pendingUsers.length} {t("pages.admin_approvals.txt_9")}</span>
</button>
{/* Tab: Approved Archive */}
<button className="flex items-center gap-space-sm px-space-md py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-all" type="button">
<span className="material-symbols-outlined text-[20px]">how_to_reg</span>
<span>{t("pages.admin_approvals.txt_approved_archive")}</span>
<span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-numerical-data font-semibold text-label-sm">{approvedCountRes?.count ?? 0} {t("pages.admin_agents.txt_6")}</span>
</button>
{/* Tab: Rejected Records */}
<button className="flex items-center gap-space-sm px-space-md py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-all" type="button">
<span className="material-symbols-outlined text-[20px]">person_cancel</span>
<span>{t("pages.admin_approvals.txt_rejected_records")}</span>
<span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-numerical-data font-semibold text-label-sm">{rejectedCountRes?.count ?? 0} {t("pages.admin_approvals.txt_9")}</span>
</button>
</div>
{/* Real-time Filter & Screening Control Deck */}
<div className="w-full bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-space-md">
{/* Search Query Bar */}
<div className="relative flex-1 min-w-[280px]">
<span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">person_search</span>
<input className="w-full h-11 pl-11 pr-4 rounded-xl bg-surface-container-low text-on-surface font-body-md text-body-md placeholder:text-on-surface-variant/70 focus:outline-none focus:bg-surface-container-lowest shadow-sm" id="filterSearchInput" placeholder={t("pages.admin_approvals.placeholder_017xx")} type="text" />
</div>
{/* Dropdowns & Granular Selectors */}
<div className="flex flex-wrap items-center gap-space-sm">
{/* Role Filter */}
<div className="flex items-center gap-1.5 h-11 px-3 rounded-xl bg-surface-container-low text-on-surface font-label-md text-label-md shadow-sm">
<span className="material-symbols-outlined text-on-surface-variant text-[18px]">manage_accounts</span>
<select className="bg-transparent border-0 focus:outline-none text-on-surface font-label-md text-label-md cursor-pointer pr-1">
<option value="all">{t("pages.admin_approvals.txt_all_roles")}</option>
<option value="developer">{t("pages.admin_approvals.txt_developer")}</option>
<option value="agent">{t("pages.admin_approvals.txt_agent")}</option>
<option value="seller">{t("pages.admin_approvals.txt_seller")}</option>
<option value="buyer">{t("pages.admin_approvals.txt_buyer")}</option>
</select>
</div>
{/* Date Range Filter */}
<div className="flex items-center gap-1.5 h-11 px-3 rounded-xl bg-surface-container-low text-on-surface font-label-md text-label-md shadow-sm">
<span className="material-symbols-outlined text-on-surface-variant text-[18px]">date_range</span>
<select className="bg-transparent border-0 focus:outline-none text-on-surface font-label-md text-label-md cursor-pointer pr-1">
<option value="7">{t("pages.admin_approvals.txt_last_7_days")}</option>
<option value="30">{t("pages.admin_approvals.txt_last_30_days")}</option>
<option value="all">{t("pages.admin_approvals.txt_all_time")}</option>
</select>
</div>
{/* Verification Readiness Filter */}
<div className="flex items-center gap-1.5 h-11 px-3 rounded-xl bg-surface-container-low text-on-surface font-label-md text-label-md shadow-sm">
<span className="material-symbols-outlined text-on-surface-variant text-[18px]">attachment</span>
<select className="bg-transparent border-0 focus:outline-none text-on-surface font-label-md text-label-md cursor-pointer pr-1">
<option value="all">{t("pages.admin_approvals.txt_all_docs")}</option>
<option value="complete">{t("pages.admin_approvals.txt_verified")}</option>
<option value="pending_doc">{t("pages.admin_approvals.txt_pending")}</option>
</select>
</div>
{/* Reset Filter Button */}
<button className="w-11 h-11 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center shadow-sm transition-all" title={t("pages.admin_approvals.title_24")} type="button">
<span className="material-symbols-outlined text-[20px]">refresh</span>
</button>
</div>
</div>
{/* Detailed Pending Approvals Register (Responsive Table Container) */}
<div className="w-full bg-surface-container-lowest rounded-xl shadow-md overflow-hidden flex flex-col">
{/* Master Header Strip */}
<div className="bg-primary px-space-md py-3 flex items-center justify-between text-on-primary">
<div className="flex items-center gap-space-sm">
<span className="material-symbols-outlined text-secondary-container text-[20px]">table_rows</span>
<span className="font-label-lg text-label-lg font-bold tracking-tight">{t("pages.admin_approvals.txt_25")}</span>
</div>
<div className="flex items-center gap-space-md font-label-sm text-label-sm text-on-primary-container">
<span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>{t("pages.admin_approvals.txt_26")}</span>
<span className="hidden sm:inline">{t("pages.admin_approvals.txt_27")}</span>
</div>
</div>
{/* Table Responsive Viewport */}
<div className="overflow-x-auto w-full">
<table className="w-full text-left border-collapse">
<thead>
<tr className="bg-surface-container-high/60 text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
<th className="py-3 px-space-md text-left font-bold">{t("pages.admin_approvals.txt_28")}</th>
<th className="py-3 px-space-md text-left font-bold">{t("pages.admin_approvals.txt_29")}</th>
<th className="py-3 px-space-md text-left font-bold">{t("pages.admin_approvals.txt_30")}</th>
<th className="py-3 px-space-md text-left font-bold">{t("pages.admin_approvals.txt_31")}</th>
<th className="py-3 px-space-md text-left font-bold">{t("pages.admin_approvals.txt_32")}</th>
<th className="py-3 px-space-md text-left font-bold">{t("pages.admin_approvals.txt_33")}</th>
<th className="py-3 px-space-md text-right font-bold">{t("pages.admin_approvals.txt_34")}</th>
</tr>
</thead>
<tbody className="divide-y-0 text-on-surface font-body-md text-body-md">
{pendingUsers.length === 0 ? (
  <tr>
    <td colSpan={7} className="py-12 text-center text-on-surface-variant font-body-md">
      {t("pages.admin_approvals.txt_35")}</td>
  </tr>
) : (
  pendingUsers.map((u) => {
    const roleLabels: Record<string, string> = {
      buyer: "ক্রেতা (Buyer)",
      seller: "বিক্রেতা (Seller)",
      agent: "এজেন্ট (Agent)",
      developer: "ডেভেলপার (Developer)",
      admin: "অ্যাডমিন (Admin)",
    };
    const roleName = roleLabels[u.role] ?? u.role;
    const initial = (u.name || "ডাল").substring(0, 2);
    const dateFormatted = new Date(u.created_at).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    return (
      <tr key={u.id} className="hover:bg-surface-container-low transition-colors group">
        <td className="py-3.5 px-space-md align-middle">
          <div className="flex items-center gap-space-sm">
            <div className="w-9 h-9 rounded-full bg-primary-container text-surface-container flex items-center justify-center font-bold text-label-md shrink-0">
              {initial}
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-label-lg text-label-lg font-bold text-primary truncate">
                  {u.name}
                </span>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                {u.email || "ব্যক্তিগত আবেদন"}
              </span>
            </div>
          </div>
        </td>
        <td className="py-3.5 px-space-md align-middle whitespace-nowrap">
          <div className="flex items-center gap-1.5 font-numerical-data text-label-md text-primary font-bold">
            <span className="material-symbols-outlined text-[16px] text-on-surface-variant">call</span>
            <span>{u.mobile}</span>
          </div>
          <span className="font-label-sm text-[10px] text-secondary font-semibold block uppercase tracking-wide">
            PENDING APPROVAL
          </span>
        </td>
        <td className="py-3.5 px-space-md align-middle whitespace-nowrap">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary text-secondary-container font-label-sm text-label-sm font-bold shadow-sm">
            <span className="material-symbols-outlined text-[14px]">how_to_reg</span>
            <span>{roleName}</span>
          </span>
        </td>
        <td className="py-3.5 px-space-md align-middle">
          <div className="flex flex-col">
            <span className="font-label-md text-label-md font-bold text-on-surface">{t("pages.admin_approvals.txt_36")}</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_approvals.txt_37")}</span>
          </div>
        </td>
        <td className="py-3.5 px-space-md align-middle whitespace-nowrap font-numerical-data text-label-sm text-on-surface-variant">
          <div className="text-primary font-bold">{dateFormatted}</div>
        </td>
        <td className="py-3.5 px-space-md align-middle">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
            <span className="font-label-sm text-label-sm text-on-surface font-semibold">{t("pages.admin_approvals.txt_38")}</span>
          </div>
          <span className="font-body-sm text-[11px] text-on-surface-variant">{t("pages.admin_approvals.txt_39")}{u.id.substring(0, 14)}</span>
        </td>
        <td className="py-3.5 px-space-md align-middle text-right whitespace-nowrap">
          <div className="inline-flex items-center gap-1.5">
            <form action={async () => {
              "use server";
              await approveUserAction(u.id);
            }}>
              <button className="h-8 px-2.5 rounded-lg bg-primary hover:bg-primary-container text-surface-container-lowest font-label-md text-label-md font-bold flex items-center gap-1 shadow-sm transition-all cursor-pointer" type="submit">
                <span className="material-symbols-outlined text-[16px] text-secondary-container">check_circle</span>
                <span>{t("nav.approvals")}</span>
              </button>
            </form>
            <form action={async () => {
              "use server";
              await rejectUserAction(u.id, "প্রশাসনিক পর্যালোচনা অনুযায়ী বাতিল");
            }}>
              <button className="h-8 px-2.5 rounded-lg bg-surface-container hover:bg-error-container text-error hover:text-on-error-container font-label-md text-label-md font-semibold flex items-center gap-1 transition-all cursor-pointer" type="submit">
                <span className="material-symbols-outlined text-[16px]">cancel</span>
                <span>{t("status.cancelled")}</span>
              </button>
            </form>
          </div>
        </td>
      </tr>
    );
  })
)}
</tbody>
</table>
</div>
{/* Register Pagination & Counter Status Bar */}
<div className="bg-surface-container-low px-space-md py-3 flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
<div className="flex items-center gap-2">
<span className="font-numerical-data font-bold text-primary">{t("pages.admin_approvals.txt_-")}</span>
<span>{t("pages.admin_approvals.txt_40")}</span>
<span className="font-numerical-data font-bold text-primary">{t("pages.admin_approvals.txt_41")}</span>
<span>{t("pages.admin_approvals.txt_42")}</span>
</div>
<div className="flex items-center gap-1">
<button className="h-8 px-2.5 rounded bg-surface-container-lowest text-outline opacity-50 flex items-center justify-center" disabled type="button">
<span className="material-symbols-outlined text-[18px]">chevron_left</span>
</button>
<button className="h-8 w-8 rounded bg-primary text-on-primary font-numerical-data font-bold flex items-center justify-center" type="button">{t("pages.about.txt_20")}</button>
<button className="h-8 w-8 rounded bg-surface-container-lowest text-on-surface hover:bg-surface-container font-numerical-data flex items-center justify-center" type="button">{t("pages.about.txt_23")}</button>
<button className="h-8 px-2.5 rounded bg-surface-container-lowest text-on-surface hover:bg-surface-container flex items-center justify-center" type="button">
<span className="material-symbols-outlined text-[18px]">chevron_right</span>
</button>
</div>
</div>
</div>
{/* Interactive Document Review Bottom Drawer / Quick Verification Inspect */}
<div className="hidden bg-surface-container-lowest rounded-xl p-space-md shadow-md transition-all" id="quickDetailsDrawer">
<div className="flex items-start justify-between pb-space-sm">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-lg bg-primary text-secondary-container flex items-center justify-center">
<span className="material-symbols-outlined text-[24px]">verified_user</span>
</div>
<div>
<div className="flex items-center gap-2">
<h3 className="font-headline-sm text-headline-sm font-bold text-primary" id="drawerName">{t("pages.admin_approvals.txt_43")}</h3>
<span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm font-bold" id="drawerRole">{t("roles.developer")}</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant" id="drawerMeta">{t("pages.admin_approvals.txt_01712-889901")}</p>
</div>
</div>
<button className="w-8 h-8 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant flex items-center justify-center" type="button">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-3 gap-space-md pt-space-sm">
{/* Doc 1: Trade License */}
<div className="bg-surface-container-low rounded-xl p-space-sm flex flex-col justify-between shadow-sm">
<div className="flex items-center justify-between mb-2">
<span className="font-label-md text-label-md font-bold text-primary">{t("pages.admin_approvals.txt_45")}</span>
<span className="px-2 py-0.5 rounded bg-surface-container-lowest text-secondary font-label-sm text-[10px] font-bold">VERIFIED</span>
</div>
<p className="font-body-sm text-[12px] text-on-surface-variant mb-3">{t("pages.admin_approvals.txt_tr-ctg-449102-b")}</p>
<button className="h-8 rounded bg-surface-container-lowest hover:bg-surface-container text-primary font-label-sm text-label-sm font-semibold flex items-center justify-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">file_open</span>
<span>{t("pages.admin_approvals.txt_pdf")}</span>
</button>
</div>
{/* Doc 2: National ID / Board Resolution */}
<div className="bg-surface-container-low rounded-xl p-space-sm flex flex-col justify-between shadow-sm">
<div className="flex items-center justify-between mb-2">
<span className="font-label-md text-label-md font-bold text-primary">{t("pages.admin_approvals.txt_48")}</span>
<span className="px-2 py-0.5 rounded bg-surface-container-lowest text-secondary font-label-sm text-[10px] font-bold">PORICHOY OK</span>
</div>
<p className="font-body-sm text-[12px] text-on-surface-variant mb-3">{t("pages.admin_approvals.txt_8291039481")}</p>
<button className="h-8 rounded bg-surface-container-lowest hover:bg-surface-container text-primary font-label-sm text-label-sm font-semibold flex items-center justify-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">assignment_ind</span>
<span>{t("pages.admin_approvals.txt_50")}</span>
</button>
</div>
{/* Quick Action Execution */}
<div className="bg-primary text-surface-container-lowest rounded-xl p-space-sm flex flex-col justify-between shadow-sm">
<div>
<span className="font-label-md text-label-md font-bold text-secondary-container">{t("pages.admin_approvals.txt_51")}</span>
<p className="font-body-sm text-[12px] text-on-primary-container mt-1">{t("pages.admin_approvals.txt_52")}</p>
</div>
<div className="flex items-center gap-2 mt-2">
<button className="flex-1 h-8 rounded bg-secondary-container text-on-secondary-fixed font-label-md text-label-md font-bold hover:bg-secondary-fixed transition-all flex items-center justify-center gap-1" type="button">
<span className="material-symbols-outlined text-[16px]">check_circle</span>
<span>{t("pages.admin_approvals.txt_53")}</span>
</button>
<button className="h-8 px-3 rounded bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary/80" type="button">
            {t("common.close")}</button>
</div>
</div>
</div>
</div>
{/* Institutional Compliance & Audit Footer Note */}
<div className="w-full bg-surface-container-low rounded-xl p-space-md shadow-sm flex flex-col sm:flex-row items-center justify-between gap-space-sm text-on-surface-variant font-label-sm text-label-sm">
<div className="flex items-center gap-space-sm">
<div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-secondary-container shrink-0">
<span className="material-symbols-outlined text-[18px]">lock_clock</span>
</div>
<div>
<span className="font-bold text-primary">{t("pages.admin_approvals.txt_fiduciary_security_audit")}</span>
<span className="text-on-surface-variant block sm:inline ml-1">{t("pages.admin_approvals.txt_--")}</span>
</div>
</div>
<div className="shrink-0 font-numerical-data text-[11px] text-on-surface-variant/80">
      ISO/IEC 27001 • BTRC Regulatory Gateway #CTG-9
    </div>
</div>
{/* MODAL 1: Interactive Approval Confirmation Flow Modal (Simulated in-flow DOM) */}
<div className="hidden fixed inset-0 z-50 flex items-center justify-center bg-primary/60 p-space-md" id="approvalConfirmationModal">
<div className="w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl p-space-xl flex flex-col space-y-space-md">
<div className="flex items-start justify-between">
<div className="flex items-center gap-space-sm">
<div className="w-12 h-12 rounded-xl bg-secondary-container/20 text-secondary flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[30px] font-bold">verified_user</span>
</div>
<div>
<h2 className="font-headline-sm text-headline-sm font-bold text-primary leading-tight">{t("pages.admin_approvals.txt_56")}</h2>
<span className="font-label-sm text-label-sm text-on-surface-variant">Master Super Admin Fiduciary Consent</span>
</div>
</div>
<button className="w-8 h-8 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant flex items-center justify-center" type="button">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="bg-surface-container-low rounded-xl p-space-md space-y-2">
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant">{t("pages.admin_approvals.txt_57")}</span>
<span className="font-bold text-primary font-label-md text-label-md" id="modalTargetName">{t("pages.admin_approvals.txt_43")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant">{t("pages.admin_approvals.txt_58")}</span>
<span className="font-bold text-primary font-numerical-data" id="modalTargetMobile">01712-889901</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant">{t("pages.admin_approvals.txt_role")}</span>
<span className="font-bold text-secondary font-label-md text-label-md" id="modalTargetRole">{t("pages.admin_approvals.txt_developer")}</span>
</div>
<div className="flex items-center justify-between text-body-sm font-body-sm">
<span className="text-on-surface-variant">{t("pages.admin_approvals.txt_60")}</span>
<span className="font-bold text-on-surface text-right max-w-[240px] truncate" id="modalTargetEntity">{t("pages.admin_approvals.txt_61")}</span>
</div>
</div>
<div className="bg-surface-container-high/40 rounded-xl p-space-sm flex items-start gap-space-xs text-body-sm text-body-sm text-on-surface-variant">
<span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">info</span>
<span>
          {t("pages.admin_approvals.txt_otppin")}<strong className="text-primary font-numerical-data" id="modalMaskedMobile">01712-889901</strong> {t("pages.admin_approvals.txt_account_created_successfully")}</span>
</div>
<div className="flex items-center justify-end gap-space-sm pt-2">
<button className="h-10 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md font-semibold transition-all" type="button">
          {t("pages.admin_approvals.txt_cancel")}</button>
<button className="h-10 px-space-lg rounded-lg bg-primary hover:bg-primary-container text-surface-container-lowest font-label-md text-label-md font-bold shadow-md flex items-center gap-2 transition-all" type="button">
<span className="material-symbols-outlined text-secondary-container text-[18px]">verified</span>
<span>{t("pages.admin_approvals.txt_approve")}</span>
</button>
</div>
</div>
</div>
{/* MODAL 2: Interactive Rejection Reason Modal */}
<div className="hidden fixed inset-0 z-50 flex items-center justify-center bg-primary/60 p-space-md" id="rejectionModal">
<div className="w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl p-space-xl flex flex-col space-y-space-md">
<div className="flex items-start justify-between">
<div className="flex items-center gap-space-sm">
<div className="w-12 h-12 rounded-xl bg-error-container text-on-error-container flex items-center justify-center shrink-0">
<span className="material-symbols-outlined text-[30px] font-bold">cancel</span>
</div>
<div>
<h2 className="font-headline-sm text-headline-sm font-bold text-error leading-tight">{t("pages.admin_approvals.txt_66")}</h2>
<span className="font-label-sm text-label-sm text-on-surface-variant">Rejection Ledger Record</span>
</div>
</div>
<button className="w-8 h-8 rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface-variant flex items-center justify-center" type="button">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
<div className="bg-surface-container-low rounded-xl p-space-sm">
<span className="text-body-sm font-body-sm text-on-surface-variant">{t("pages.admin_approvals.txt_67")}</span>
<strong className="text-primary font-label-md text-label-md" id="rejectTargetName">{t("pages.admin_approvals.txt_01823-998877")}</strong>
</div>
{/* Predefined Reasons Checklist */}
<div className="space-y-2">
<label className="font-label-md text-label-md font-bold text-on-surface block">{t("pages.admin_approvals.txt_69")}</label>
<label className="flex items-center gap-space-sm p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
<input defaultChecked={true} className="accent-primary" name="reject_reason" type="radio" defaultValue={t("dashboard_extra.extra_185")} />
<span className="font-body-md text-body-md text-on-surface">{t("pages.admin_approvals.txt_incomplete_documentation")}</span>
</label>
<label className="flex items-center gap-space-sm p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
<input className="accent-primary" name="reject_reason" type="radio" defaultValue={t("dashboard_extra.extra_186")} />
<span className="font-body-md text-body-md text-on-surface">{t("pages.admin_approvals.txt_71")}</span>
</label>
<label className="flex items-center gap-space-sm p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
<input className="accent-primary" name="reject_reason" type="radio" defaultValue={t("dashboard_extra.extra_187")} />
<span className="font-body-md text-body-md text-on-surface">{t("pages.admin_approvals.txt_unauthorized_company_claim")}</span>
</label>
<label className="flex items-center gap-space-sm p-2.5 rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
<input className="accent-primary" name="reject_reason" type="radio" defaultValue={t("dashboard_extra.extra_188")} />
<span className="font-body-md text-body-md text-on-surface">{t("pages.admin_approvals.txt_fraud_prevention")}</span>
</label>
</div>
{/* Custom Administrative Remark */}
<div>
<label className="font-label-sm text-label-sm font-semibold text-on-surface-variant block mb-1">{t("pages.admin_approvals.txt_74")}</label>
<textarea className="w-full p-2.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm focus:outline-none focus:bg-surface-container-lowest shadow-sm" placeholder={t("pages.admin_approvals.placeholder_75")} rows={2}></textarea>
</div>
<div className="flex items-center justify-end gap-space-sm pt-2">
<button className="h-10 px-space-md rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-md text-label-md font-semibold transition-all" type="button">
          {t("pages.admin_approvals.txt_76")}</button>
<button className="h-10 px-space-lg rounded-lg bg-error hover:bg-on-error-container text-on-error font-label-md text-label-md font-bold shadow-md flex items-center gap-1.5 transition-all" type="button">
<span className="material-symbols-outlined text-[18px]">block</span>
<span>{t("pages.admin_approvals.txt_77")}</span>
</button>
</div>
</div>
</div>
{/* Operational Toast / Feedback Notification Pill */}
<div className="hidden fixed bottom-12 right-12 z-50 bg-primary text-surface-container-lowest px-space-md py-3 rounded-xl shadow-2xl flex items-center gap-space-sm font-label-md text-label-md transition-all" id="actionToast">
<span className="material-symbols-outlined text-secondary-container text-[22px]">check_circle</span>
<span id="toastMessage">{t("pages.admin_approvals.txt_sms")}</span>
</div>
</div>

      </div>
    </DashboardShell>
  );
}
