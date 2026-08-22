import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { and, eq, ne } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { thanas, locationAreas, auditLogs } from "@/db/schema";
import { getSession } from "@/lib/auth";
import { getThanasWithAreas } from "@/lib/locations";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getSession();
  if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
  const data = await getThanasWithAreas(true);
  return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const body = (await request.json()) as {
      entity?: "thana" | "area";
      name_bn?: string;
      name_en?: string;
      sort_order?: number;
      thana_id?: number;
      adminVerified?: boolean;
    };

    const db = await getDb();
    const now = Date.now();

    if (body.entity === "thana") {
      const nameBn = (body.name_bn || "").trim();
      const nameEn = (body.name_en || "").trim();
      if (!nameBn || !nameEn) {
        return NextResponse.json(
          { error: "থানার বাংলা ও ইংরেজি নাম আবশ্যক" },
          { status: 400 }
        );
      }

      const existing = await db
        .select({ id: thanas.id })
        .from(thanas)
        .where(eq(thanas.name_bn, nameBn))
        .get();

      if (existing) {
        return NextResponse.json(
          { error: "এই নামের থানা ইতিমধ্যেই বিদ্যমান" },
          { status: 400 }
        );
      }

      const inserted = await db
        .insert(thanas)
        .values({
          name_bn: nameBn,
          name_en: nameEn,
          sort_order: Number(body.sort_order ?? 17),
          is_active: 1,
          created_at: now,
        })
        .returning()
        .get();

      await db.insert(auditLogs).values({
        id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
        user_id: session.user.id,
        action: "THANA_CREATE",
        record_type: "thanas",
        record_id: String(inserted?.id || ""),
        updated_value: JSON.stringify({ name_bn: nameBn, name_en: nameEn }),
        created_at: now,
        updated_at: now,
      });

      revalidatePath("/", "layout");
      return NextResponse.json({ success: true, thana: inserted });
    }

    if (body.entity === "area") {
      const thanaId = Number(body.thana_id);
      const nameBn = (body.name_bn || "").trim();
      const nameEn = (body.name_en || "").trim();

      if (!thanaId || !nameBn || !nameEn) {
        return NextResponse.json(
          { error: "থানা, এলাকার বাংলা ও ইংরেজি নাম আবশ্যক" },
          { status: 400 }
        );
      }

      // 1. Block duplicate inside the SAME Thana
      const sameThanaDup = await db
        .select({ id: locationAreas.id })
        .from(locationAreas)
        .where(and(eq(locationAreas.thana_id, thanaId), eq(locationAreas.name_bn, nameBn)))
        .get();

      if (sameThanaDup) {
        return NextResponse.json(
          { error: "এই থানায় এই এলাকাটি ইতিমধ্যেই যুক্ত আছে (একই থানায় ডুপ্লিকেট অনুমোদিত নয়)" },
          { status: 400 }
        );
      }

      // 2. Check duplicate across OTHER Thanas
      const otherThanaDups = await db
        .select({
          area_id: locationAreas.id,
          thana_name_bn: thanas.name_bn,
        })
        .from(locationAreas)
        .innerJoin(thanas, eq(locationAreas.thana_id, thanas.id))
        .where(and(ne(locationAreas.thana_id, thanaId), eq(locationAreas.name_bn, nameBn)))
        .all();

      let isVerifiedDuplicate = 0;
      if (otherThanaDups.length > 0) {
        if (!body.adminVerified) {
          const thanaNames = otherThanaDups.map((d) => d.thana_name_bn).join(", ");
          return NextResponse.json(
            {
              error: `"${nameBn}" এলাকাটি ইতিমধ্যেই ${thanaNames}-এ রয়েছে। একাধিক থানায় যুক্ত করতে প্রশাসনিক যাচাই নিশ্চিত করুন।`,
              requiresAdminVerification: true,
              existingThanas: otherThanaDups.map((d) => d.thana_name_bn),
            },
            { status: 409 }
          );
        }
        isVerifiedDuplicate = 1;
      }

      const inserted = await db
        .insert(locationAreas)
        .values({
          thana_id: thanaId,
          name_bn: nameBn,
          name_en: nameEn,
          is_verified_duplicate: isVerifiedDuplicate,
          is_active: 1,
          created_at: now,
        })
        .returning()
        .get();

      await db.insert(auditLogs).values({
        id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
        user_id: session.user.id,
        action: "LOCATION_AREA_CREATE",
        record_type: "location_areas",
        record_id: String(inserted?.id || ""),
        updated_value: JSON.stringify({ thana_id: thanaId, name_bn: nameBn, name_en: nameEn, is_verified_duplicate: isVerifiedDuplicate }),
        created_at: now,
        updated_at: now,
      });

      revalidatePath("/", "layout");
      return NextResponse.json({ success: true, area: inserted });
    }

    return NextResponse.json({ error: "Invalid entity" }, { status: 400 });
  } catch (err: any) {
    console.error("[POST /api/admin/locations] Error:", err);
    return NextResponse.json({ error: err?.message || "Failed to save" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session || session.user.role?.trim().toLowerCase() !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const body = (await request.json()) as {
      entity?: "thana" | "area";
      id?: number;
      name_bn?: string;
      name_en?: string;
      is_active?: number;
    };

    if (!body.id || !body.entity) {
      return NextResponse.json({ error: "entity and id required" }, { status: 400 });
    }

    const db = await getDb();
    if (body.entity === "thana") {
      const existing = await db.select().from(thanas).where(eq(thanas.id, body.id)).get();
      if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
      await db
        .update(thanas)
        .set({
          name_bn: body.name_bn !== undefined ? body.name_bn.trim() : existing.name_bn,
          name_en: body.name_en !== undefined ? body.name_en.trim() : existing.name_en,
          is_active: body.is_active !== undefined ? (body.is_active ? 1 : 0) : existing.is_active,
        })
        .where(eq(thanas.id, body.id));
    } else {
      const existing = await db.select().from(locationAreas).where(eq(locationAreas.id, body.id)).get();
      if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });
      await db
        .update(locationAreas)
        .set({
          name_bn: body.name_bn !== undefined ? body.name_bn.trim() : existing.name_bn,
          name_en: body.name_en !== undefined ? body.name_en.trim() : existing.name_en,
          is_active: body.is_active !== undefined ? (body.is_active ? 1 : 0) : existing.is_active,
        })
        .where(eq(locationAreas.id, body.id));
    }

    revalidatePath("/", "layout");
    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("[PATCH /api/admin/locations] Error:", err);
    return NextResponse.json({ error: err?.message || "Failed to update" }, { status: 500 });
  }
}
