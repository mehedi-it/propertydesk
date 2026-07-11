import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  return (
    <DashboardShell role="admin" title="Roles & Permissions">
      <div className="w-full  bg-surface min-h-screen px-space-lg py-space-md">
        <div className="flex flex-col w-full">
{/* Top Level Admin Breadcrumb & System State */}
<div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-md">
<div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px]">security</span>
<span>{t("pages.admin_roles.txt_1")}</span>
<span className="text-outline">/</span>
<span className="text-primary font-bold">{t("dashboard_extra.extra_199")}</span>
<span className="bg-surface-container-high text-primary px-1.5 py-0.5 rounded-full font-bold ml-space-xs">CTG-POL-v9.4</span>
</div>
<div className="flex items-center gap-space-sm">
<span className="inline-flex items-center gap-1.5 bg-surface-container-high px-2.5 py-1 rounded-full text-primary font-numerical-data text-numerical-data text-xs">
<span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
        {t("pages.admin_roles.txt_l5_root")}</span>
<span className="text-on-surface-variant font-body-sm text-body-sm hidden sm:inline">{t("pages.admin_roles.txt_4")}</span>
</div>
</div>
{/* Header Banner with Context & CTA Actions */}
<div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm mb-space-lg">
<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
<div className="max-w-3xl">
<div className="flex items-center gap-space-sm mb-space-xs">
<span className="inline-block px-2 py-0.5 bg-primary text-on-primary font-label-sm text-label-sm rounded uppercase tracking-wider font-bold">Institutional RBAC</span>
<span className="text-on-surface-variant font-label-sm text-label-sm">{t("pages.admin_roles.txt_5")}</span>
</div>
<h1 className="font-headline-xl text-headline-xl text-primary tracking-tight font-bold mb-space-xs">
          {t("pages.admin_roles.txt_role-based_access_control_-_rb")}</h1>
<p className="font-body-md text-body-md text-on-surface-variant">
          {t("pages.admin_roles.txt_7")}</p>
