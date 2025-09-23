import { getCfEnv } from "@/lib/cf";

/**
 * Server-side verification for Cloudflare Turnstile.
 * If TURNSTILE_SECRET_KEY is missing, skips silently (allowing local dev).
 */
export async function verifyTurnstile(
  token: string | null | undefined,
  ip?: string
): Promise<{ success: boolean; error?: string }> {
  let secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    try {
      const cf = await getCfEnv();
      secret = cf.TURNSTILE_SECRET_KEY as string;
    } catch {
      // fallback
    }
  }

  // If unconfigured, skip silently
  if (!secret) {
    return { success: true };
  }

  if (!token) {
    return { success: false, error: "অনুগ্রহ করে বোট যাচাইকরণ (Security Check) সম্পন্ন করুন।" };
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secret);
    formData.append("response", token);
    if (ip) formData.append("remoteip", ip);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });

    const outcome: any = await res.json();
    if (outcome.success) {
      return { success: true };
    }
    return { success: false, error: "বোট ভেরিফিকেশন ব্যর্থ হয়েছে। পুনরায় চেষ্টা করুন।" };
  } catch {
    return { success: true }; // Fail open if Cloudflare siteverify endpoint is temporarily unreachable
  }
}

