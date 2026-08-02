"use server";

import { revalidatePath } from "next/cache";
import { eq, and, isNull, count, inArray } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { propertyImages, mediaLibrary, auditLogs } from "@/db/schema";
import { requireRole } from "@/lib/auth";
import {
  verifyImageMagicBytes,
  uploadImageToCloudinary,
  deleteImageFromCloudinary,
} from "@/lib/cloudinary";

const MAX_IMAGES_PER_PROPERTY = 10;
const MAX_FILE_SIZE_BYTES = 3 * 1024 * 1024; // 3 MB

export async function uploadPropertyImageAction(
  propertyId: string,
  formData: FormData
): Promise<{ success: boolean; error?: string; imageId?: string; publicId?: string }> {
  try {
    const admin = await requireRole("admin");
    const file = formData.get("file") as File | null;

    if (!file || file.size === 0) {
      return { success: false, error: "কোনো ফাইল নির্বাচন করা হয়নি" };
    }

    // 1. Validate max file size (3 MB)
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return { success: false, error: "ছবি সর্বোচ্চ ৩ মেগাবাইট হতে পারে (Maximum file size is 3 MB)" };
    }

    // 2. Validate magic bytes (JPEG, PNG, WebP)
    const arrayBuffer = await file.arrayBuffer();
    const magic = verifyImageMagicBytes(arrayBuffer);
    if (!magic.valid || !magic.mime) {
      return { success: false, error: "শুধুমাত্র JPG, PNG বা WebP ছবি গ্রহণযোগ্য (Invalid image format)" };
    }

    const db = await getDb();
    const now = Date.now();

    // 3. Validate max 10 images per property
    const existingCount = await db
      .select({ total: count() })
      .from(propertyImages)
      .where(
        and(
          eq(propertyImages.property_id, propertyId),
          isNull(propertyImages.deleted_at)
        )
      )
      .get();

    if ((existingCount?.total ?? 0) >= MAX_IMAGES_PER_PROPERTY) {
      return {
        success: false,
        error: `প্রতি প্রপার্টিতে সর্বোচ্চ ${MAX_IMAGES_PER_PROPERTY}টি ছবি আপলোড করা যাবে (Maximum ${MAX_IMAGES_PER_PROPERTY} images allowed)`,
      };
    }

    // 4. Upload to Cloudinary with authenticated delivery
    let uploadResult;
    try {
      uploadResult = await uploadImageToCloudinary(arrayBuffer, magic.mime);
    } catch (uploadErr: any) {
      console.error("uploadPropertyImageAction error:", uploadErr.message);
      return { success: false, error: uploadErr.message || "ছবি আপলোড ব্যর্থ হয়েছে (Cloudinary upload failed)" };
    }

    // 5. Store record in database reusing r2_key column for the public_id
    const imgId = `pimg_${now}_${Math.random().toString(36).substring(2, 9)}`;
    await db.insert(propertyImages).values({
      id: imgId,
      property_id: propertyId,
      r2_key: uploadResult.publicId,
      file_name: file.name,
      mime_type: magic.mime,
      size_bytes: uploadResult.bytes || file.size,
      is_cover: 0,
      sort_order: 0,
      created_at: now,
      updated_at: now,
    });

    // Also record in centralized media_library
    const mediaId = `med_${imgId}`;
    await db.insert(mediaLibrary).values({
      id: mediaId,
      public_id: uploadResult.publicId,
      url: `/api/media/${mediaId}/file`,
      filename: file.name,
      file_size: uploadResult.bytes || file.size,
      mime_type: magic.mime,
      folder: "propertydesk/properties",
      uploaded_by: admin.id,
      role: "admin",
      uploaded_at: now,
    });

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "image_upload",
      record_type: "property_images",
      record_id: imgId,
      updated_value: JSON.stringify({
        property_id: propertyId,
        public_id: uploadResult.publicId,
        file_name: file.name,
      }),
      created_at: now,
      updated_at: now,
    });

    revalidatePath(`/admin/properties/${propertyId}/review`);
    revalidatePath("/admin/media");

    return {
      success: true,
      imageId: imgId,
      publicId: uploadResult.publicId,
    };
  } catch (err: any) {
    console.error("uploadPropertyImageAction unexpected error:", err);
    return { success: false, error: err.message || "ছবি আপলোডে অপ্রত্যাশিত ত্রুটি ঘটেছে" };
  }
}

