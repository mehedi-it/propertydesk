import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { and, eq, isNull } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { mediaLibrary } from "@/db/schema";
import { updateSetting, clearSettingsCache } from "@/lib/settings";
import { uploadImageToCloudinary, verifyImageMagicBytes } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.user || session.user.role?.trim().toLowerCase() !== "admin") {
      return NextResponse.json({ error: "Unauthorized. Admin role required." }, { status: 403 });
    }

    const formData = await request.formData();
    const action = (formData.get("action") as string) || "upload";

    // Handle Saving Site Title & Tagline text settings
    if (action === "save_branding" || action === "save_text") {
      const siteTitleBn = ((formData.get("site_title_bn") as string) || "").trim();
      const siteTitleEn = ((formData.get("site_title_en") as string) || "").trim();
      const siteTaglineBn = ((formData.get("site_tagline_bn") as string) || "").trim();
      const siteTaglineEn = ((formData.get("site_tagline_en") as string) || "").trim();

      await updateSetting(
        "site_title_bn",
        siteTitleBn,
        session.user.id,
        "branding",
        "Updated Bangla site title"
      );
      await updateSetting(
        "site_title_en",
        siteTitleEn,
        session.user.id,
        "branding",
        "Updated English site title"
      );
      await updateSetting(
        "site_tagline_bn",
        siteTaglineBn,
        session.user.id,
        "branding",
        "Updated Bangla site tagline"
      );
      await updateSetting(
        "site_tagline_en",
        siteTaglineEn,
        session.user.id,
        "branding",
        "Updated English site tagline"
      );

      clearSettingsCache();
      revalidatePath("/", "layout");

      return NextResponse.json({
        success: true,
        action: "save_branding",
        site_title_bn: siteTitleBn,
        site_title_en: siteTitleEn,
        site_tagline_bn: siteTaglineBn,
        site_tagline_en: siteTaglineEn,
        message: "সাইট শিরোনাম ও ট্যাগলাইন সফলভাবে সংরক্ষিত হয়েছে / Site titles and taglines successfully saved.",
      });
    }

    // Logo & Icon Slots
    const slot = formData.get("slot") as string;
    if (slot !== "header" && slot !== "footer" && slot !== "dashboard" && slot !== "favicon") {
      return NextResponse.json(
        { error: "Invalid slot. Must be header, footer, dashboard, or favicon." },
        { status: 400 }
      );
    }

    const settingKey = slot === "favicon" ? "site_favicon" : `${slot}_logo`;

    if (action === "reset") {
      await updateSetting(
        settingKey,
        "",
        session.user.id,
        "branding",
        `Reset ${slot} mark to default`
      );
      clearSettingsCache();
      revalidatePath("/", "layout");

      return NextResponse.json({
        success: true,
        slot,
        action: "reset",
        logoUrl: `/api/site-logo/${slot}?t=${Date.now()}`,
        message: `${slot.toUpperCase()} সফলভাবে ডিফল্ট অবস্থায় ফিরিয়ে আনা হয়েছে / Reset to default.`,
      });
    }

    if (action === "select_media") {
      const mediaId = String(formData.get("media_id") || "").trim();
      let publicId = String(formData.get("public_id") || "").trim();

      if (mediaId) {
        const db = await getDb();
        const mediaRow = await db
          .select()
          .from(mediaLibrary)
          .where(and(eq(mediaLibrary.id, mediaId), isNull(mediaLibrary.deleted_at)))
          .get();
        if (!mediaRow) {
          return NextResponse.json({ error: "Selected media item not found." }, { status: 404 });
        }
        publicId = mediaRow.public_id;
      }

      if (!publicId) {
        return NextResponse.json({ error: "No media selected." }, { status: 400 });
      }

      await updateSetting(
        settingKey,
        publicId,
        session.user.id,
        "branding",
        `Selected ${slot} mark from Media Library`
      );
      clearSettingsCache();
      revalidatePath("/", "layout");

      return NextResponse.json({
        success: true,
        slot,
        action: "select_media",
        publicId,
        logoUrl: `/api/site-logo/${slot}?t=${Date.now()}`,
        message: `${slot.toUpperCase()} সফলভাবে মিডিয়া লাইব্রেরি থেকে আপডেট করা হয়েছে / Successfully updated from Media Library.`,
      });
    }

    const file = formData.get("file") as File | null;
    if (!file) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    // Limit size to 5MB
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "Image file exceeds 5MB limit." }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();

    let mime = file.type;
    const magic = verifyImageMagicBytes(arrayBuffer);
    if (magic.valid && magic.mime) {
      mime = magic.mime;
    } else if (file.type === "image/svg+xml" || file.name.endsWith(".svg")) {
      mime = "image/svg+xml";
    } else if (
      file.type === "image/x-icon" ||
      file.type === "image/vnd.microsoft.icon" ||
      file.name.endsWith(".ico")
    ) {
      mime = "image/x-icon";
    } else {
      return NextResponse.json(
        { error: "Invalid image format. Allowed formats: PNG, JPEG, WebP, SVG, ICO." },
        { status: 400 }
      );
    }

    const uploadRes = await uploadImageToCloudinary(arrayBuffer, mime, {
      folder: "propertydesk/branding",
      prefix: `logo_${slot}`,
    });

    // Record in centralized media_library
    const db = await getDb();
    const now = Date.now();
    const mediaId = `med_${now}_${Math.random().toString(36).substring(2, 9)}`;
    await db
      .insert(mediaLibrary)
      .values({
        id: mediaId,
        public_id: uploadRes.publicId,
        url: `/api/media/${mediaId}/file`,
        filename: file.name || `logo_${slot}`,
        file_size: uploadRes.bytes || file.size,
        mime_type: mime,
        folder: "propertydesk/branding",
        uploaded_by: session.user.id,
        role: session.user.role,
        uploaded_at: now,
      })
      .onConflictDoNothing();

    await updateSetting(
      settingKey,
      uploadRes.publicId,
      session.user.id,
      "branding",
      `Uploaded custom ${slot} mark`
    );
    clearSettingsCache();
    revalidatePath("/", "layout");

    return NextResponse.json({
      success: true,
      slot,
      action: "upload",
      publicId: uploadRes.publicId,
      logoUrl: `/api/site-logo/${slot}?t=${Date.now()}`,
      message: `${slot.toUpperCase()} সফলভাবে আপলোড ও আপডেট করা হয়েছে / Successfully updated.`,
    });
  } catch (error: any) {
    console.error("[api/admin/site-logo] Error updating logo or branding:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to process logo update." },
      { status: 500 }
    );
  }
}
