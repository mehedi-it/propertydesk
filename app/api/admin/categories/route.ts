import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { categories, auditLogs } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getCategoryTree } from "@/lib/categories";
import { bumpCacheVersion } from "@/lib/cache";

export const dynamic = "force-dynamic";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
  const tree = await getCategoryTree(true);
  return NextResponse.json({ categories: tree }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const body = (await request.json()) as {
      id?: string;
      parent_id?: string | null;
      name_bn?: string;
      name_en?: string;
      description?: string;
      icon?: string;
      sort_order?: number;
      is_active?: number;
    };

    const nameBn = (body.name_bn || "").trim();
    const nameEn = (body.name_en || "").trim();
    if (!nameBn || !nameEn) {
      return NextResponse.json(
        { error: "বাংলা এবং ইংরেজি উভয় নাম আবশ্যক (Bangla and English names required)" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const now = Date.now();
    const rawId = body.id ? slugify(body.id) : slugify(nameEn) || `cat-${now}`;
    const id = rawId.slice(0, 64);

    const existing = await db.select({ id: categories.id }).from(categories).where(eq(categories.id, id)).get();
    const finalId = existing ? `${id}-${Math.random().toString(36).substring(2, 6)}` : id;

    await db.insert(categories).values({
      id: finalId,
      parent_id: body.parent_id ? body.parent_id.trim() : null,
      name_bn: nameBn,
      name_en: nameEn,
      description: body.description?.trim() || null,
      icon: body.icon?.trim() || "category",
      sort_order: Number(body.sort_order ?? 10),
      is_active: body.is_active === 0 ? 0 : 1,
      created_at: now,
      updated_at: now,
    });

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: session.user.id,
      action: "CATEGORY_CREATE",
      record_type: "categories",
      record_id: finalId,
      updated_value: JSON.stringify({ id: finalId, parent_id: body.parent_id || null, name_bn: nameBn, name_en: nameEn }),
      created_at: now,
      updated_at: now,
    });

    bumpCacheVersion();
    revalidatePath("/", "layout");

    return NextResponse.json({ success: true, id: finalId });
  } catch (err: any) {
    console.error("[POST /api/admin/categories] Error:", err);
    return NextResponse.json({ error: err?.message || "Failed to create category" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const body = (await request.json()) as {
      id?: string;
      parent_id?: string | null;
      name_bn?: string;
      name_en?: string;
      description?: string;
      icon?: string;
      sort_order?: number;
      is_active?: number;
    };

    if (!body.id) {
      return NextResponse.json({ error: "Category ID is required" }, { status: 400 });
    }

    const db = await getDb();
    const existing = await db
      .select()
      .from(categories)
      .where(and(eq(categories.id, body.id), isNull(categories.deleted_at)))
      .get();

    if (!existing) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    const now = Date.now();
    await db
      .update(categories)
      .set({
        parent_id: body.parent_id !== undefined ? (body.parent_id || null) : existing.parent_id,
        name_bn: body.name_bn !== undefined ? body.name_bn.trim() : existing.name_bn,
        name_en: body.name_en !== undefined ? body.name_en.trim() : existing.name_en,
        description: body.description !== undefined ? body.description.trim() : existing.description,
        icon: body.icon !== undefined ? body.icon.trim() : existing.icon,
        sort_order: body.sort_order !== undefined ? Number(body.sort_order) : existing.sort_order,
        is_active: body.is_active !== undefined ? (body.is_active ? 1 : 0) : existing.is_active,
        updated_at: now,
      })
      .where(eq(categories.id, body.id));

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: session.user.id,
      action: "CATEGORY_UPDATE",
      record_type: "categories",
      record_id: body.id,
      updated_value: JSON.stringify(body),
      created_at: now,
      updated_at: now,
    });

    bumpCacheVersion();
    revalidatePath("/", "layout");

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("[PATCH /api/admin/categories] Error:", err);
    return NextResponse.json({ error: err?.message || "Failed to update category" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const id = request.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Category ID is required" }, { status: 400 });
    }

    const db = await getDb();
    const now = Date.now();
    await db
      .update(categories)
      .set({ deleted_at: now, is_active: 0, updated_at: now })
      .where(eq(categories.id, id));

    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: session.user.id,
      action: "CATEGORY_DELETE",
      record_type: "categories",
      record_id: id,
      created_at: now,
      updated_at: now,
    });

    bumpCacheVersion();
    revalidatePath("/", "layout");

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("[DELETE /api/admin/categories] Error:", err);
    return NextResponse.json({ error: err?.message || "Failed to delete category" }, { status: 500 });
  }
}
