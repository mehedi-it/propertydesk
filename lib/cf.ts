import { getCloudflareContext } from "@opennextjs/cloudflare";

export type CloudflareEnvBindings = {
  DB: D1Database;
  CLOUDINARY_CLOUD_NAME?: string;
  CLOUDINARY_API_KEY?: string;
  CLOUDINARY_API_SECRET?: string;
  CRON_SECRET?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  BD_SMS_API_KEY?: string;
  BD_SMS_SENDER_ID?: string;
  SMS_PROVIDER?: string;
};

export async function getCf(): Promise<CloudflareEnvBindings> {
  try {
    const context = await getCloudflareContext({ async: true });
    return (context?.env || {}) as CloudflareEnvBindings;
  } catch {
    return {} as CloudflareEnvBindings;
  }
}

export const getCfEnv = getCf;

export async function getDB(): Promise<D1Database> {
  const env = await getCf();
  return env.DB;
}

export async function getCloudinaryEnv(): Promise<{
  cloudName?: string;
  apiKey?: string;
  apiSecret?: string;
}> {
  const env = await getCf();
  const rawCloudName = env.CLOUDINARY_CLOUD_NAME || process.env.CLOUDINARY_CLOUD_NAME;
  return {
    cloudName: rawCloudName ? rawCloudName.trim().toLowerCase() : undefined,
    apiKey: (env.CLOUDINARY_API_KEY || process.env.CLOUDINARY_API_KEY || "").trim(),
    apiSecret: (env.CLOUDINARY_API_SECRET || process.env.CLOUDINARY_API_SECRET || "").trim(),
  };
}
