import { NextRequest, NextResponse } from "next/server";
import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { mediaLibrary, auditLogs } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { deleteImageFromCloudinary } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const isAdmin = session.user.role?.trim().toLowerCase() === "admin";
    if (!isAdmin && session.user.account_status !== "approved") {
      return NextResponse.json({ error: "Account not approved" }, { status: 403 });
    }

    const { id } = await params;
    const db = await getDb();

    const item = await db
      .select()
      .from(mediaLibrary)
      .where(and(eq(mediaLibrary.id, id), isNull(mediaLibrary.deleted_at)))
      .get();

    if (!item) {
      return NextResponse.json({ error: "Media item not found" }, { status: 404 });
    }

    // Strict ownership check: only Admin or original uploader can delete
    if (!isAdmin && item.uploaded_by !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Delete from Cloudinary (best-effort)
    try {
      await deleteImageFromCloudinary(item.public_id);
    } catch (cloudErr) {
      console.warn(`[DELETE /api/media/${id}] Cloudinary delete warning:`, cloudErr);
    }

    const now = Date.now();
    await db
      .update(mediaLibrary)
      .set({ deleted_at: now })
      .where(eq(mediaLibrary.id, id));

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: session.user.id,
      action: "media_library_delete",
      record_type: "media_library",
      record_id: id,
      updated_value: JSON.stringify({
        public_id: item.public_id,
        filename: item.filename,
      }),
      created_at: now,
      updated_at: now,
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("[DELETE /api/media/[id]] Error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to delete media" },
      { status: 500 }
    );
  }
}
