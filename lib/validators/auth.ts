import { z } from "zod";
import { normalizeBdMobile, BD_PHONE_ERROR_BN } from "./phone";
import { PIN_REGEX, PIN_ERROR_BN, normalizePin } from "./pin";

export { normalizeBdMobile, isValidBdMobile, BD_PHONE_ERROR_BN } from "./phone";
export { PIN_REGEX, PIN_ERROR_BN, normalizePin, isValidPin } from "./pin";

export const mobileZodField = z
  .string()
  .transform((val) => normalizeBdMobile(val))
  .refine((val): val is string => val !== null, {
    message: BD_PHONE_ERROR_BN,
  });

export const pinZodField = z
  .string()
  .transform((val) => normalizePin(val))
  .refine((val) => PIN_REGEX.test(val), {
    message: PIN_ERROR_BN,
  });

export const registerSchema = z.object({
  name: z.string().trim().min(2, "পূর্ণ নাম প্রদান করুন (কমপক্ষে ২ অক্ষর)"),
  mobile: mobileZodField,
  role: z.enum(["buyer", "seller", "agent", "developer"], {
    message: "সঠিক রোল নির্বাচন করুন",
  }),
  email: z
    .string()
    .trim()
    .email("সঠিক ইমেইল ঠিকানা দিন")
    .optional()
    .or(z.literal("")),
  company_name: z.string().trim().optional().or(z.literal("")),
  company_code: z.string().trim().optional().or(z.literal("")),
  terms: z.boolean().refine((val) => val === true, {
    message: "শর্তাবলী মেনে নেওয়া আবশ্যক",
  }),
});

export const loginSchema = z.object({
  mobile: mobileZodField,
  pin: pinZodField,
});

export const changePinSchema = z
  .object({
    oldPin: pinZodField,
    newPin: pinZodField,
    confirmPin: pinZodField,
  })
  .refine((data) => data.newPin === data.confirmPin, {
    message: "নতুন পিন এবং নিশ্চিতকরণ পিন মেলেনি",
    path: ["confirmPin"],
  });

export const resendPinSchema = z.object({
  mobile: mobileZodField,
});
