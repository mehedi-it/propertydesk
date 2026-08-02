import { NextRequest, NextResponse } from "next/server";
import { and, desc, eq, inArray, isNull, like, count } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { mediaLibrary, settings, users, auditLogs } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { uploadImageToCloudinary, verifyImageMagicBytes } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function GET(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const isAdmin = session.user.role?.trim().toLowerCase() === "admin";
    if (!isAdmin && session.user.account_status !== "approved") {
      return NextResponse.json({ error: "Account not approved" }, { status: 403 });
    }

    const sp = request.nextUrl.searchParams;
    const q = (sp.get("q") || "").trim();
    const page = Math.max(1, parseInt(sp.get("page") || "1", 10) || 1);
    const limit = Math.min(60, Math.max(1, parseInt(sp.get("limit") || "24", 10) || 24));
    const offset = (page - 1) * limit;

    const db = await getDb();

    // Auto-backfill any active brand logos from `settings` into `media_library` for Admin
    if (isAdmin) {
      try {
        const logoKeys = ["header_logo", "footer_logo", "dashboard_logo", "site_favicon"];
        const logoSettings = await db
          .select()
          .from(settings)
          .where(inArray(settings.key, logoKeys))
          .all();

        for (const s of logoSettings) {
          if (s.deleted_at) continue;
          const publicId = s.value?.trim();
          if (!publicId) continue;

          const existing = await db
            .select({ id: mediaLibrary.id })
            .from(mediaLibrary)
            .where(and(eq(mediaLibrary.public_id, publicId), isNull(mediaLibrary.deleted_at)))
            .get();

          if (!existing) {
            const nowTs = s.updated_at || Date.now();
            const safeKey = s.key.replace(/[^a-z0-9_]/gi, "");
            const medId = `med_brand_${safeKey}_${nowTs}_${Math.random().toString(36).substring(2, 6)}`;
            const shortName = publicId.split("/").pop() || publicId;
            await db.insert(mediaLibrary).values({
              id: medId,
              public_id: publicId,
              url: `/api/media/${medId}/file`,
              filename: `${s.key} (${shortName})`,
              file_size: 0,
              mime_type: "image/png",
              folder: "propertydesk/branding",
              uploaded_by: session.user.id,
              role: "admin",
              uploaded_at: nowTs,
            });
          }
        }
      } catch (backfillErr) {
        console.warn("[GET /api/media] Logo backfill warning:", backfillErr);
      }
    }

    const conditions = [isNull(mediaLibrary.deleted_at)];
    if (!isAdmin) {
      // Strict role boundary: non-admins ONLY see files they uploaded
      conditions.push(eq(mediaLibrary.uploaded_by, session.user.id));
    }
    if (q) {
      conditions.push(like(mediaLibrary.filename, `%${q}%`));
    }

    const whereClause = and(...conditions);

    const [totalRow, rows] = await Promise.all([
      db.select({ total: count() }).from(mediaLibrary).where(whereClause).get(),
      db
        .select({
          id: mediaLibrary.id,
          public_id: mediaLibrary.public_id,
          url: mediaLibrary.url,
          filename: mediaLibrary.filename,
          file_size: mediaLibrary.file_size,
          mime_type: mediaLibrary.mime_type,
          folder: mediaLibrary.folder,
          uploaded_by: mediaLibrary.uploaded_by,
          role: mediaLibrary.role,
          uploaded_at: mediaLibrary.uploaded_at,
          uploader_name: users.name,
        })
        .from(mediaLibrary)
        .leftJoin(users, eq(mediaLibrary.uploaded_by, users.id))
        .where(whereClause)
        .orderBy(desc(mediaLibrary.uploaded_at))
        .limit(limit)
        .offset(offset)
        .all(),
    ]);

    const total = totalRow?.total ?? 0;

    // Never leak uploader_name of other users to non-admins (already filtered, but explicit)
    const items = rows.map((r) => ({
      id: r.id,
      public_id: r.public_id,
      url: r.url,
      filename: r.filename,
      file_size: r.file_size,
      mime_type: r.mime_type,
      folder: r.folder,
      uploaded_by: r.uploaded_by,
      role: r.role,
      uploaded_at: r.uploaded_at,
      uploader_name: isAdmin ? r.uploader_name || r.role : session.user.name,
    }));

    return NextResponse.json(
      {
        items,
        total,
        page,
        limit,
        hasMore: offset + items.length < total,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
          Pragma: "no-cache",
        },
      }
    );
  } catch (err: any) {
    console.error("[GET /api/media] Error:", err);
    return NextResponse.json({ error: "Failed to load media library" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.user.role !== "admin" && session.user.account_status !== "approved") {
      return NextResponse.json({ error: "Account not approved" }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    if (!file || file.size === 0) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File size exceeds 5 MB limit (সর্বোচ্চ ৫ মেগাবাইট)" },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const magic = verifyImageMagicBytes(arrayBuffer);
    let mime = "";

    if (magic.valid && magic.mime) {
      mime = magic.mime;
    } else if (
      session.user.role === "admin" &&
      (file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg"))
    ) {
      mime = "image/svg+xml";
    } else if (
      session.user.role === "admin" &&
      (file.type === "image/x-icon" ||
        file.type === "image/vnd.microsoft.icon" ||
        file.name.toLowerCase().endsWith(".ico"))
    ) {
      mime = "image/x-icon";
    } else {
      return NextResponse.json(
        { error: "Invalid image format. Allowed: PNG, JPEG, WebP." },
        { status: 400 }
      );
    }

    const requestedFolder = String(formData.get("folder") || "").trim();
    const folder =
      session.user.role === "admin" && requestedFolder === "propertydesk/branding"
        ? "propertydesk/branding"
        : "propertydesk/uploads";

    const prefix = session.user.role === "admin" ? "adm" : session.user.role;
    const uploadRes = await uploadImageToCloudinary(arrayBuffer, mime, {
      folder,
      prefix,
    });

    const db = await getDb();
    const now = Date.now();
    const mediaId = `med_${now}_${Math.random().toString(36).substring(2, 9)}`;
    const proxyUrl = `/api/media/${mediaId}/file`;

    const newRecord = {
      id: mediaId,
      public_id: uploadRes.publicId,
      url: proxyUrl,
      filename: file.name || `${prefix}_${now}`,
      file_size: uploadRes.bytes || file.size,
      mime_type: mime,
      folder,
      uploaded_by: session.user.id,
      role: session.user.role,
      uploaded_at: now,
    };

    await db.insert(mediaLibrary).values(newRecord);

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: session.user.id,
      action: "media_library_upload",
      record_type: "media_library",
      record_id: mediaId,
      updated_value: JSON.stringify({
        public_id: uploadRes.publicId,
        filename: newRecord.filename,
        folder,
      }),
      created_at: now,
      updated_at: now,
    });

    return NextResponse.json({
      success: true,
      item: {
        ...newRecord,
        uploader_name: session.user.name,
      },
    });
  } catch (err: any) {
    console.error("[POST /api/media] Error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to upload media" },
      { status: 500 }
    );
  }
}
