"use server";

import { revalidatePath } from "next/cache";
import { requireRole, isDemoUser, assertNotDemo, DEMO_READONLY_ERROR } from "@/lib/auth";
import { updateContent, restoreContentFromAudit, getContentHistory } from "@/lib/content/service";
import { getRegistryItem } from "@/lib/content/registry";

/**
 * Server action to update multiple content items (e.g. per section)
 */
export async function adminSaveSectionContentAction(formData: FormData): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await requireRole("admin");
    if (isDemoUser(admin)) {
      return { ok: false, error: DEMO_READONLY_ERROR };
    }
    const lang = (formData.get("lang") === "en" ? "en" : "bn") as "bn" | "en";

    const entries: Array<{ key: string; value: string }> = [];
    formData.forEach((value, key) => {
      if (key !== "lang" && key !== "section" && key !== "page") {
        entries.push({ key, value: String(value) });
      }
    });

    for (const entry of entries) {
      if (getRegistryItem(entry.key)) {
        await updateContent(entry.key, lang, entry.value, admin.id);
      }
    }

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/terms");
    revalidatePath("/privacy");
    revalidatePath("/buyer-guide");
    revalidatePath("/developer-guide");
    revalidatePath("/post-property");
    revalidatePath("/post-requirement");
    revalidatePath("/login");
    revalidatePath("/register");
    revalidatePath("/admin/content");

    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err.message || "সংরক্ষণ করা যায়নি" };
  }
}

/**
 * Action to restore a single key from historical audit log
 */
export async function adminRestoreContentAction(auditId: string): Promise<{ ok: boolean; error?: string }> {
  try {
    const admin = await requireRole("admin");
    if (isDemoUser(admin)) {
      return { ok: false, error: DEMO_READONLY_ERROR };
    }
    await restoreContentFromAudit(auditId, admin.id);

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/terms");
    revalidatePath("/privacy");
    revalidatePath("/buyer-guide");
    revalidatePath("/developer-guide");
    revalidatePath("/post-property");
    revalidatePath("/post-requirement");
    revalidatePath("/login");
    revalidatePath("/register");
    revalidatePath("/admin/content");

    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err.message || "পুনরুদ্ধার করা যায়নি" };
  }
}

/**
 * Backward compatibility action for VisualContentEditor
 */
export async function adminUpdateContentSettingsAction(formData: FormData): Promise<void> {
  const admin = await requireRole("admin");
  assertNotDemo(admin);
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && getRegistryItem(key)) {
      await updateContent(key, "bn", value, admin.id);
    }
  }
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/settings");
  revalidatePath("/admin/content");
}

/**
 * Fetch last 10 audit logs for a specific key and language
 */
export async function adminGetContentHistoryAction(key: string, lang: "bn" | "en") {
  await requireRole("admin");
  return await getContentHistory(key, lang, 10);
}