export async function deletePropertyImageAction(
  imageId: string,
  propertyId?: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const admin = await requireRole("admin");
    const db = await getDb();
    const now = Date.now();

    const img = await db
      .select()
      .from(propertyImages)
      .where(and(eq(propertyImages.id, imageId), isNull(propertyImages.deleted_at)))
      .get();

    if (!img) {
      return { success: false, error: "ছবি রেকর্ড পাওয়া যায়নি" };
    }

    // 1. Delete from Cloudinary via signed destroy endpoint
    await deleteImageFromCloudinary(img.r2_key);

    // 2. Mark the DB row deleted
    await db
      .update(propertyImages)
      .set({
        deleted_at: now,
        updated_at: now,
      })
      .where(eq(propertyImages.id, imageId));

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "image_delete",
      record_type: "property_images",
      record_id: imageId,
      updated_value: JSON.stringify({
        property_id: img.property_id,
        public_id: img.r2_key,
      }),
      created_at: now,
      updated_at: now,
    });

    if (propertyId || img.property_id) {
      revalidatePath(`/admin/properties/${propertyId || img.property_id}/review`);
    }
    revalidatePath("/admin/media");

    return { success: true };
  } catch (err: any) {
    console.error("deletePropertyImageAction unexpected error:", err);
    return { success: false, error: err.message || "ছবি মোছা সম্ভব হয়নি" };
  }
}

export async function attachMediaToPropertyAction(
  propertyId: string,
  mediaIds: string[]
): Promise<{ success: boolean; error?: string; addedCount?: number }> {
  try {
    const admin = await requireRole("admin");
    if (!mediaIds.length) {
      return { success: false, error: "কোনো ছবি নির্বাচন করা হয়নি" };
    }

    const db = await getDb();
    const now = Date.now();

    const existingCountRow = await db
      .select({ total: count() })
      .from(propertyImages)
      .where(
        and(
          eq(propertyImages.property_id, propertyId),
          isNull(propertyImages.deleted_at)
        )
      )
      .get();

    const currentCount = existingCountRow?.total ?? 0;
    const remainingSlots = MAX_IMAGES_PER_PROPERTY - currentCount;
    if (remainingSlots <= 0) {
      return {
        success: false,
        error: `প্রতি প্রপার্টিতে সর্বোচ্চ ${MAX_IMAGES_PER_PROPERTY}টি ছবি যুক্ত করা যাবে`,
      };
    }

    const items = await db
      .select()
      .from(mediaLibrary)
      .where(and(inArray(mediaLibrary.id, mediaIds), isNull(mediaLibrary.deleted_at)))
      .all();

    let addedCount = 0;
    for (const item of items.slice(0, remainingSlots)) {
      const imgId = `pimg_${now}_${Math.random().toString(36).substring(2, 9)}`;
      await db.insert(propertyImages).values({
        id: imgId,
        property_id: propertyId,
        r2_key: item.public_id,
        file_name: item.filename,
        mime_type: item.mime_type,
        size_bytes: item.file_size,
        is_cover: 0,
        sort_order: currentCount + addedCount,
        created_at: now,
        updated_at: now,
      });
      addedCount++;
    }

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: admin.id,
      action: "image_attach_from_library",
      record_type: "property_images",
      record_id: propertyId,
      updated_value: JSON.stringify({ property_id: propertyId, media_ids: mediaIds, addedCount }),
      created_at: now,
      updated_at: now,
    });

    revalidatePath(`/admin/properties/${propertyId}/review`);
    revalidatePath("/admin/media");

    return { success: true, addedCount };
  } catch (err: any) {
    console.error("attachMediaToPropertyAction error:", err);
    return { success: false, error: err?.message || "ছবি যুক্ত করা সম্ভব হয়নি" };
  }
}
