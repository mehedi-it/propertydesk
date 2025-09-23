import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq, and, gt, isNull } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { users, sessions, type User } from "@/db/schema";
import { generateSessionToken, hashToken } from "@/lib/crypto";

export const SESSION_COOKIE_NAME = "propertydesk_session";
// 7 days session lifetime
const SESSION_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

export interface SessionContext {
  user: User;
  session: {
    id: string;
    expires_at: number;
  };
}

/**
 * Creates a new session record in D1, hashes the token for storage,
 * and sets an httpOnly, sameSite=lax cookie with the raw token.
 */
export async function createSession(userId: string): Promise<string> {
  const db = await getDb();
  const rawToken = generateSessionToken();
  const tokenHash = await hashToken(rawToken);
  const expiresAt = Date.now() + SESSION_MAX_AGE_MS;
  const sessionId = `ses_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  await db.insert(sessions).values({
    id: sessionId,
    user_id: userId,
    token_hash: tokenHash,
    expires_at: expiresAt,
    created_at: Date.now(),
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: Math.floor(SESSION_MAX_AGE_MS / 1000),
  });

  return rawToken;
}

/**
 * Retrieves the currently logged-in user and session from D1 via session cookie.
 * Returns null if not authenticated or expired. Memoized per-request with React cache().
 */
export const getSession = cache(async (): Promise<SessionContext | null> => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) {
      return null;
    }

    const tokenHash = await hashToken(token);
    const db = await getDb();
    const now = Date.now();

    const result = await db
      .select({
        session: {
          id: sessions.id,
          expires_at: sessions.expires_at,
        },
        user: users,
      })
      .from(sessions)
      .innerJoin(users, eq(sessions.user_id, users.id))
      .where(
        and(
          eq(sessions.token_hash, tokenHash),
          gt(sessions.expires_at, now),
          isNull(users.deleted_at)
        )
      )
      .get();

    if (!result) {
      return null;
    }

    return result;
  } catch (err: any) {
    if (err?.digest?.includes?.("DYNAMIC_SERVER_USAGE") || err?.digest?.includes?.("NEXT_REDIRECT")) {
      throw err;
    }
    console.error("[getSession] Error reading session:", err);
    return null;
  }
});

/**
 * Destroys the current session in D1 and deletes the session cookie.
 */
export async function destroySession(): Promise<void> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (token) {
      const tokenHash = await hashToken(token);
      const db = await getDb();
      await db.delete(sessions).where(eq(sessions.token_hash, tokenHash));
    }
    cookieStore.delete(SESSION_COOKIE_NAME);
  } catch (err) {
    console.error("[destroySession] Error deleting session:", err);
  }
}

/**
 * Server-side layout guard ensuring the user is authenticated, approved, and has the required role.
 * Redirects to /login or /ui-states/access-denied if checks fail.
 *
 * DO NOT USE MIDDLEWARE OR PROXY.TS.
 */
export type Role = "admin" | "buyer" | "seller" | "agent" | "developer";

export async function requireRole(
  role: Role | Role[]
): Promise<User> {
  const auth = await getSession();
  if (!auth) {
    redirect("/login");
  }

  const { user } = auth;

  // Pending, suspended, or rejected users cannot access role dashboards
  if (user.account_status !== "approved") {
    redirect("/account-status");
  }

  const allowedRoles = Array.isArray(role) ? role : [role];

  // Enforce strict role isolation on every dashboard layout/page
  if (!allowedRoles.includes(user.role as Role)) {
    redirect("/ui-states/access-denied");
  }

  return user;
}

/**
 * Standard error message for restricted actions on temporary demo accounts.
 */
export const DEMO_READONLY_ERROR =
  "ডেমো অ্যাকাউন্ট: শুধুমাত্র দেখার জন্য অনুমতি রয়েছে (demo account: read-only)";

/**
 * Checks if a user has the demo account flag.
 */
export function isDemoUser(user?: { is_demo?: number | boolean | null } | null): boolean {
  if (!user) return false;
  return user.is_demo === 1 || user.is_demo === true;
}

/**
 * Asserts that the authenticated user is not a demo account.
 * Throws standard DEMO_READONLY_ERROR if the user is a demo account.
 */
export function assertNotDemo(user?: { is_demo?: number | boolean | null } | null): void {
  if (isDemoUser(user)) {
    throw new Error(DEMO_READONLY_ERROR);
  }
}

