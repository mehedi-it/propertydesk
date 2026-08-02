import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { fetchAuthenticatedImage } from "@/lib/cloudinary";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  // Hard Rule: Admin-only access. Non-admins or unauthenticated users must never access images.
  const session = await getSession();
  if (!session || session.user.role !== "admin" || session.user.account_status !== "approved") {
    return new NextResponse("Forbidden: Admin access required", { status: 403 });
  }

  const { key } = await params;
  if (!key) {
    return new NextResponse("Missing key", { status: 400 });
  }

  try {
    const publicId = decodeURIComponent(key);
    const searchParams = request.nextUrl.searchParams;
    const width = searchParams.get("w");
    const transformation = width ? `c_limit,w_${width},q_auto,f_auto` : undefined;

    const { body, contentType } = await fetchAuthenticatedImage(publicId, transformation);

    const headers = new Headers();
    headers.set("Content-Type", contentType);
    if (width) {
      headers.set("Cache-Control", "private, max-age=3600");
    } else {
      headers.set("Cache-Control", "private, no-store");
    }

    return new NextResponse(body as any, {
      status: 200,
      headers,
    });
  } catch (err: any) {
    if (err.message === "Image storage is not configured") {
      return new NextResponse("Image storage is not configured", { status: 503 });
    }
    if (err.message === "File not found in storage") {
      return new NextResponse("File not found in storage", { status: 404 });
    }
    return new NextResponse(`Storage error: ${err.message}`, { status: 500 });
  }
}
