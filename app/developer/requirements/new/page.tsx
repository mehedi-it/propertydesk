import { getLang, getT } from "@/lib/i18n/server";
import Link from "next/link";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { createDeveloperRequirementAction } from "@/lib/actions/requirement";

export default async function Page() {
  const t = await getT();
  const lang = await getLang();
  return (
    <DashboardShell role="developer" title="Create / Edit Land Requirement">
      <div className="w-full  bg-surface-bright min-h-screen">
        <div className="w-full px-space-lg py-space-md"><div className="flex flex-col w-full space-y-space-lg">
          {/* Breadcrumbs & Institutional Identification Pill */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm">
            <nav className="flex items-center gap-space-xs text-on-surface-variant font-label-md text-label-md">
              <a className="hover:text-primary transition-colors" href="#">{t("pages.admin_agents.txt_1")}</a><span className="text-outline-variant">/</span>
              <a className="hover:text-primary transition-colors" href="#">{t("pages.developer_requirements_new.txt_1")}</a><span className="text-outline-variant">/</span>
              <span className="text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_2")}</span>
            </nav>
            <div className="flex items-center gap-space-xs self-start md:self-auto">
              <span className="px-space-sm py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm uppercase font-bold flex items-center gap-1 shadow-sm">
                <span className="material-symbols-outlined text-[14px]">edit_note</span>
                {t("pages.developer_requirements_new.txt_edit_mode_dreq-31")}</span>
              <span className="px-space-sm py-1 rounded-full bg-primary-container text-surface-bright font-label-sm text-label-sm font-semibold">
                REHAB #CTG-782
              </span>
            </div>
          </div>
          {/* Form Hero / Metadata Context Header */}
          <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg">
            <div className="space-y-space-xs max-w-3xl">
              <div className="flex items-center gap-space-xs">
                <span className="px-2 py-0.5 rounded bg-surface-container text-secondary font-label-sm text-label-sm font-bold">REHAB APPROVED DEVELOPER</span>
                <span className="text-outline-variant text-label-sm font-label-sm">•</span>
                <span className="font-numerical-data text-numerical-data text-on-surface-variant">REQ ID: #DREQ-31</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-primary font-bold tracking-tight">
                {t("pages.developer_requirements_new.txt_post_edit_land_requirement_dre")}</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {t("pages.developer_requirements_new.txt_5")}</p>
            </div>
            {/* Quick Status Spark Widget */}
            <div className="bg-surface-container-low p-space-md rounded-lg flex items-center gap-space-md shrink-0">
              <div className="w-12 h-12 rounded-lg bg-surface-container-highest flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[28px]">apartment</span>
              </div>
              <div>
                <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">{t("pages.developer_requirements_new.txt_6")}</div>
                <div className="font-label-lg text-label-lg text-primary font-bold">{t("pages.developer_requirements_new.txt_active")}</div>
                <div className="font-body-sm text-body-sm text-secondary flex items-center gap-1 mt-0.5">
                  <span className="material-symbols-outlined text-[14px]">bolt</span>
                  <span>{t("pages.developer_requirements_new.txt_8")}</span>
                </div>
              </div>
            </div>
          </div>
          {/* Main Multi-Section Form */}
          <form action={createDeveloperRequirementAction} className="space-y-space-lg pb-24" id="land-requirement-form">
            <input type="hidden" name="company_name" value={t("pages.admin.txt_73")} />
            <input type="hidden" name="areas" value={t("pages.developer_requirements_new.value_9")} />
            {/* Section 1: Developer Info (Read-Only Certified Lock) */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
              <div className="flex items-center justify-between pb-space-xs">
                <div className="flex items-center gap-space-xs">
                  <div className="w-7 h-7 rounded-lg bg-primary-container text-surface-bright flex items-center justify-center font-bold text-label-sm font-label-sm">{t("pages.about.txt_20")}</div>
                  <h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developer_requirements_new.txt_developer_info")}</h2>
                </div>
                <span className="flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low px-space-sm py-1 rounded">
                  <span className="material-symbols-outlined text-[16px] text-secondary">lock</span>
                  <span>{t("pages.developer_requirements_new.txt_11")}</span>
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md pt-space-xs">
                <div className="bg-surface-container-low p-space-md rounded-lg space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.admin_settings_settings_client_tsx.txt_company_name")}</span>
                  <div className="font-label-lg text-label-lg text-primary font-bold flex items-center gap-1">
                    <span>{t("pages.admin.txt_73")}</span>
                    <span className="material-symbols-outlined text-[18px] text-secondary-container" style={{ "fontVariationSettings": "'FILL' 1" }}>verified</span>
                  </div>
                  <div className="font-body-sm text-body-sm text-outline">Karnaphuli Developers Ltd.</div>
                </div>
                <div className="bg-surface-container-low p-space-md rounded-lg space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developer_requirements_new.txt_authorized_signatory")}</span>
                  <div className="font-label-lg text-label-lg text-primary font-bold">{t("pages.developer_requirements_new.txt_13")}</div>
                  <div className="font-body-sm text-body-sm text-outline">{t("pages.developer_profile.txt_managing_director")}</div>
                </div>
                <div className="bg-surface-container-low p-space-md rounded-lg space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">{t("pages.developer_requirements_new.txt_direct_contact")}</span>
                  <div className="font-numerical-data text-numerical-data text-primary font-bold flex items-center gap-2">
                    <span>+880 1819-550123</span>
                    <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant text-[10px] font-label-sm">{t("pages.admin_deals__id_.txt_11")}</span>
                  </div>
                  <div className="font-body-sm text-body-sm text-outline">{t("pages.developer_requirements_new.txt_arifkarnaphuligroupcom")}</div>
                </div>
              </div>
            </div>
            {/* Section 2: Category & Preferred Locations */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-lg">
              <div className="flex items-center gap-space-xs">
                <div className="w-7 h-7 rounded-lg bg-primary-container text-surface-bright flex items-center justify-center font-bold text-label-sm font-label-sm">{t("pages.about.txt_23")}</div>
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developer_requirements_new.txt_category_amp_preferred_locatio")}</h2>
              </div>
              {/* Project Category Radio Cards */}
              <div className="space-y-space-xs">
                <label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_select_project_type")}</label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md" id="category-selector">
                  {/* Option 1: Selected */}
                  <div className="cursor-pointer category-card bg-surface-container-high rounded-xl p-space-md shadow-sm transition-all flex flex-col justify-between relative">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-lg bg-primary text-surface-bright flex items-center justify-center mb-space-sm">
                        <span className="material-symbols-outlined text-[24px]">domain</span>
                      </div>
                      <span className="radio-indicator w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <span className="w-2 h-2 rounded-full bg-surface-bright"></span>
                      </span>
                    </div>
                    <div>
                      <div className="font-label-lg text-label-lg font-bold text-primary">{t("pages.developer_requirements_new.txt_18")}</div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.developer_requirements_new.txt_residential_jv_condominium")}</div>
                    </div>
                  </div>
                  {/* Option 2 */}
                  <div className="cursor-pointer category-card bg-surface-container-low rounded-xl p-space-md hover:bg-surface-container transition-all flex flex-col justify-between relative">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-lg bg-surface-container text-primary flex items-center justify-center mb-space-sm">
                        <span className="material-symbols-outlined text-[24px]">corporate_fare</span>
                      </div>
                      <span className="radio-indicator w-5 h-5 rounded-full bg-surface-variant flex items-center justify-center"></span>
                    </div>
                    <div>
                      <div className="font-label-lg text-label-lg font-bold text-primary">{t("pages.developer_requirements_new.txt_20")}</div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.developer_requirements_new.txt_commercial_jv_tower")}</div>
                    </div>
                  </div>
                  {/* Option 3 */}
                  <div className="cursor-pointer category-card bg-surface-container-low rounded-xl p-space-md hover:bg-surface-container transition-all flex flex-col justify-between relative">
                    <div className="flex items-start justify-between">
                      <div className="w-10 h-10 rounded-lg bg-surface-container text-primary flex items-center justify-center mb-space-sm">
                        <span className="material-symbols-outlined text-[24px]">storefront</span>
                      </div>
                      <span className="radio-indicator w-5 h-5 rounded-full bg-surface-variant flex items-center justify-center"></span>
                    </div>
                    <div>
                      <div className="font-label-lg text-label-lg font-bold text-primary">{t("pages.developer_requirements_new.txt_22")}</div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant mt-1">{t("pages.developer_requirements_new.txt_mixed-use_commercial_amp_resid")}</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Preferred Locations Multi-Select Chips */}
              <div className="space-y-space-sm pt-space-xs">
                <div className="flex items-center justify-between">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_preferred_chattogram_locations")}</label>
                  <span className="font-label-sm text-label-sm text-outline">{t("pages.developer_requirements_new.txt_25")}</span>
                </div>
                <div className="flex flex-wrap gap-space-xs items-center" id="location-chips">
                  <span className="inline-flex items-center gap-1.5 px-space-md py-1.5 rounded-full bg-primary text-surface-bright font-label-md text-label-md">
                    <span>{t("pages.admin.txt_nasirabad_hs")}</span>
                    <button className="hover:text-secondary-fixed transition-colors" type="button">
                      <span className="material-symbols-outlined text-[16px]">close</span>
                    </button>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-space-md py-1.5 rounded-full bg-primary text-surface-bright font-label-md text-label-md">
                    <span>{t("pages.admin.txt_panchlaish_ra")}</span>
                    <button className="hover:text-secondary-fixed transition-colors" type="button">
                      <span className="material-symbols-outlined text-[16px]">close</span>
                    </button>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-space-md py-1.5 rounded-full bg-primary text-surface-bright font-label-md text-label-md">
                    <span>{t("pages.developer_requirements_new.txt_khulshi_ra")}</span>
                    <button className="hover:text-secondary-fixed transition-colors" type="button">
                      <span className="material-symbols-outlined text-[16px]">close</span>
                    </button>
                  </span>
                  {/* Add More Quick Tag Suggestions */}
                  <div className="flex flex-wrap gap-1.5 ml-2 items-center">
                    <button className="px-3 py-1 rounded-full bg-surface-container-high hover:bg-secondary-container hover:text-on-secondary-fixed text-on-surface-variant font-label-sm text-label-sm transition-colors flex items-center gap-1" type="button">
                      <span className="material-symbols-outlined text-[14px]">add</span>
                      {t("pages.developer_requirements_new.txt_agrabad")}</button>
                    <button className="px-3 py-1 rounded-full bg-surface-container-high hover:bg-secondary-container hover:text-on-secondary-fixed text-on-surface-variant font-label-sm text-label-sm transition-colors flex items-center gap-1" type="button">
                      <span className="material-symbols-outlined text-[14px]">add</span>
                      {t("pages.developer_requirements_new.txt_gec")}</button>
                    <button className="px-3 py-1 rounded-full bg-surface-container-high hover:bg-secondary-container hover:text-on-secondary-fixed text-on-surface-variant font-label-sm text-label-sm transition-colors flex items-center gap-1" type="button">
                      <span className="material-symbols-outlined text-[14px]">add</span>
                      {t("pages.developer_requirements_new.txt_halishahar")}</button>
                    <button className="px-3 py-1 rounded-full bg-surface-container-high hover:bg-secondary-container hover:text-on-secondary-fixed text-on-surface-variant font-label-sm text-label-sm transition-colors flex items-center gap-1" type="button">
                      <span className="material-symbols-outlined text-[14px]">add</span>
                      {t("pages.developer_requirements_new.txt_chandgaon")}</button>
                  </div>
                </div>
              </div>
            </div>
            {/* Section 3: Land Size & Mode Selector */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-xs">
                <div className="flex items-center gap-space-xs">
                  <div className="w-7 h-7 rounded-lg bg-primary-container text-surface-bright flex items-center justify-center font-bold text-label-sm font-label-sm">{t("pages.agent_submit.txt_10")}</div>
                  <h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developer_requirements_new.txt_land_size_amp_mode_selector")}</h2>
                </div>
                {/* Mode Segmented Control */}
                <div className="flex items-center rounded-lg bg-surface-container-low p-1 self-start sm:self-auto">
                  <button className="px-3 py-1.5 rounded font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" type="button">{t("pages.buyer_requirements_new.txt_exact")}</button>
                  <button className="px-3 py-1.5 rounded font-label-sm text-label-sm text-on-surface-variant hover:text-primary transition-colors" type="button">{t("pages.developer_requirements_new.txt_32")}</button>
                  <button className="px-3 py-1.5 rounded font-label-sm text-label-sm bg-primary-container text-surface-bright font-bold shadow-sm" type="button">{t("pages.developer_requirements_new.txt_range")}</button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md items-end">
                {/* Min Size */}
                <div className="space-y-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between">
                    <span>{t("pages.buyer_requirements_new.txt_min_size")}</span>
                    <span className="text-secondary font-label-sm text-label-sm">{t("pages.developer_requirements_new.txt_34")}</span>
                  </label>
                  <div className="flex rounded-lg overflow-hidden bg-surface-container-low shadow-sm">
                    <input name="size_min" className="w-full h-11 px-space-md bg-surface-container-low text-on-surface font-numerical-data text-numerical-data focus:outline-none focus:bg-surface-container-lowest" id="min-size-input" min="1" step="0.5" type="number" defaultValue="12" />
                    <span className="px-space-md h-11 flex items-center bg-surface-container-high text-on-surface-variant font-label-md text-label-md shrink-0">{t("units.katha")}</span>
                  </div>
                </div>
                {/* Max Size */}
                <div className="space-y-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold flex items-center justify-between">
                    <span>{t("pages.developer_requirements_new.txt_max_size")}</span>
                    <span className="text-secondary font-label-sm text-label-sm">{t("pages.developer_requirements_new.txt_34")}</span>
                  </label>
                  <div className="flex rounded-lg overflow-hidden bg-surface-container-low shadow-sm">
                    <input name="size_max" className="w-full h-11 px-space-md bg-surface-container-low text-on-surface font-numerical-data text-numerical-data focus:outline-none focus:bg-surface-container-lowest" id="max-size-input" min="1" step="0.5" type="number" defaultValue="20" required />
                    <span className="px-space-md h-11 flex items-center bg-surface-container-high text-on-surface-variant font-label-md text-label-md shrink-0">{t("units.katha")}</span>
                  </div>
                </div>
                {/* Land Unit Dropdown */}
                <div className="space-y-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_preferred_unit")}</label>
                  <div className="relative">
                    <select name="size_unit" defaultValue="katha" className="w-full h-11 px-space-md pr-10 rounded-lg bg-surface-container-low text-on-surface font-label-lg text-label-lg appearance-none focus:outline-none focus:bg-surface-container-lowest cursor-pointer shadow-sm">
                      <option value="katha">{t("pages.developer_requirements_new.txt_katha")}</option>
                      <option value="shatak">{t("pages.developer_requirements_new.txt_decimal")}</option>
                      <option value="bigha">{t("pages.developer_requirements_new.txt_bigha")}</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                  </div>
                </div>
              </div>
              {/* Live Conversion Preview Strip */}
              <div className="p-space-md rounded-lg bg-surface-container-high flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm">
                <div className="flex items-center gap-space-sm text-primary">
                  <span className="material-symbols-outlined text-[20px] text-secondary">calculate</span>
                  <div className="font-label-md text-label-md font-semibold">{t("pages.developer_requirements_new.txt_live_conversion_preview")}</div>
                </div>
                <div className="font-numerical-data text-numerical-data text-primary font-bold">
                  {t("pages.developer_requirements_new.txt_41")}<span className="text-secondary font-bold">{t("pages.developer_requirements_new.txt_42")}</span> {t("pages.developer_requirements_new.txt_43")}<span className="text-secondary font-bold">{t("pages.developer_requirements_new.txt_44")}</span> {t("pages.developer_requirements_new.txt_45")}</div>
              </div>
            </div>
            {/* Section 4: Road Width & Frontage */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
              <div className="flex items-center gap-space-xs">
                <div className="w-7 h-7 rounded-lg bg-primary-container text-surface-bright flex items-center justify-center font-bold text-label-sm font-label-sm">{t("pages.agent_submit.txt_12")}</div>
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developer_requirements_new.txt_road_width_amp_frontage")}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                {/* Min Road Width Dropdown */}
                <div className="space-y-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_minimum_road_width")}</label>
                  <div className="relative">
                    <select className="w-full h-11 px-space-md pr-10 rounded-lg bg-surface-container-low text-on-surface font-label-lg text-label-lg appearance-none focus:outline-none focus:bg-surface-container-lowest cursor-pointer shadow-sm">
                      <option value="20">{t("pages.developer_requirements_new.txt_connecting_road")}</option>
                      <option value="30">{t("pages.developer_requirements_new.txt_30_ft_road")}</option>
                      <option value="40">{t("pages.developer_requirements_new.txt_minimum_40_ft_road_high_far")}</option>
                      <option value="60">{t("pages.developer_requirements_new.txt_avenue_access")}</option>
                      <option value="80">{t("pages.developer_requirements_new.txt_-")}</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_requirements_new.txt_far")}</p>
                </div>
                {/* Min Frontage Input */}
                <div className="space-y-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_minimum_frontage_along_road")}</label>
                  <div className="flex rounded-lg overflow-hidden bg-surface-container-low shadow-sm">
                    <input className="w-full h-11 px-space-md bg-surface-container-low text-on-surface font-numerical-data text-numerical-data focus:outline-none focus:bg-surface-container-lowest" min="20" step="5" type="number" defaultValue="60" />
                    <span className="px-space-md h-11 flex items-center bg-surface-container-high text-on-surface-variant font-label-md text-label-md shrink-0">{t("pages.developer_requirements_new.txt_feet")}</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_requirements_new.txt_wide_frontage_priority")}</p>
                </div>
              </div>
              {/* Preferred Facing Checkboxes */}
              <div className="space-y-space-xs pt-space-xs">
                <label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_preferred_facing_amp_layout")}</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
                  <label className="flex items-center gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                    <input defaultChecked={true} className="w-4 h-4 accent-primary rounded" type="checkbox" />
                    <span className="font-label-md text-label-md text-primary font-semibold">{t("pages.developer_requirements_new.txt_-_north-east_facing")}</span>
                  </label>
                  <label className="flex items-center gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                    <input defaultChecked={true} className="w-4 h-4 accent-primary rounded" type="checkbox" />
                    <span className="font-label-md text-label-md text-primary font-semibold">{t("pages.developer_requirements_new.txt_south_facing")}</span>
                  </label>
                  <label className="flex items-center gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                    <input defaultChecked={true} className="w-4 h-4 accent-primary rounded" type="checkbox" />
                    <span className="font-label-md text-label-md text-primary font-semibold">{t("pages.developer_requirements_new.txt_corner_plot")}</span>
                  </label>
                </div>
              </div>
            </div>
            {/* Section 5: Proposed Ratio & Financial Terms */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
              <div className="flex items-center gap-space-xs">
                <div className="w-7 h-7 rounded-lg bg-primary-container text-surface-bright flex items-center justify-center font-bold text-label-sm font-label-sm">{t("pages.agent_submit.txt_14")}</div>
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developer_requirements_new.txt_proposed_ratio_amp_financial_t")}</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                {/* Proposed Ratio Dropdown */}
                <div className="space-y-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_landowner_developer")}</label>
                  <div className="relative">
                    <select className="w-full h-11 px-space-md pr-10 rounded-lg bg-surface-container-low text-on-surface font-label-lg text-label-lg appearance-none focus:outline-none focus:bg-surface-container-lowest cursor-pointer shadow-sm">
                      <option value="50-50">{t("pages.developer_requirements_new.txt_50_landowner_50_developer")}</option>
                      <option value="45-55">{t("pages.developer_requirements_new.txt_45_landowner_55_developer")}</option>
                      <option value="55-45">{t("pages.developer_requirements_new.txt_55_landowner_45_developer")}</option>
                      <option value="60-40">{t("pages.developer_requirements_new.txt_60_landowner_40_developer")}</option>
                      <option value="negotiable">{t("pages.developer_requirements_new.txt_open_to_negotiation")}</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_requirements_new.txt_68")}</p>
                </div>
                {/* Signing Money Advance Input */}
                <div className="space-y-space-xs">
                  <label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_signing_money_advance_per_kath")}</label>
                  <div className="flex rounded-lg overflow-hidden bg-surface-container-low shadow-sm">
                    <span className="px-space-md h-11 flex items-center bg-surface-container-high text-on-surface-variant font-label-lg text-label-lg shrink-0">{t("pages.admin_deals.txt_6")}</span>
                    <input className="w-full h-11 px-space-md bg-surface-container-low text-on-surface font-numerical-data text-numerical-data focus:outline-none focus:bg-surface-container-lowest" id="signing-rate" type="text" defaultValue={t("dashboard_extra.extra_181")} />
                    <span className="px-space-md h-11 flex items-center bg-surface-container-high text-on-surface-variant font-label-md text-label-md shrink-0">{t("pages.developer_requirements_new.txt_70")}</span>
                  </div>
                  <div className="font-body-sm text-body-sm text-secondary font-semibold" id="advance-calc-preview">
                    {t("pages.developer_requirements_new.txt_71")}</div>
                </div>
              </div>
              {/* Ground Floor Space Allocation Preference */}
              <div className="space-y-space-xs pt-space-xs">
                <label className="font-label-md text-label-md text-on-surface font-semibold">{t("pages.developer_requirements_new.txt_ground_floor_allocation_prefer")}</label>
                <div className="flex flex-wrap gap-space-xs mb-space-xs">
                  <button className="px-space-sm py-1 rounded bg-surface-container-high hover:bg-surface-container text-on-surface-variant font-label-sm text-label-sm transition-colors" type="button">
                    {t("pages.developer_requirements_new.txt_73")}</button>
                  <button className="px-space-sm py-1 rounded bg-surface-container-high hover:bg-surface-container text-on-surface-variant font-label-sm text-label-sm transition-colors" type="button">
                    {t("pages.developer_requirements_new.txt_74")}</button>
                  <button className="px-space-sm py-1 rounded bg-surface-container-high hover:bg-surface-container text-on-surface-variant font-label-sm text-label-sm transition-colors" type="button">
                    {t("pages.developer_requirements_new.txt_75")}</button>
                </div>
                <input className="w-full h-11 px-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest shadow-sm" id="ground-floor-input" type="text" defaultValue={t("dashboard_extra.extra_182")} />
              </div>
            </div>
            {/* Section 6: Legal & Approval Requirements */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
              <div className="flex items-center gap-space-xs">
                <div className="w-7 h-7 rounded-lg bg-primary-container text-surface-bright flex items-center justify-center font-bold text-label-sm font-label-sm">{t("pages.agent_submit.txt_16")}</div>
                <h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developer_requirements_new.txt_legal_amp_approval_requirement")}</h2>
              </div>
              <div className="space-y-space-sm">
                <label className="flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                  <input defaultChecked={true} className="mt-1 w-4 h-4 accent-primary rounded" type="checkbox" />
                  <div className="space-y-0.5">
                    <span className="font-label-lg text-label-lg text-primary font-bold">{t("pages.developer_requirements_new.txt_cda")}</span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_requirements_new.txt_78")}</p>
                  </div>
                </label>
                <label className="flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                  <input defaultChecked={true} className="mt-1 w-4 h-4 accent-primary rounded" type="checkbox" />
                  <div className="space-y-0.5">
                    <span className="font-label-lg text-label-lg text-primary font-bold">{t("pages.developer_requirements_new.txt_79")}</span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_requirements_new.txt_80")}</p>
                  </div>
                </label>
                <label className="flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                  <input defaultChecked={true} className="mt-1 w-4 h-4 accent-primary rounded" type="checkbox" />
                  <div className="space-y-0.5">
                    <span className="font-label-lg text-label-lg text-primary font-bold">{t("pages.developer_requirements_new.txt_81")}</span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_requirements_new.txt_non-encumbrance_certificate_-_")}</p>
                  </div>
                </label>
                <label className="flex items-start gap-space-sm p-space-md rounded-lg bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors">
                  <input className="mt-1 w-4 h-4 accent-primary rounded" type="checkbox" />
                  <div className="space-y-0.5">
                    <span className="font-label-lg text-label-lg text-primary font-bold">{t("pages.developer_requirements_new.txt_83")}</span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">{t("pages.developer_requirements_new.txt_84")}</p>
                  </div>
                </label>
              </div>
            </div>
            {/* Section 7: Private Notes (Admin Only Lock) */}
            <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm space-y-space-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <div className="w-7 h-7 rounded-lg bg-primary-container text-surface-bright flex items-center justify-center font-bold text-label-sm font-label-sm">{t("pages.buyer_requirements_new.txt_56")}</div>
                  <h2 className="font-headline-sm text-headline-sm text-primary font-bold">{t("pages.developer_requirements_new.txt_private_notes")}</h2>
                </div>
                <span className="px-space-sm py-1 rounded bg-error-container text-on-error-container font-label-sm text-label-sm font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">shield_lock</span>
                  <span>{t("pages.developer_requirements_new.txt_restricted")}</span>
                </span>
              </div>
              <div className="space-y-space-xs">
                <textarea defaultValue={t("dashboard_extra.extra_183")} className="w-full p-space-md rounded-lg bg-surface-container-low text-on-surface font-body-md text-body-md focus:outline-none focus:bg-surface-container-lowest shadow-sm leading-relaxed" placeholder={t("pages.developer_requirements_new.placeholder_87")} rows={3} />
                <p className="font-body-sm text-body-sm text-outline">{t("pages.developer_requirements_new.txt_88")}</p>
              </div>
            </div>
          </form>
          {/* Sticky Bottom Institutional Action Bar */}
          <div className="sticky bottom-0 left-0 right-0 z-30 -mx-space-lg px-space-lg py-space-md bg-surface-container-lowest/95 backdrop-blur-md shadow-lg flex flex-col sm:flex-row items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-sm text-on-surface-variant font-label-md text-label-md">
              <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
              <span>{t("pages.developer_requirements_new.txt_auto-saved_am")}</span>
            </div>
            <div className="flex items-center gap-space-sm w-full sm:w-auto justify-end">
              <Link href="/developer/requirements" className="h-11 px-space-lg rounded-lg bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors flex items-center justify-center">
                {t("pages.admin_matching_manual.txt_cancel")}</Link>
              <button type="submit" form="land-requirement-form" className="h-11 px-space-xl rounded-lg bg-secondary-container hover:bg-secondary-fixed text-on-secondary-fixed font-label-lg text-label-lg font-bold transition-all shadow-md flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]" style={{ "fontVariationSettings": "'FILL' 1" }}>send</span>
                <span>{t("pages.developer_requirements_new.txt_submit_update_requirement")}</span>
              </button>
            </div>
          </div>
          {/* Interactive Feedback Toast */}
          <div className="fixed top-20 right-6 z-50 transform translate-y-[-100px] opacity-0 transition-all duration-300 pointer-events-none" id="action-toast">
            <div className="bg-primary text-surface-bright px-space-lg py-space-md rounded-xl shadow-xl flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-secondary-container text-[24px]">task_alt</span>
              <div className="font-label-lg text-label-lg font-semibold" id="toast-message">{t("pages.developer_requirements_new.txt_91")}</div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </DashboardShell>
  );
}
