import { z } from "zod";
import { normalizeBdMobile, BD_PHONE_ERROR_BN } from "@/lib/validators/phone";

export const sizeUnitEnum = z.enum(["katha", "shatak", "bigha", "sqft", "sqm"]);
export const priceTypeEnum = z.enum(["total", "per_unit"]);
export const purposeEnum = z.enum(["sale", "development"]);

export function calculateSizeSqft(value: number, unit: string): number {
  switch (unit.toLowerCase()) {
    case "katha":
      return Math.round(value * 720 * 100) / 100;
    case "shatak":
    case "decimal":
      return Math.round(value * 435.6 * 100) / 100;
    case "bigha":
      return Math.round(value * 14400 * 100) / 100;
    case "sqm":
      return Math.round(value * 10.7639 * 100) / 100;
    case "sqft":
    default:
      return Math.round(value * 100) / 100;
  }
}

/**
 * Common property posting schema
 */
export const basePropertySchema = z.object({
  category: z.string().min(1, "ক্যাটাগরি নির্বাচন আবশ্যক"),
  purpose: purposeEnum.default("sale"),
  private_title: z.string().optional().nullable(),
  division: z.string().default("Chattogram"),
  district: z.string().default("Chattogram"),
  upazila: z.string().min(1, "উপজেলা / থানা নির্বাচন আবশ্যক"),
  area: z.string().min(1, "এলাকা নির্বাচন আবশ্যক"),
  block: z.string().optional().nullable(),
  road_no: z.string().optional().nullable(),
  sector: z.string().optional().nullable(),
  full_address: z.string().optional().nullable(),
  size_value: z.coerce.number().positive("জমির বা স্পেসের আকার ০ এর বেশি হতে হবে"),
  size_unit: sizeUnitEnum.default("katha"),
  asking_price: z.coerce.number().positive("দাবীকৃত মূল্য ০ এর বেশি হতে হবে"),
  price_type: priceTypeEnum.default("total"),
  negotiable: z.coerce.boolean().default(false),
  bottom_price: z.coerce.number().positive().optional().nullable(),
  description: z.string().optional().nullable(),
  road_width: z.coerce.number().positive().optional().nullable(),
  facing: z.string().optional().nullable(),
  corner: z.coerce.boolean().default(false),
  condition: z.string().optional().nullable(),
  utilities: z.string().optional().nullable(),
  legal_status: z.string().optional().nullable(),
});

/**
 * Land & Plot Post Schema
 */
export const landPostSchema = basePropertySchema.extend({
  land_type: z.string().optional().nullable(),
  boundary_wall: z.string().optional().nullable(),
  mutation_status: z.string().optional().nullable(),
});

/**
 * Apartment Post Schema
 */
export const apartmentPostSchema = basePropertySchema.extend({
  bedrooms: z.coerce.number().optional().nullable(),
  bathrooms: z.coerce.number().optional().nullable(),
  balconies: z.coerce.number().optional().nullable(),
  floor_no: z.coerce.number().optional().nullable(),
  total_floors: z.coerce.number().optional().nullable(),
  has_lift: z.coerce.boolean().optional().nullable(),
  has_generator: z.coerce.boolean().optional().nullable(),
  has_parking: z.coerce.boolean().optional().nullable(),
  building_age: z.string().optional().nullable(),
});

/**
 * Building Post Schema
 */
export const buildingPostSchema = basePropertySchema.extend({
  building_type: z.string().optional().nullable(),
  total_floors: z.coerce.number().optional().nullable(),
  units_per_floor: z.coerce.number().optional().nullable(),
  total_units: z.coerce.number().optional().nullable(),
  monthly_rental_income: z.coerce.number().optional().nullable(),
  approved_plan_floors: z.coerce.number().optional().nullable(),
});

/**
 * Development Land Post Schema
 */
export const developmentPostSchema = basePropertySchema.extend({
  dev_ratio: z.string().optional().nullable(), // e.g. "50:50"
  signing_money: z.coerce.number().optional().nullable(),
  extra_terms: z.string().optional().nullable(),
});

/**
 * Agent Submit Property Schema
 */
export const agentSubmitSchema = basePropertySchema.extend({
  owner_name: z.string().min(2, "জমির মূল মালিকের নাম আবশ্যক"),
  owner_mobile: z
    .string()
    .transform((val) => normalizeBdMobile(val))
    .refine((val): val is string => val !== null, {
      message: BD_PHONE_ERROR_BN,
    }),
  alternative_contact: z.string().optional().nullable(),
  source_company: z.string().optional().nullable(),
  agent_declaration: z.coerce.boolean().refine((val) => val === true, "এজেন্টের সম্মতি আবশ্যক"),
});

