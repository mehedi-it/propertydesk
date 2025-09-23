import { drizzle, type DrizzleD1Database } from "drizzle-orm/d1";
import * as schema from "@/db/schema";
import { getDB } from "@/lib/cf";

export type DbClient = DrizzleD1Database<typeof schema>;

/**
 * Returns a Drizzle client instance wrapping Cloudflare D1.
 * Relies on lib/cf.ts getDB() binding.
 */
export async function getDb(): Promise<DbClient> {
  const d1 = await getDB();
  return drizzle(d1, { schema });
}

export { schema };

