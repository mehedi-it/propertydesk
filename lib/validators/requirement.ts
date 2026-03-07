import { z } from "zod";
import { sizeUnitEnum, calculateSizeSqft } from "@/lib/validators/property";

export const buyerRequirementSchema = z.object({
  category: z.string().min(1, "ক্যাটাগরি নির্বাচন আবশ্যক"),
  areas: z.union([z.string(), z.array(z.string())]).transform((val) => {
    if (Array.isArray(val)) return val;
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed;
    } catch {}
    return val ? val.split(",").map((s) => s.trim()).filter(Boolean) : [];
  }),
  budget_mode: z.enum(["total", "range"]).default("total"),
  budget_min: z.coerce.number().positive().optional().nullable(),
  budget_max: z.coerce.number().positive("সর্বোচ্চ বাজেট ০ এর বেশি হতে হবে"),
  size_mode: z.enum(["exact", "range"]).default("range"),
  size_min: z.coerce.number().positive().optional().nullable(),
  size_max: z.coerce.number().positive("আকার ০ এর বেশি হতে হবে"),
  size_unit: sizeUnitEnum.default("katha"),
  road_width_min: z.coerce.number().positive().optional().nullable(),
  features: z.string().optional().nullable(),
  timeline: z.string().optional().nullable(),
  comments: z.string().optional().nullable(),
});

export const developerRequirementSchema = z.object({
  company_name: z.string().min(2, "প্রতিষ্ঠানের নাম আবশ্যক"),
  areas: z.union([z.string(), z.array(z.string())]).transform((val) => {
    if (Array.isArray(val)) return val;
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed;
    } catch {}
    return val ? val.split(",").map((s) => s.trim()).filter(Boolean) : [];
  }),
  size_min: z.coerce.number().positive().optional().nullable(),
  size_max: z.coerce.number().positive("জমির পরিমাণ ০ এর বেশি হতে হবে"),
  size_unit: sizeUnitEnum.default("katha"),
  road_width_min: z.coerce.number().positive().optional().nullable(),
  frontage_min: z.coerce.number().positive().optional().nullable(),
  land_type: z.string().optional().nullable(),
  ratio: z.string().optional().nullable(),
  owner_terms: z.string().optional().nullable(),
  legal_needs: z.string().optional().nullable(),
});

export { calculateSizeSqft };