</div>
{/* Action Buttons */}
<div className="flex items-center gap-space-sm shrink-0">
<button className="h-10 px-space-md bg-surface-container-high hover:bg-surface-variant text-primary font-label-md text-label-md rounded-lg flex items-center gap-1.5 transition-all shadow-sm" id="btnReset">
<span className="material-symbols-outlined text-[18px]">restart_alt</span>
<span>{t("pages.admin_roles.txt_reset")}</span>
</button>
<button className="h-10 px-space-lg bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-md text-label-md rounded-lg flex items-center gap-2 font-bold shadow-md transition-all active:scale-[0.98]" id="btnSaveOpen">
<span className="material-symbols-outlined text-[18px]">save</span>
<span>{t("pages.admin_roles.txt_save_permissions")}</span>
</button>
</div>
</div>
{/* Security & Principle Notification Strip */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-space-md mt-space-lg pt-space-lg bg-surface-container-low rounded-lg p-space-md">
{/* Admin Column Notice */}
<div className="flex items-start gap-space-sm p-space-sm bg-surface-container-lowest rounded-lg shadow-sm">
<div className="p-2 rounded bg-primary text-on-primary shrink-0">
<span className="material-symbols-outlined text-[20px]">lock</span>
</div>
<div className="flex flex-col">
<div className="font-label-md text-label-md text-primary font-bold flex items-center gap-1.5">
<span>{t("pages.admin_roles.txt_admin_column_locked")}</span>
<span className="material-symbols-outlined text-[14px] text-outline">verified</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            {t("pages.admin_roles.txt_11")}</p>
</div>
</div>
{/* Image & Private Field Rule Notice */}
<div className="flex items-start gap-space-sm p-space-sm bg-secondary-fixed/30 rounded-lg shadow-sm">
<div className="p-2 rounded bg-secondary-container text-on-secondary-container shrink-0">
<span className="material-symbols-outlined text-[20px]">visibility_off</span>
</div>
<div className="flex flex-col">
<div className="font-label-md text-label-md text-on-secondary-fixed font-bold flex items-center gap-1.5">
<span>{t("pages.admin_roles.txt_image_amp_private_field_rule")}</span>
<span className="bg-secondary-container text-on-secondary-container text-[10px] px-1.5 py-0.2 rounded font-bold uppercase">Zero Leak</span>
</div>
<p className="font-body-sm text-body-sm text-on-secondary-variant mt-0.5">
            {t("pages.admin_roles.txt_13")}</p>
</div>
</div>
</div>
</div>
{/* Role Quick Overview Stat Strip */}
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-space-sm mb-space-lg">
<div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>{t("pages.admin_approvals.txt_buyer")}</span>
<span className="material-symbols-outlined text-[16px] text-outline">shopping_bag</span>
</div>
<div className="mt-2 flex items-baseline justify-between">
<span className="font-numerical-data text-headline-sm text-primary">{t("pages.admin_roles.txt_14")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin_roles.txt_15")}</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>{t("pages.admin_roles.txt_seller")}</span>
<span className="material-symbols-outlined text-[16px] text-outline">real_estate_agent</span>
</div>
<div className="mt-2 flex items-baseline justify-between">
<span className="font-numerical-data text-headline-sm text-primary">{t("pages.admin_roles.txt_17")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin_roles.txt_18")}</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>{t("pages.admin_approvals.txt_agent")}</span>
<span className="material-symbols-outlined text-[16px] text-outline">badge</span>
</div>
<div className="mt-2 flex items-baseline justify-between">
<span className="font-numerical-data text-headline-sm text-primary">{t("pages.admin_roles.txt_19")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin_roles.txt_20")}</span>
</div>
</div>
<div className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm flex flex-col justify-between">
<div className="flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
<span>{t("pages.admin_approvals.txt_developer")}</span>
<span className="material-symbols-outlined text-[16px] text-outline">engineering</span>
</div>
<div className="mt-2 flex items-baseline justify-between">
<span className="font-numerical-data text-headline-sm text-primary">{t("pages.admin_roles.txt_17")}</span>
<span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin_roles.txt_21")}</span>
</div>
</div>
<div className="bg-primary-container text-on-primary p-space-sm rounded-lg shadow-sm flex flex-col justify-between col-span-2 sm:col-span-1">
<div className="flex items-center justify-between text-on-primary-container font-label-sm text-label-sm">
<span className="text-on-primary font-bold">{t("pages.admin_roles.txt_22")}</span>
<span className="material-symbols-outlined text-[16px] text-secondary-container">shield_with_heart</span>
</div>
<div className="mt-2 flex items-baseline justify-between">
<span className="font-numerical-data text-headline-sm text-secondary-container">{t("pages.admin_roles.txt_23")}</span>
<span className="font-label-sm text-label-sm text-on-primary-container">{t("pages.admin_roles.txt_24")}</span>
</div>
</div>
</div>
{/* Permissions Matrix Main Container */}
<div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-space-xl">
{/* Table Toolbar with Search and Legend */}
<div className="p-space-md bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-space-md">
<div className="flex items-center gap-space-md flex-1 max-w-md">
<div className="relative w-full">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[18px]">filter_list</span>
<input className="w-full h-9 pl-9 pr-space-md bg-surface-container-lowest rounded-lg text-on-surface font-body-sm text-body-sm focus:outline-none shadow-xs" id="permSearch" placeholder={t("pages.admin_roles.placeholder_25")} type="text" />
</div>
</div>
{/* Interactive Legend */}
<div className="flex flex-wrap items-center gap-space-md font-label-sm text-label-sm text-on-surface-variant">
<div className="flex items-center gap-1.5">
<span className="w-5 h-5 rounded-full bg-surface-container-lowest text-secondary font-bold flex items-center justify-center text-[11px] shadow-xs">✓</span>
<span>{t("pages.admin_roles.txt_permitted")}</span>
</div>
<div className="flex items-center gap-1.5">
<span className="w-5 h-5 rounded-full bg-surface-container text-outline font-bold flex items-center justify-center text-[11px]">✗</span>
<span>{t("pages.admin_roles.txt_restricted")}</span>
</div>
<div className="flex items-center gap-1.5">
<span className="w-5 h-5 rounded-full bg-secondary-fixed/50 text-secondary font-bold flex items-center justify-center text-[10px]">OWN</span>
<span>{t("pages.admin_roles.txt_28")}</span>
</div>
<div className="flex items-center gap-1.5">
<span className="material-symbols-outlined text-[15px] text-primary">lock</span>
<span className="text-primary font-bold">{t("pages.admin_roles.txt_29")}</span>
</div>
</div>
</div>
{/* The Matrix Table */}
<div className="w-full overflow-x-auto">
<table className="w-full text-left font-body-md text-body-md border-collapse min-w-[960px]">
<thead>
<tr className="bg-primary text-on-primary">
<th className="py-3.5 px-space-lg font-label-lg text-label-lg uppercase tracking-wide w-2/5">
              {t("pages.admin_roles.txt_permission_name_amp_descriptio")}</th>
<th className="py-3.5 px-space-md font-label-lg text-label-lg text-center w-28">
<div className="flex flex-col items-center">
<span>{t("roles.buyer")}</span>
<span className="text-[10px] text-on-primary-container font-normal uppercase">Buyer</span>
</div>
</th>
<th className="py-3.5 px-space-md font-label-lg text-label-lg text-center w-28">
<div className="flex flex-col items-center">
<span>{t("roles.seller")}</span>
<span className="text-[10px] text-on-primary-container font-normal uppercase">Seller</span>
</div>
</th>
<th className="py-3.5 px-space-md font-label-lg text-label-lg text-center w-28">
<div className="flex flex-col items-center">
<span>{t("roles.agent")}</span>
<span className="text-[10px] text-on-primary-container font-normal uppercase">Agent</span>
</div>
</th>
<th className="py-3.5 px-space-md font-label-lg text-label-lg text-center w-28">
<div className="flex flex-col items-center">
<span>{t("roles.developer")}</span>
<span className="text-[10px] text-on-primary-container font-normal uppercase">Developer</span>
</div>
</th>
<th className="py-3.5 px-space-md font-label-lg text-label-lg text-center w-36 bg-primary-container text-secondary-container">
<div className="flex flex-col items-center">
<span className="flex items-center gap-1">
<span className="material-symbols-outlined text-[15px]">lock</span>
<span>{t("pages.admin_roles.txt_22")}</span>
</span>
<span className="text-[10px] text-on-primary-container font-normal uppercase">Super Admin</span>
</div>
</th>
</tr>
</thead>
<tbody className="divide-none" id="matrixTableBody">
{/* ================= GROUP 1: PROPERTY & MEDIA VISIBILITY ================= */}
<tr className="bg-surface-container font-label-md text-label-md text-primary">
<td className="py-2.5 px-space-lg flex items-center justify-between" colSpan={6}>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-primary">photo_library</span>
<span className="font-bold">{t("pages.admin_roles.txt_property_amp_media_visibility")}</span>
<span className="bg-surface-container-high px-2 py-0.5 rounded-full text-xs font-numerical-data">{t("pages.admin_roles.txt_32")}</span>
</div>
<span className="text-on-surface-variant text-[11px] font-normal uppercase tracking-wider">{t("pages.admin_roles.txt_33")}</span>
</td>
</tr>
{/* Row 1.1: Browse Text Only */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("dashboard_extra.extra_200")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_35")}</div>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 1.2: HIGHLIGHTED IMAGE ACCESS (Strict Business Rule) */}
<tr className="bg-secondary-fixed/20 hover:bg-secondary-fixed/30 transition-colors duration-150">
<td className="py-3 px-space-lg relative pl-8">
<div className="absolute left-2 top-0 bottom-0 w-1.5 bg-secondary-container rounded-r"></div>
<div className="flex items-center gap-2">
<span className="font-label-md text-label-md text-secondary font-bold">{t("pages.admin_roles.txt_image_access")}</span>
<span className="bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Strict Business Rule</span>
</div>
<div className="font-body-sm text-body-sm text-on-secondary-variant mt-0.5 font-medium">
                {t("pages.admin_roles.txt_strict_business_rule_only_admi")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container-highest text-error font-bold leading-6 text-sm" title={t("pages.admin_roles.title_39")}>✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container-highest text-error font-bold leading-6 text-sm" title={t("pages.admin_roles.title_39")}>✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container-highest text-error font-bold leading-6 text-sm" title={t("pages.admin_roles.title_39")}>✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container-highest text-error font-bold leading-6 text-sm" title={t("pages.admin_roles.title_39")}>✕</span>
</td>
<td className="py-3 px-space-md text-center bg-secondary-container/20">
<span className="inline-flex items-center gap-1 text-on-secondary-container font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-secondary-container">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_40")}</span>
</td>
</tr>
{/* Row 1.3: HIGHLIGHTED CONFIDENTIAL INFO */}
<tr className="bg-error-container/20 hover:bg-error-container/30 transition-colors duration-150">
<td className="py-3 px-space-lg relative pl-8">
<div className="absolute left-2 top-0 bottom-0 w-1.5 bg-error rounded-r"></div>
<div className="flex items-center gap-2">
<span className="font-label-md text-label-md text-error font-bold">{t("pages.admin_roles.txt_confidential_info")}</span>
<span className="bg-error text-on-error px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Secret / Restricted</span>
</div>
<div className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                {t("pages.admin_roles.txt_cs_rs_sa_bs")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 1.4: Owner Info */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_43")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_44")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block px-2 py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-label-sm font-bold">Own only</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block px-2 py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-label-sm font-bold">Own only</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* ================= GROUP 2: PROPERTY POST & MANAGEMENT ================= */}
<tr className="bg-surface-container font-label-md text-label-md text-primary">
<td className="py-2.5 px-space-lg flex items-center justify-between" colSpan={6}>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-primary">add_business</span>
<span className="font-bold">{t("pages.admin_roles.txt_post_amp_management")}</span>
<span className="bg-surface-container-high px-2 py-0.5 rounded-full text-xs font-numerical-data">{t("pages.admin_roles.txt_46")}</span>
</div>
<span className="text-on-surface-variant text-[11px] font-normal uppercase tracking-wider">{t("pages.admin_roles.txt_47")}</span>
</td>
</tr>
{/* Row 2.1: Post New Listing */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_48")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_49")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 2.2: Publish Live */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_50")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_51")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 2.3: Edit Request */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_52")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_53")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* ================= GROUP 3: REQUIREMENTS & MATCHING ACCESS ================= */}
<tr className="bg-surface-container font-label-md text-label-md text-primary">
<td className="py-2.5 px-space-lg flex items-center justify-between" colSpan={6}>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-primary">hub</span>
<span className="font-bold">{t("pages.admin_roles.txt_requirements_amp_matching")}</span>
<span className="bg-surface-container-high px-2 py-0.5 rounded-full text-xs font-numerical-data">{t("pages.admin_roles.txt_32")}</span>
</div>
<span className="text-on-surface-variant text-[11px] font-normal uppercase tracking-wider">{t("pages.admin_roles.txt_55")}</span>
</td>
</tr>
{/* Row 3.1: Buyer Requirement */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_56")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_57")}</div>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 3.2: Developer JV */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_joint_venture_jv")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_59")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 3.3: Match Results */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_60")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_61")}</div>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block px-2 py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-label-sm font-bold">Own listings</span>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 3.4: Manual Match */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_62")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_201")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* ================= GROUP 4: VISITS & DEALS NEGOTIATION ================= */}
<tr className="bg-surface-container font-label-md text-label-md text-primary">
<td className="py-2.5 px-space-lg flex items-center justify-between" colSpan={6}>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-primary">pin_drop</span>
<span className="font-bold">{t("pages.admin_roles.txt_visits_amp_deals")}</span>
<span className="bg-surface-container-high px-2 py-0.5 rounded-full text-xs font-numerical-data">{t("pages.admin_roles.txt_32")}</span>
</div>
<span className="text-on-surface-variant text-[11px] font-normal uppercase tracking-wider">{t("pages.admin_roles.txt_64")}</span>
</td>
</tr>
{/* Row 4.1: Request Visit */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_65")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_66")}</div>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<label className="cursor-pointer inline-flex items-center justify-center p-1 rounded hover:bg-surface-container">
<input defaultChecked={true} className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary" type="checkbox" />
</label>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 4.2: Confirm Visit & Assign Officer */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_67")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_propertydesk")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 4.3: Offers and Counter-offers */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_69")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_70")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block px-2 py-0.5 rounded bg-surface-container-high text-primary font-label-sm text-label-sm font-bold">Assigned only</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 4.4: Deal Closing */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_71")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("dashboard_extra.extra_202")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* ================= GROUP 5: SYSTEM & AUDIT ADMINISTRATION ================= */}
<tr className="bg-surface-container font-label-md text-label-md text-primary">
<td className="py-2.5 px-space-lg flex items-center justify-between" colSpan={6}>
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[18px] text-primary">admin_panel_settings</span>
<span className="font-bold">{t("pages.admin_roles.txt_system_amp_audit")}</span>
<span className="bg-surface-container-high px-2 py-0.5 rounded-full text-xs font-numerical-data">{t("pages.admin_roles.txt_73")}</span>
</div>
<span className="text-on-surface-variant text-[11px] font-normal uppercase tracking-wider">{t("pages.admin_roles.txt_74")}</span>
</td>
</tr>
{/* Row 5.1: User Suspend */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_75")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_76")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
{/* Row 5.2: Audit Logs */}
<tr className="hover:bg-surface-container-low transition-colors duration-150">
<td className="py-3 px-space-lg">
<div className="font-label-md text-label-md text-on-surface font-bold">{t("pages.admin_roles.txt_77")}</div>
<div className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.admin_roles.txt_78")}</div>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center">
<span className="inline-block w-6 h-6 rounded bg-surface-container text-outline font-bold leading-6 text-sm">✕</span>
</td>
<td className="py-3 px-space-md text-center bg-primary-container/5">
<span className="inline-flex items-center gap-1 text-primary font-bold font-numerical-data text-xs px-2 py-0.5 rounded bg-surface-container-high">
<span className="material-symbols-outlined text-[14px]">lock</span> {t("pages.admin_roles.txt_36")}</span>
</td>
</tr>
</tbody>
</table>
</div>
{/* Table Footer Meta */}
<div className="p-space-md bg-surface-container-low flex flex-wrap items-center justify-between text-on-surface-variant font-body-sm text-body-sm gap-space-sm">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-[16px] text-outline">verified_user</span>
<span>{t("pages.admin_roles.txt_rbac-ctg-sec-2024-84_sha-256")}</span>
</div>
<div>
<span>{t("pages.admin_roles.txt_80")}</span>
</div>
</div>
</div>
{/* Role Integrity & Visual Architecture Section */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg mb-space-xl">
{/* Visual RBAC Graph / Ring */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-sm">
<span className="font-label-md text-label-md text-primary font-bold">{t("pages.admin_roles.txt_81")}</span>
<span className="bg-surface-container-high text-primary px-2 py-0.5 rounded font-numerical-data text-xs">Security Matrix</span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
          {t("pages.admin_roles.txt_82")}</p>
</div>
<div className="flex items-center justify-center py-space-md">
{/* Compact SVG Donut Chart representing RBAC access distribution */}
<div className="relative w-44 h-44 flex items-center justify-center">
<svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
{/* Super admin ring segment (100%) */}
<circle cx="50" cy="50" fill="none" r="38" stroke="#e5eeff" strokeWidth="12" />
{/* Active role segments: 4+5+6+5 out of 17 per role */}
<circle cx="50" cy="50" fill="none" r="38" stroke="#00152f" strokeDasharray="100 240" strokeDashoffset="0" strokeWidth="12" />
<circle cx="50" cy="50" fill="none" r="38" stroke="#febb2b" strokeDasharray="60 240" strokeDashoffset="-100" strokeWidth="12" />
<circle cx="50" cy="50" fill="none" r="38" stroke="#7d5800" strokeDasharray="40 240" strokeDashoffset="-160" strokeWidth="12" />
</svg>
<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
<span className="font-numerical-data text-headline-lg text-primary">100%</span>
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.admin_roles.txt_83")}</span>
</div>
</div>
</div>
<div className="grid grid-cols-3 gap-2 text-center pt-space-sm font-label-sm text-label-sm">
<div className="p-1.5 bg-surface-container rounded">
<span className="block text-primary font-bold">{t("pages.admin_roles.txt_84")}</span>
<span className="text-on-surface-variant text-[10px]">Super Admin</span>
</div>
<div className="p-1.5 bg-secondary-fixed/30 rounded">
<span className="block text-secondary font-bold">{t("pages.admin_roles.txt_85")}</span>
<span className="text-on-surface-variant text-[10px]">Zero Image</span>
</div>
<div className="p-1.5 bg-surface-container rounded">
<span className="block text-primary font-bold">{t("pages.admin_roles.txt_86")}</span>
<span className="text-on-surface-variant text-[10px]">Immutable</span>
</div>
</div>
</div>
{/* Chattogram Land Privacy Guidelines Card */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
<div>
<div className="flex items-center gap-2 mb-space-sm text-primary">
<span className="material-symbols-outlined text-[20px] text-secondary">verified</span>
<h2 className="font-label-lg text-label-lg font-bold">{t("pages.admin_roles.txt_87")}</h2>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
          {t("pages.admin_roles.txt_88")}</p>
<ul className="space-y-space-sm font-body-sm text-body-sm text-on-surface">
<li className="flex items-start gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5">check_circle</span>
<span><strong>{t("pages.admin_roles.txt_89")}</strong> {t("pages.admin_roles.txt_90")}</span>
</li>
<li className="flex items-start gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5">check_circle</span>
<span><strong>{t("pages.admin_roles.txt_91")}</strong> {t("pages.admin_roles.txt_92")}</span>
</li>
<li className="flex items-start gap-2">
<span className="material-symbols-outlined text-[18px] text-secondary shrink-0 mt-0.5">check_circle</span>
<span><strong>{t("pages.admin_roles.txt_93")}</strong> {t("pages.admin_roles.txt_94")}</span>
</li>
</ul>
</div>
<div className="p-space-sm bg-surface-container rounded-lg mt-space-md flex items-center justify-between text-primary font-label-sm text-label-sm">
<span>{t("pages.admin_roles.txt_cdapl2024")}</span>
<span className="font-bold underline cursor-pointer">{t("pages.admin_roles.txt_96")}</span>
</div>
</div>
{/* Security Officer Audit Card */}
<div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col justify-between">
<div>
<div className="flex items-center justify-between mb-space-sm">
<div className="flex items-center gap-2 text-primary">
<span className="material-symbols-outlined text-[20px]">badge</span>
<h2 className="font-label-lg text-label-lg font-bold">{t("pages.admin_roles.txt_97")}</h2>
</div>
<span className="w-2 h-2 rounded-full bg-secondary"></span>
</div>
<p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">
          {t("pages.admin_roles.txt_98")}</p>
<div className="bg-surface-container-low p-space-sm rounded-lg mb-space-md">
<div className="flex items-center gap-space-sm">
<div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-bold text-sm">
              TI
            </div>
<div>
<div className="font-label-md text-label-md text-primary font-bold">Engr. Tariqul Islam</div>
<div className="font-label-sm text-label-sm text-on-surface-variant">Chief Registrar | Root L5 Auth</div>
</div>
</div>
<div className="mt-space-sm pt-space-xs text-on-surface-variant font-label-sm text-label-sm flex justify-between">
<span>{t("pages.admin_roles.txt_10323010418")}</span>
<span className="text-primary font-bold">BST 14:48:12</span>
</div>
</div>
</div>
<div className="p-space-sm bg-surface-container rounded-lg flex items-center gap-2 text-primary font-label-sm text-label-sm">
<span className="material-symbols-outlined text-[16px] text-secondary">shield</span>
<span>{t("pages.admin_roles.txt_-")}</span>
</div>
</div>
</div>
{/* Save Confirmation Dialog Preview (Interactive Bottom Modal / Card) */}
<div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-xs flex items-center justify-center p-space-md transition-opacity duration-200 hidden" id="saveConfirmModal">
<div className="bg-surface-container-lowest rounded-xl max-w-lg w-full p-space-lg shadow-xl relative animate-in fade-in zoom-in-95 duration-150">
<div className="flex items-center justify-between pb-space-sm mb-space-md">
<div className="flex items-center gap-space-sm text-primary">
<div className="p-2 bg-secondary-fixed/50 text-secondary rounded">
<span className="material-symbols-outlined text-[22px]">policy</span>
</div>
<div>
<h3 className="font-headline-sm text-headline-sm font-bold text-primary">{t("pages.admin_roles.txt_100")}</h3>
<p className="font-label-sm text-label-sm text-on-surface-variant">Audit Log Warning &amp; Cryptographic Sign</p>
</div>
</div>
<button className="p-1 rounded text-outline hover:text-on-surface hover:bg-surface-container transition-colors" id="btnModalClose">
<span className="material-symbols-outlined text-[20px]">close</span>
</button>
</div>
{/* Warning Box */}
<div className="p-space-md bg-secondary-fixed/20 rounded-lg mb-space-md">
<div className="flex items-start gap-space-sm">
<span className="material-symbols-outlined text-[20px] text-secondary mt-0.5 shrink-0">warning</span>
<div className="font-body-sm text-body-sm text-on-secondary-variant">
<strong>{t("pages.admin_roles.txt_101")}</strong> {t("pages.admin_roles.txt_rbac")}</div>
</div>
</div>
{/* Audit Metadata Preview */}
<div className="bg-surface-container-low p-space-sm rounded-lg mb-space-lg space-y-1.5 font-label-sm text-label-sm">
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.admin_roles.txt_102")}</span>
<span className="font-bold text-primary">RBAC_PERMISSIONS_UPDATE</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.admin_roles.txt_103")}</span>
<span className="font-bold text-primary">chattogram.hq@propertydesk.mehediit.com</span>
</div>
<div className="flex justify-between text-on-surface-variant">
<span>{t("pages.admin_roles.txt_104")}</span>
<span className="font-numerical-data text-outline">f7c3...901e (SHA-256)</span>
</div>
</div>
{/* Modal Action Buttons */}
<div className="flex items-center justify-end gap-space-sm">
<button className="px-space-md py-2 bg-surface-container-high hover:bg-surface-variant text-primary font-label-md text-label-md rounded-lg transition-colors" id="btnModalCancel">
          {t("pages.admin_approvals.txt_cancel")}</button>
<button className="px-space-lg py-2 bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-label-md text-label-md rounded-lg font-bold transition-all shadow-md flex items-center gap-1.5" id="btnModalConfirm">
<span className="material-symbols-outlined text-[18px]">verified</span>
<span>{t("pages.admin_roles.txt_105")}</span>
</button>
</div>
</div>
</div>
{/* Toast Notification Container for interactive actions */}
<div className="fixed bottom-6 right-6 z-50 bg-primary text-on-primary px-space-lg py-space-md rounded-lg shadow-xl flex items-center gap-space-sm transition-all duration-300 translate-y-20 opacity-0 pointer-events-none" id="toastSuccess">
<span className="material-symbols-outlined text-secondary-container text-[22px]">task_alt</span>
<div>
<div className="font-label-md text-label-md font-bold text-on-primary">{t("pages.admin_roles.txt_106")}</div>
<div className="font-body-sm text-body-sm text-on-primary-container">{t("pages.admin_roles.txt_id_rbac-84-ok")}</div>
</div>
</div>
</div>
{/* Vanilla JavaScript for Client-side Micro-interactions */}

      </div>
    </DashboardShell>
  );
}
