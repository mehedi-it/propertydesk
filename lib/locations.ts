import { asc, eq } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { thanas, locationAreas } from "@/db/schema";

export interface ThanaItem {
  id: number;
  name_bn: string;
  name_en: string;
  sort_order: number;
  is_active: number;
}

export interface LocationAreaItem {
  id: number;
  thana_id: number;
  name_bn: string;
  name_en: string;
  is_verified_duplicate: number;
  is_active: number;
}

export async function getThanasWithAreas(includeInactive = false): Promise<{
  thanas: ThanaItem[];
  areas: LocationAreaItem[];
}> {
  try {
    const db = await getDb();
    const [thanaRows, areaRows] = await Promise.all([
      includeInactive
        ? db.select().from(thanas).orderBy(asc(thanas.sort_order), asc(thanas.id)).all()
        : db
            .select()
            .from(thanas)
            .where(eq(thanas.is_active, 1))
            .orderBy(asc(thanas.sort_order), asc(thanas.id))
            .all(),
      includeInactive
        ? db.select().from(locationAreas).orderBy(asc(locationAreas.id)).all()
        : db
            .select()
            .from(locationAreas)
            .where(eq(locationAreas.is_active, 1))
            .orderBy(asc(locationAreas.id))
            .all(),
    ]);

    return {
      thanas: thanaRows,
      areas: areaRows,
    };
  } catch (err) {
    console.warn("[getThanasWithAreas] Failed to load locations:", err);
    return { thanas: [], areas: [] };
  }
}
