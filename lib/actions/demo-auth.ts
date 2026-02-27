"use server";

import { redirect } from "next/navigation";
import { and, eq, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { auditLogs, users } from "@/db/schema";
import { createSession, type Role } from "@/lib/auth";

const DEMO_USER_IDS: Record<Role, string> = {
  admin: "usr_admin_master",
  buyer: "usr_buyer_1",
  seller: "usr_seller_1",
  agent: "usr_agent_epic",
  developer: "usr_dev_1",
};

/**
 * One-click demo authentication for recruiters and evaluators.
 * Authenticates into the selected demo role and redirects to its dashboard.
 */
export async function demoLoginAction(role: Role): Promise<{ error?: string }> {
  if (!DEMO_USER_IDS[role]) {
    return { error: "Invalid demo role selected." };
  }

  const db = await getDb();
  let user = await db
    .select()
    .from(users)
    .where(and(eq(users.id, DEMO_USER_IDS[role]), isNull(users.deleted_at)))
    .get();

  if (!user) {
    user = await db
      .select()
      .from(users)
      .where(
        and(
          eq(users.role, role),
          eq(users.account_status, "approved"),
          isNull(users.deleted_at)
        )
      )
      .get();
  }

  if (!user) {
    return { error: `Demo account for role "${role}" is not seeded yet.` };
  }

  await createSession(user.id);

  try {
    const now = Date.now();
    await db.insert(auditLogs).values({
      id: `aud_${now}_${Math.random().toString(36).substring(2, 7)}`,
      user_id: user.id,
      action: "demo_login",
      record_type: "session",
      record_id: user.id,
      updated_value: JSON.stringify({ role: user.role, demo: true }),
      created_at: now,
      updated_at: now,
    });
  } catch {
    // Non-blocking audit log
  }

  redirect(`/${role}`);
}
