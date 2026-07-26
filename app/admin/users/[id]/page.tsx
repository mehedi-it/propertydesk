import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq, and, isNull } from "drizzle-orm";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { users, pinCredentials, agentProfiles, developerProfiles } from "@/db/schema";
import {
  adminSuspendUserAction,
  adminReactivateUserAction,
  adminResetPinAction,
  adminEditUserAction,
} from "@/lib/actions/user";

export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const { id } = await params;
  const db = await getDb();

  const user = await db
    .select()
    .from(users)
    .where(and(eq(users.id, id), isNull(users.deleted_at)))
    .get();

  if (!user) {
    notFound();
  }

  const cred = await db
    .select()
    .from(pinCredentials)
    .where(eq(pinCredentials.user_id, user.id))
    .get();

  const [agentProfile, developerProfile] = await Promise.all([
    user.role === "agent"
      ? db.select().from(agentProfiles).where(eq(agentProfiles.user_id, user.id)).get()
      : null,
    user.role === "developer"
      ? db.select().from(developerProfiles).where(eq(developerProfiles.user_id, user.id)).get()
      : null,
  ]);

  return (
    <DashboardShell role="admin" title="User Detail Dossier">
      <div className="w-full bg-surface px-space-md py-space-md">
        <div className="flex flex-col w-full space-y-space-md">
          {/* Top Breadcrumb */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm bg-surface-container-lowest px-space-md py-space-sm rounded-xl shadow-sm">
            <div className="flex items-center gap-2 text-on-surface-variant font-label-md text-label-md">
              <Link href="/admin/users" className="hover:text-primary transition-colors flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">group</span>
                <span>{t("pages.admin_users__id_.txt_1")}</span>
              </Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-on-surface font-bold">{user.name}</span>
            </div>
            <div className="flex items-center gap-2 font-numerical-data text-xs text-on-surface-variant">
              <span>{t("pages.admin_users__id_.txt_2")}</span>
              <span className="text-primary font-bold uppercase">{user.role}</span>
            </div>
          </div>

          {/* User Profile Header Card */}
          <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm space-y-space-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
              <div className="flex items-start md:items-center gap-space-md">
                <div className="w-16 h-16 rounded-xl bg-primary-container text-on-primary flex items-center justify-center font-headline-lg text-headline-lg font-bold shadow-md">
                  {user.name.slice(0, 2)}
                </div>
                <div className="flex flex-col space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight">
                      {user.name}
                    </h1>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-primary font-bold text-xs uppercase">
                      {user.role}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${user.account_status === "approved"
                          ? "bg-primary-container text-on-primary"
                          : user.account_status === "suspended"
                            ? "bg-error-container text-error"
                            : "bg-surface-container text-on-surface"
                        }`}
                    >
                      {user.account_status.toUpperCase()}
                    </span>
                  </div>
                  <div className="text-on-surface-variant font-body-sm text-sm flex items-center gap-4">
                    <span className="font-mono text-secondary font-semibold">{user.mobile}</span>
                    {user.email && <span>{user.email}</span>}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                {/* Reset PIN Action: Generates new PIN, hashes with PBKDF2, queues SMS, shows NOTHING in UI */}
                <form
                  action={async () => {
                    "use server";
                    await adminResetPinAction(user.id);
                  }}
                >
                  <button
                    type="submit"
                    className="h-9 px-space-sm rounded-lg bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-md text-label-md font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">lock_reset</span>
                    <span>{t("pages.admin_users__id_.txt_3")}</span>
                  </button>
                </form>

                {user.account_status === "approved" && user.role !== "admin" && (
                  <form
                    action={async () => {
                      "use server";
                      await adminSuspendUserAction(user.id);
                    }}
                  >
                    <button
                      type="submit"
                      className="h-9 px-space-sm rounded-lg bg-surface-container-lowest hover:bg-error-container text-error font-label-md text-label-md font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">pause_circle</span>
                      <span>{t("pages.admin_users__id_.txt_suspend")}</span>
                    </button>
                  </form>
                )}

                {user.account_status === "suspended" && (
                  <form
                    action={async () => {
                      "use server";
                      await adminReactivateUserAction(user.id);
                    }}
                  >
                    <button
                      type="submit"
                      className="h-9 px-space-sm rounded-lg bg-primary text-on-primary hover:bg-primary-container font-label-md text-label-md font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">check_circle</span>
                      <span>{t("pages.admin_users__id_.txt_5")}</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Mandatory Fiduciary PIN Mask Notice */}
            <div className="flex items-center justify-between px-space-md py-2.5 bg-surface-container-low rounded-lg text-on-surface-variant text-body-sm font-body-sm">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-secondary">shield</span>
                <span>
                  <strong>{t("pages.admin_users__id_.txt_6")}</strong> {t("pages.admin_users__id_.txt_secure_pin_masked")}{" "}
                  <span className="font-numerical-data font-bold tracking-widest text-on-surface">••••••</span>)
                </span>
              </div>
            </div>
          </div>

          {/* Security & Credentials Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm space-y-3">
              <h2 className="font-headline-sm text-primary font-bold">{t("pages.admin_users__id_.txt_8")}</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1 border-b border-surface-container">
                  <span className="text-on-surface-variant">{t("pages.admin_users__id_.txt_9")}</span>
                  <span className="font-mono">{cred?.created_at ? new Date(cred.created_at).toLocaleString() : "—"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-surface-container">
                  <span className="text-on-surface-variant">{t("pages.admin_users__id_.txt_10")}</span>
                  <span className="font-mono">
                    {cred?.pin_expires_at ? new Date(cred.pin_expires_at).toLocaleString() : "—"}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-surface-container">
                  <span className="text-on-surface-variant">{t("pages.admin_users__id_.txt_11")}</span>
                  <span className="font-mono font-bold text-error">{cred?.failed_attempts ?? 0} {t("pages.admin_users__id_.txt_12")}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-on-surface-variant">{t("pages.admin_users__id_.txt_13")}</span>
                  <span className="font-bold">
                    {cred?.locked_until && cred.locked_until > Date.now() ? (
                      <span className="text-error">{t("pages.admin_users__id_.txt_14")}{new Date(cred.locked_until).toLocaleTimeString()})</span>
                    ) : (
                      <span className="text-primary">{t("pages.admin_users__id_.txt_15")}</span>
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm space-y-3">
              <h2 className="font-headline-sm text-primary font-bold">{t("pages.admin_users__id_.txt_16")}</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1 border-b border-surface-container">
                  <span className="text-on-surface-variant">{t("pages.admin_users__id_.txt_17")}</span>
                  <span className="font-mono">{user.id}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-surface-container">
                  <span className="text-on-surface-variant">{t("pages.admin_users__id_.txt_18")}</span>
                  <span>{user.language === "en" ? "English" : "বাংলা"}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-surface-container">
                  <span className="text-on-surface-variant">{t("pages.admin_users__id_.txt_19")}</span>
                  <span className="font-mono">{new Date(user.created_at).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-on-surface-variant">{t("pages.admin_users__id_.txt_20")}</span>
                  <span className="font-mono">{new Date(user.updated_at).toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* User Details Edit Form */}
          <div className="bg-surface-container-lowest p-space-md md:p-space-lg rounded-xl shadow-sm border border-surface-container space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-surface-container">
              <h2 className="font-headline-sm text-primary font-bold">
                {t("pages.admin_users__id_.txt_edit_user_details")}</h2>
              <span className="text-xs bg-surface-container px-2.5 py-1 rounded-full font-bold text-on-surface-variant uppercase">
                {t("pages.admin_users__id_.txt_22")}</span>
            </div>

            <form
              action={async (formData: FormData) => {
                "use server";
                await adminEditUserAction(user.id, formData);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface">{t("pages.admin_users__id_.txt_full_name")}</label>
                  <input
                    name="name"
                    defaultValue={user.name}
                    required
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface">{t("pages.admin_users__id_.txt_24")}</label>
                  <input
                    name="email"
                    type="email"
                    defaultValue={user.email || ""}
                    placeholder="email@example.com"
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface">{t("pages.admin_users__id_.txt_role")}</label>
                  <select
                    name="role"
                    defaultValue={user.role}
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm font-semibold border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  >
                    <option value="buyer">{t("pages.admin_users__id_.txt_buyer")}</option>
                    <option value="seller">{t("pages.admin_users__id_.txt_seller")}</option>
                    <option value="agent">{t("pages.admin_users__id_.txt_agent")}</option>
                    <option value="developer">{t("pages.admin_users__id_.txt_developer")}</option>
                    <option value="admin">{t("pages.admin_users__id_.txt_admin")}</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface">{t("pages.admin_users__id_.txt_company_name")}</label>
                  <input
                    name="company_name"
                    defaultValue={developerProfile?.company_name || agentProfile?.company_name || ""}
                    placeholder={t("pages.admin_users.placeholder_16")}
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-semibold text-on-surface">{t("pages.admin_users__id_.txt_32")}</label>
                  <select
                    name="company_code"
                    defaultValue={agentProfile?.company_name?.toLowerCase() || "other"}
                    className="h-10 px-3 rounded-lg bg-surface-container-low text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
                  >
                    <option value="epic">EPIC Properties</option>
                    <option value="bti">BTI</option>
                    <option value="cpdl">CPDL</option>
                    <option value="other">Other / Independent</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-bold text-sm shadow transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[16px]">save</span>
                  <span>{t("pages.admin_users__id_.txt_33")}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

