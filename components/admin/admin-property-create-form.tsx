"use client";

import { useActionState } from "react";
import Link from "next/link";
import { adminCreatePropertyAction, type PropertyActionState } from "@/lib/actions/property";
import { OwnerSelectorBlock, type SelectableUser } from "./owner-selector-block";
import { useLanguage } from "@/lib/i18n";

interface CategoryOption {
  id: string;
  name_bn: string;
  name_en: string;
}

interface AreaOption {
  id: string;
  name_bn: string | null;
  name_en: string;
}

interface AdminPropertyCreateFormProps {
  categories: CategoryOption[];
  areas: AreaOption[];
  usersList: SelectableUser[];
  adminId: string;
}

export function AdminPropertyCreateForm({
  categories,
  areas,
  usersList,
  adminId,
}: AdminPropertyCreateFormProps) {
  const { locale, t } = useLanguage();
  const isEn = locale === "en";

  const [state, formAction, isPending] = useActionState<PropertyActionState, FormData>(
    adminCreatePropertyAction,
    {}
  );

  return (
    <form action={formAction} className="flex flex-col gap-space-lg">
      {state?.error && (
        <div className="p-3 rounded-lg bg-error-container text-on-error-container text-sm font-semibold flex items-center gap-2">
          <span className="material-symbols-outlined text-[18px]">error</span>
          <span>{state.error}</span>
        </div>
      )}

      {/* Owner / Source Assignment (2-Mode: Existing OR Inline Create New) */}
      <OwnerSelectorBlock usersList={usersList} adminId={adminId} />

      {/* Category & Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="category">
            {isEn ? "Property Category" : t("pages.admin_properties_new.txt_6")}
            <span className="text-error"> *</span>
          </label>
          <select
            id="category"
            name="category"
            required
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm font-semibold border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {isEn ? `${c.name_en} (${c.name_bn})` : `${c.name_bn} (${c.name_en})`}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="status">
            {isEn ? "Listing Status" : "পাবলিশ স্ট্যাটাস"}
            <span className="text-error"> *</span>
          </label>
          <select
            id="status"
            name="status"
            defaultValue="active"
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm font-semibold border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          >
            <option value="active">{isEn ? "Active (Published Immediately)" : "সক্রিয় (তাৎক্ষণিক পাবলিশ)"}</option>
            <option value="pending_review">{isEn ? "Pending Review (Draft Queue)" : "রিভিউ বাকি (অপেক্ষমাণ)"}</option>
          </select>
        </div>
      </div>

      {/* Location */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="area">
            {isEn ? "Area / Location" : "এলাকা / অবস্থান"}
            <span className="text-error"> *</span>
          </label>
          <select
            id="area"
            name="area"
            required
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          >
            {areas.map((a) => (
              <option key={a.id} value={a.name_en}>
                {a.name_bn ? `${a.name_bn} (${a.name_en})` : a.name_en}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="upazila">
            {isEn ? "Thana / Upazila" : "থানা / উপজেলা"}
            <span className="text-error"> *</span>
          </label>
          <input
            id="upazila"
            name="upazila"
            defaultValue="Kotwali"
            required
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          />
        </div>
      </div>

      {/* Size and Pricing */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-space-md">
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="size_value">
            {isEn ? "Size Value" : "আয়তন"}
            <span className="text-error"> *</span>
          </label>
          <input
            id="size_value"
            name="size_value"
            type="number"
            step="any"
            required
            placeholder={isEn ? "e.g. 5" : "যেমন: ৫"}
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm font-numerical-data font-bold border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="size_unit">
            {isEn ? "Size Unit" : "একক"}
            <span className="text-error"> *</span>
          </label>
          <select
            id="size_unit"
            name="size_unit"
            defaultValue="katha"
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          >
            <option value="katha">{isEn ? "Katha" : "কাঠা"}</option>
            <option value="shatak">{isEn ? "Shatak / Decimal" : "শতাংশ / শতক"}</option>
            <option value="bigha">{isEn ? "Bigha" : "বিঘা"}</option>
            <option value="sqft">{isEn ? "Sq. Ft." : "বর্গফুট"}</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="asking_price">
            {isEn ? "Asking Price (BDT)" : "চাহিদা মূল্য (৳)"}
            <span className="text-error"> *</span>
          </label>
          <input
            id="asking_price"
            name="asking_price"
            type="number"
            required
            placeholder="e.g. 15000000"
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm font-numerical-data font-bold border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-error" htmlFor="bottom_price">
            {isEn ? "Bottom / Final Price (Admin Only)" : "বটম / সর্বনিম্ন মূল্য (গোপনীয়)"}
          </label>
          <input
            id="bottom_price"
            name="bottom_price"
            type="number"
            placeholder="e.g. 13500000"
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm font-numerical-data text-error font-bold border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          />
        </div>
      </div>

      {/* Private Fields (Strict Admin Only) */}
      <div className="p-space-md rounded-xl bg-surface-container-low border border-surface-container space-y-space-md">
        <div className="flex items-center gap-2 text-primary font-bold text-label-lg">
          <span className="material-symbols-outlined text-secondary text-[20px]">shield_person</span>
          <span>
            {isEn
              ? "Strictly Private Admin-Only Fields"
              : "সম্পূর্ণ গোপনীয় অ্যাডমিন তথ্য (Public-এ দেখা যাবে না)"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-label-md font-semibold text-on-surface" htmlFor="private_title">
              {isEn ? "Internal Reference Title" : "অ্যাডমিন অভ্যন্তরীণ শিরোনাম"}
            </label>
            <input
              id="private_title"
              name="private_title"
              placeholder={isEn ? "e.g. Haji Karim Plot - Block B" : "যেমন: হাজী করিম প্লট - ব্লক বি"}
              className="h-11 px-3 bg-surface-container-lowest rounded-lg text-sm border border-surface-container focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-label-md font-semibold text-on-surface" htmlFor="percentage_note">
              {isEn ? "Commission / Percentage Note (Admin Only)" : "কমিশন / শতাংশ নোট (Admin Only)"}
            </label>
            <input
              id="percentage_note"
              name="percentage_note"
              placeholder="e.g. 2% or 1.5% media share"
              className="h-11 px-3 bg-surface-container-lowest rounded-lg text-sm border border-surface-container focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="font-label-md text-label-md font-semibold text-on-surface" htmlFor="full_address">
              {isEn ? "Exact Full Address / Holding / Road / Plot No" : "সঠিক পূর্ণাঙ্গ ঠিকানা / হোল্ডিং / রোড / দাগ নং"}
            </label>
            <textarea
              id="full_address"
              name="full_address"
              rows={2}
              placeholder={isEn ? "House/Plot #, Road #, Block #, Sector #" : "বাড়ি/প্লট নং, রোড নং, ব্লক, সেক্টর..."}
              className="p-3 bg-surface-container-lowest rounded-lg text-sm border border-surface-container focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Follow-Up & Source Note (Admin CRM) */}
      <div className="p-space-md rounded-xl bg-primary/5 border border-primary/20 space-y-space-md">
        <div className="flex items-center gap-2 text-primary font-bold text-label-lg">
          <span className="material-symbols-outlined text-primary text-[20px]">calendar_month</span>
          <span>
            {isEn
              ? "Initial Follow-Up Reminder & Source Notes (Admin CRM)"
              : "প্রাথমিক ফলো-আপ রিমাইন্ডার ও সোর্স নোট (Admin CRM)"}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="next_followup_date">
              {isEn ? "Next Follow-Up Date (Optional)" : "পরবর্তী ফলো-আপ তারিখ (ঐচ্ছিক)"}
            </label>
            <input
              id="next_followup_date"
              name="next_followup_date"
              type="date"
              className="h-11 px-3 bg-surface-container-lowest rounded-lg text-sm font-numerical-data border border-surface-container focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="followup_status">
              {isEn ? "Follow-Up Status" : "ফলো-আপ স্ট্যাটাস"}
            </label>
            <select
              id="followup_status"
              name="followup_status"
              defaultValue="pending"
              className="h-11 px-3 bg-surface-container-lowest rounded-lg text-sm border border-surface-container focus:outline-none"
            >
              <option value="pending">{isEn ? "Pending Callback" : "ফলো-আপ বাকি (Pending)"}</option>
              <option value="contacted">{isEn ? "Contacted / In Discussion" : "যোগাযোগ হয়েছে (Contacted)"}</option>
              <option value="completed">{isEn ? "Completed / Verified" : "সম্পন্ন (Completed)"}</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5 md:col-span-2">
            <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="followup_note">
              {isEn ? "Source / Informant Discussion Note (Admin Only)" : "সোর্স / তথ্য প্রদানকারীর সাথে আলোচনার নোট (Admin Only)"}
            </label>
            <textarea
              id="followup_note"
              name="followup_note"
              rows={2}
              placeholder={
                isEn
                  ? "What the owner/source told Admin, flexibility on price, best callback time..."
                  : "মালিক বা মাধ্যম কী বলেছেন, দরদামের সুযোগ, কল করার উপযুক্ত সময় ইত্যাদি..."
              }
              className="p-3 bg-surface-container-lowest rounded-lg text-sm border border-surface-container focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Physical specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="road_width">
            {isEn ? "Front Road Width (ft)" : "সম্মুখ রাস্তার প্রশস্ততা (ফুট)"}
          </label>
          <input
            id="road_width"
            name="road_width"
            type="number"
            placeholder="e.g. 24"
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="facing">
            {isEn ? "Facing Direction" : "মুখ / দিক (Facing)"}
          </label>
          <select
            id="facing"
            name="facing"
            defaultValue="South"
            className="h-11 px-3 bg-surface-container-low rounded-lg text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          >
            <option value="South">{isEn ? "South" : "দক্ষিণ (South)"}</option>
            <option value="North">{isEn ? "North" : "উত্তর (North)"}</option>
            <option value="East">{isEn ? "East" : "পূর্ব (East)"}</option>
            <option value="West">{isEn ? "West" : "পশ্চিম (West)"}</option>
            <option value="Corner">{isEn ? "Corner Plot" : "কর্ণার প্লট"}</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5 md:col-span-2">
          <label className="font-label-md text-label-md font-semibold text-primary" htmlFor="description">
            {isEn ? "Public Description" : "পাবলিক বিবরণ"}
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            placeholder={isEn ? "Public-safe features & highlights..." : "পাবলিকের জন্য উপযোগী বিবরণ লিখুন..."}
            className="p-3 bg-surface-container-low rounded-lg text-sm border border-surface-container focus:bg-surface-container-lowest focus:outline-none"
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-space-md pt-space-md border-t border-surface-container">
        <Link
          href="/admin/properties"
          className="px-6 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-semibold text-sm transition-colors"
        >
          {isEn ? "Cancel" : t("status.cancelled")}
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="px-8 py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary font-bold text-sm shadow-md transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-60"
        >
          <span className="material-symbols-outlined text-[18px]">add_circle</span>
          <span>
            {isPending
              ? isEn
                ? "Creating Listing..."
                : "সংরক্ষণ হচ্ছে..."
              : isEn
              ? "Create & Assign Property"
              : "প্রপার্টি তৈরি ও অ্যাসাইন করুন"}
          </span>
        </button>
      </div>
    </form>
  );
}

