import { getLang, getT } from "@/lib/i18n/server";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { requireRole } from "@/lib/auth";
import { getAllSettings } from "@/lib/settings";
import { adminUpdateSmsSettingsAction } from "@/lib/actions/sms";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  await requireRole("admin");
  const settings = await getAllSettings();

  const senderName = settings.sms_sender_name || "PropertyDesk";
  const adminAlertMobile = settings.admin_alert_mobile || "+8801712345678";

  const isEvtEnabled = (evt: string) => {
    return settings[`sms_evt_${evt}`] !== "false";
  };

  return (
    <DashboardShell role="admin" title="SMS Event Settings">
      <div className="w-full bg-surface min-h-screen px-space-lg py-space-md">
        <form action={adminUpdateSmsSettingsAction} className="flex flex-col w-full">
          {/* Primary Page Control Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md mb-space-lg">
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider mb-1">
                <span>Administration &amp; Control</span>
                <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                <span className="text-primary font-bold">SMS Notifications Engine</span>
                <span className="bg-secondary-container/20 text-on-secondary-container px-2 py-0.5 rounded-full font-numerical-data text-[10px] font-bold">
                  HIGH-PRIORITY
                </span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight font-bold">
                {t("pages.admin_sms_settings.txt_1")}{" "}
                <span className="font-label-lg text-label-lg font-normal text-on-surface-variant">
                  (SMS Event Configuration &amp; Dispatch Triggers)
                </span>
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                {t("pages.admin_sms_settings.txt_2")}</p>
            </div>
            {/* Global CTA Button */}
            <div className="flex items-center gap-space-sm shrink-0">
              <button
                type="submit"
                className="h-10 px-space-lg bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-bold rounded-xl shadow-sm transition-all flex items-center gap-space-xs"
              >
                <span className="material-symbols-outlined text-secondary-container text-[18px]">cloud_done</span>
                <span>{t("pages.admin_sms_settings.txt_save_settings")}</span>
              </button>
            </div>
          </div>

          {/* SECTION 1: Top KPI / Gateway Status Bar */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-space-md mb-space-lg">
            {/* Gateway Provider Live Status Card */}
            <div className="xl:col-span-5 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between pb-space-sm">
                  <div className="flex items-center gap-space-xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
                    <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant font-bold">
                      SMS Sender Masking
                    </span>
                  </div>
                  <span className="bg-emerald-50 text-emerald-700 text-label-sm font-label-sm px-2 py-0.5 rounded-full font-bold">
                    {t("status.active")}</span>
                </div>
                <div className="font-headline-sm text-headline-sm text-primary font-bold mt-1">
                  {t("pages.admin_sms_settings.txt_sender_id_mask")}</div>
                <div className="mt-2">
                  <input
                    name="sender_name"
                    defaultValue={senderName}
                    className="w-full h-9 px-3 bg-surface-container-low rounded-lg text-sm font-bold text-primary focus:outline-none"
                    required
                  />
                </div>
              </div>
              <div className="mt-space-md pt-space-sm bg-surface-container-low rounded-lg p-space-sm flex items-center justify-between text-xs text-on-surface-variant">
                <span>{t("pages.admin_sms_settings.txt_5")}</span>
                <span className="font-bold text-primary">CTG-NIX</span>
              </div>
            </div>

            {/* Security HSM Tile */}
            <div className="xl:col-span-4 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm uppercase font-bold mb-2">
                  <span className="material-symbols-outlined text-secondary text-[18px]">verified_user</span>
                  <span>PIN Masking &amp; Isolation</span>
                </div>
                <div className="font-label-lg text-label-lg text-primary font-bold leading-snug">
                  {t("pages.admin_sms_settings.txt_6")}</div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">
                  {t("pages.admin_sms_settings.txt_7")}</p>
              </div>
              <div className="mt-space-sm bg-surface-container-low px-space-sm py-2 rounded-lg flex items-center justify-between">
                <span className="text-xs text-on-surface-variant font-mono">Zero-Knowledge Enforced</span>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 px-2 py-0.5 rounded-full">
                  LOCKED
                </span>
              </div>
            </div>

            {/* Alert Recipient Numbers Tile */}
            <div className="xl:col-span-3 bg-surface-container-lowest rounded-xl p-space-md shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm uppercase font-bold">
                    <span className="material-symbols-outlined text-[18px] text-primary">cell_tower</span>
                    <span>{t("pages.admin_sms_settings.txt_8")}</span>
                  </div>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-sm">
                  {t("pages.admin_sms_settings.txt_9")}</p>
                <div>
                  <input
                    name="admin_alert_mobile"
                    defaultValue={adminAlertMobile}
                    className="w-full h-9 px-3 bg-surface-container-low rounded-lg text-sm font-bold text-primary font-numerical-data focus:outline-none"
                    required
                  />
                </div>
              </div>
              <div className="pt-space-sm text-xs text-on-surface-variant">
                {t("pages.admin_sms_settings.txt_10")}</div>
            </div>
          </div>

          {/* SECTION 2: Event Registry & Toggles Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden mb-space-lg">
            <div className="px-space-lg py-space-md bg-surface-container-low flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
              <div className="flex items-center gap-space-sm">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="font-label-lg text-label-lg text-primary font-bold">
                  {t("pages.admin_sms_settings.txt_11")}</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-wider">
                    <th className="py-3 px-space-md w-28">{t("pages.admin_sms_settings.txt_12")}</th>
                    <th className="py-3 px-space-md w-60">{t("pages.admin_sms_settings.txt_13")}</th>
                    <th className="py-3 px-space-md w-40">{t("pages.admin_sms_settings.txt_14")}</th>
                    <th className="py-3 px-space-md w-28 text-center">{t("pages.admin_sms_settings.txt_15")}</th>
                    <th className="py-3 px-space-md">{t("pages.admin_sms_settings.txt_masked")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low font-body-md text-body-md text-on-surface">
                  {/* EV-01: Registration Approved */}
                  <tr className="hover:bg-surface transition-colors">
                    <td className="py-3.5 px-space-md font-numerical-data text-primary font-bold">EV-01</td>
                    <td className="py-3.5 px-space-md">
                      <div className="font-label-md font-bold text-primary">{t("pages.admin_sms_settings.txt_17")}</div>
                      <div className="text-xs text-on-surface-variant">Registration Approved</div>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="bg-blue-100 text-blue-900 text-xs px-2 py-0.5 rounded-full font-bold">
                        {t("pages.admin_sms_settings.txt_18")}</span>
                    </td>
                    <td className="py-3.5 px-space-md text-center">
                      <input
                        type="checkbox"
                        name="evt_account_approved"
                        defaultChecked={isEvtEnabled("account_approved")}
                        className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-space-md text-xs text-on-surface-variant">
                      {t("dashboard_extra.extra_234")}</td>
                  </tr>

                  {/* EV-02: Login PIN Generated */}
                  <tr className="hover:bg-surface transition-colors bg-amber-50/20">
                    <td className="py-3.5 px-space-md font-numerical-data text-primary font-bold">EV-02</td>
                    <td className="py-3.5 px-space-md">
                      <div className="font-label-md font-bold text-primary">{t("pages.admin_sms_settings.txt_20")}</div>
                      <div className="text-xs text-on-surface-variant">Login PIN OTP</div>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="bg-purple-100 text-purple-900 text-xs px-2 py-0.5 rounded-full font-bold">
                        {t("pages.admin_sms_settings.txt_21")}</span>
                    </td>
                    <td className="py-3.5 px-space-md text-center">
                      <input
                        type="checkbox"
                        name="evt_login_pin"
                        defaultChecked={true}
                        disabled
                        className="w-5 h-5 accent-emerald-600 rounded opacity-60"
                      />
                      <input type="hidden" name="evt_login_pin" value="on" />
                      <div className="text-[10px] text-on-surface-variant font-bold">{t("pages.admin_sms_settings.txt_22")}</div>
                    </td>
                    <td className="py-3.5 px-space-md text-xs text-on-surface-variant">
                      {t("pages.admin_sms_settings.txt_propertydesk")}</td>
                  </tr>

                  {/* EV-03: Property Submitted */}
                  <tr className="hover:bg-surface transition-colors">
                    <td className="py-3.5 px-space-md font-numerical-data text-primary font-bold">EV-03</td>
                    <td className="py-3.5 px-space-md">
                      <div className="font-label-md font-bold text-primary">{t("pages.admin_sms_settings.txt_23")}</div>
                      <div className="text-xs text-on-surface-variant">New Property Submitted</div>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="bg-amber-100 text-amber-900 text-xs px-2 py-0.5 rounded-full font-bold">
                        {t("pages.admin_roles.txt_22")}</span>
                    </td>
                    <td className="py-3.5 px-space-md text-center">
                      <input
                        type="checkbox"
                        name="evt_property_submitted"
                        defaultChecked={isEvtEnabled("property_submitted")}
                        className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-space-md text-xs text-on-surface-variant">
                      {t("pages.admin_sms_settings.txt_24")}</td>
                  </tr>

                  {/* EV-04: Property Approved */}
                  <tr className="hover:bg-surface transition-colors">
                    <td className="py-3.5 px-space-md font-numerical-data text-primary font-bold">EV-04</td>
                    <td className="py-3.5 px-space-md">
                      <div className="font-label-md font-bold text-primary">{t("pages.admin_sms_settings.txt_25")}</div>
                      <div className="text-xs text-on-surface-variant">Property Approved</div>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="bg-blue-100 text-blue-900 text-xs px-2 py-0.5 rounded-full font-bold">
                        {t("pages.admin_sms_settings.txt_26")}</span>
                    </td>
                    <td className="py-3.5 px-space-md text-center">
                      <input
                        type="checkbox"
                        name="evt_property_approved"
                        defaultChecked={isEvtEnabled("property_approved")}
                        className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-space-md text-xs text-on-surface-variant">
                      {t("pages.admin_sms_settings.txt_27")}</td>
                  </tr>

                  {/* EV-05: Visit Requested */}
                  <tr className="hover:bg-surface transition-colors">
                    <td className="py-3.5 px-space-md font-numerical-data text-primary font-bold">EV-05</td>
                    <td className="py-3.5 px-space-md">
                      <div className="font-label-md font-bold text-primary">{t("pages.admin_sms_settings.txt_28")}</div>
                      <div className="text-xs text-on-surface-variant">Visit Requested</div>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="bg-amber-100 text-amber-900 text-xs px-2 py-0.5 rounded-full font-bold">
                        {t("pages.admin_sms_settings.txt_29")}</span>
                    </td>
                    <td className="py-3.5 px-space-md text-center">
                      <input
                        type="checkbox"
                        name="evt_visit_requested"
                        defaultChecked={isEvtEnabled("visit_requested")}
                        className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-space-md text-xs text-on-surface-variant">
                      {t("pages.admin_sms_settings.txt_30")}</td>
                  </tr>

                  {/* EV-06: Visit Confirmed */}
                  <tr className="hover:bg-surface transition-colors">
                    <td className="py-3.5 px-space-md font-numerical-data text-primary font-bold">EV-06</td>
                    <td className="py-3.5 px-space-md">
                      <div className="font-label-md font-bold text-primary">{t("pages.admin_sms_settings.txt_31")}</div>
                      <div className="text-xs text-on-surface-variant">Visit Scheduled / Confirmed</div>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="bg-emerald-100 text-emerald-900 text-xs px-2 py-0.5 rounded-full font-bold">
                        {t("pages.admin_sms_settings.txt_32")}</span>
                    </td>
                    <td className="py-3.5 px-space-md text-center">
                      <input
                        type="checkbox"
                        name="evt_visit_confirmed"
                        defaultChecked={isEvtEnabled("visit_confirmed")}
                        className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-space-md text-xs text-on-surface-variant">
                      {t("pages.admin_sms_settings.txt_33")}</td>
                  </tr>

                  {/* EV-07: Deal Status Updated */}
                  <tr className="hover:bg-surface transition-colors">
                    <td className="py-3.5 px-space-md font-numerical-data text-primary font-bold">EV-07</td>
                    <td className="py-3.5 px-space-md">
                      <div className="font-label-md font-bold text-primary">{t("pages.admin_sms_settings.txt_34")}</div>
                      <div className="text-xs text-on-surface-variant">Deal Status Updated</div>
                    </td>
                    <td className="py-3.5 px-space-md">
                      <span className="bg-purple-100 text-purple-900 text-xs px-2 py-0.5 rounded-full font-bold">
                        {t("pages.admin_sms_settings.txt_35")}</span>
                    </td>
                    <td className="py-3.5 px-space-md text-center">
                      <input
                        type="checkbox"
                        name="evt_deal_status_updated"
                        defaultChecked={isEvtEnabled("deal_status_updated")}
                        className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-space-md text-xs text-on-surface-variant">
                      {t("pages.admin_sms_settings.txt_36")}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </form>
      </div>
    </DashboardShell>
  );
}
