import { NextRequest, NextResponse } from "next/server";
import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { mediaLibrary } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { fetchAuthenticatedImage } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const isAdmin = session.user.role?.trim().toLowerCase() === "admin";
  if (!isAdmin && session.user.account_status !== "approved") {
    return new NextResponse("Forbidden", { status: 403 });
  }

  const { id } = await params;
  const db = await getDb();

  const item = await db
    .select()
    .from(mediaLibrary)
    .where(and(eq(mediaLibrary.id, id), isNull(mediaLibrary.deleted_at)))
    .get();

  if (!item) {
    return new NextResponse("Not found", { status: 404 });
  }

  // Strict ownership check: Admin can view all, non-admins can ONLY view their own uploads
  if (!isAdmin && item.uploaded_by !== session.user.id) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  try {
    const rawW = request.nextUrl.searchParams.get("w");
    const wNum = rawW ? parseInt(rawW, 10) : 0;
    const isVectorOrIcon =
      item.mime_type === "image/svg+xml" || item.mime_type === "image/x-icon";
    const transformation =
      !isVectorOrIcon && wNum > 0 && wNum <= 1600
        ? `c_limit,w_${wNum},q_auto,f_auto`
        : undefined;

    let result;
    try {
      result = await fetchAuthenticatedImage(item.public_id, transformation);
    } catch (transformErr) {
      if (transformation) {
        result = await fetchAuthenticatedImage(item.public_id);
      } else {
        throw transformErr;
      }
    }
    const { body, contentType } = result;

    const headers = new Headers();
    headers.set("Content-Type", contentType || item.mime_type || "image/jpeg");
    headers.set(
      "Cache-Control",
      transformation ? "private, max-age=3600" : "private, no-store"
    );

    return new NextResponse(body as any, { status: 200, headers });
  } catch (err: any) {
    if (err.message === "File not found in storage") {
      return new NextResponse("File not found in storage", { status: 404 });
    }
    return new NextResponse(`Storage error: ${err.message}`, { status: 500 });
  }
}
