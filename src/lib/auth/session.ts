import "server-only";

import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { sql } from "@/lib/db";
import { hashSecret } from "@/lib/auth/crypto";

export const SESSION_COOKIE = "tulkul_session";
const SESSION_DAYS = 30;

export type SessionUser = {
  id: string;
  phone: string;
  name: string | null;
};

/** Issue a new session for a user and set the cookie. */
export async function createSession(userId: string): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 864e5);

  await sql`
    insert into sessions (user_id, token_hash, expires_at)
    values (${userId}, ${hashSecret(token)}, ${expiresAt.toISOString()})
  `;

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/** Resolve the signed-in user from the session cookie, or null. */
export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const rows = (await sql`
    select u.id, u.phone, u.name
    from sessions s
    join users u on u.id = s.user_id
    where s.token_hash = ${hashSecret(token)}
      and s.expires_at > now()
    limit 1
  `) as SessionUser[];

  return rows[0] ?? null;
}

/** Delete the current session both server-side and in the browser. */
export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    await sql`delete from sessions where token_hash = ${hashSecret(token)}`;
  }
  cookieStore.delete(SESSION_COOKIE);
}
