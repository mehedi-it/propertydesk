"use server";

import { revalidatePath } from "next/cache";
import { eq, and, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { notifications } from "@/db/schema";
import { getSession } from "@/lib/auth";

export async function markNotificationReadAction(notificationId: string): Promise<void> {
  const session = await getSession();
  if (!session) {
    throw new Error("লগইন আবশ্যক");
  }

  const db = await getDb();
  const now = Date.now();

  await db
    .update(notifications)
    .set({
      read_at: now,
      updated_at: now,
    })
    .where(
      and(
        eq(notifications.id, notificationId),
        eq(notifications.user_id, session.user.id)
      )
    );

  revalidatePath(`/${session.user.role}/notifications`);
}

export async function markAllNotificationsReadAction(): Promise<void> {
  const session = await getSession();
  if (!session) {
    throw new Error("লগইন আবশ্যক");
  }

  const db = await getDb();
  const now = Date.now();

  await db
    .update(notifications)
    .set({
      read_at: now,
      updated_at: now,
    })
    .where(
      and(
        eq(notifications.user_id, session.user.id),
        isNull(notifications.read_at)
      )
    );

  revalidatePath(`/${session.user.role}/notifications`);
}

