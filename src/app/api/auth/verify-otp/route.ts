import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { hashSecret, safeEqualHex } from "@/lib/auth/crypto";
import { normalisePhone } from "@/lib/auth/phone";
import { createSession } from "@/lib/auth/session";

const MAX_ATTEMPTS = 5;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const phone = normalisePhone(body?.phone);
  const code = typeof body?.code === "string" ? body.code.trim() : "";

  if (!phone || !/^\d{6}$/.test(code)) {
    return NextResponse.json({ error: "Invalid code" }, { status: 400 });
  }

  const [record] = (await sql`
    select id, code_hash, attempts, expires_at
    from otp_codes
    where phone = ${phone} and consumed_at is null
    order by created_at desc
    limit 1
  `) as {
    id: string;
    code_hash: string;
    attempts: number;
    expires_at: string;
  }[];

  if (!record) {
    return NextResponse.json(
      { error: "No active code — request a new one" },
      { status: 400 }
    );
  }

  if (new Date(record.expires_at).getTime() < Date.now()) {
    return NextResponse.json(
      { error: "That code has expired — request a new one" },
      { status: 400 }
    );
  }

  if (record.attempts >= MAX_ATTEMPTS) {
    await sql`update otp_codes set consumed_at = now() where id = ${record.id}`;
    return NextResponse.json(
      { error: "Too many incorrect attempts — request a new code" },
      { status: 429 }
    );
  }

  if (!safeEqualHex(hashSecret(code), record.code_hash)) {
    await sql`update otp_codes set attempts = attempts + 1 where id = ${record.id}`;
    const left = MAX_ATTEMPTS - (record.attempts + 1);
    return NextResponse.json(
      {
        error:
          left > 0
            ? `Incorrect code — ${left} attempt${left === 1 ? "" : "s"} left`
            : "Too many incorrect attempts — request a new code",
      },
      { status: 400 }
    );
  }

  // Correct: burn the code so it cannot be replayed.
  await sql`update otp_codes set consumed_at = now() where id = ${record.id}`;

  const [user] = (await sql`
    insert into users (phone) values (${phone})
    on conflict (phone) do update set phone = excluded.phone
    returning id, phone, name
  `) as { id: string; phone: string; name: string | null }[];

  await createSession(user.id);

  return NextResponse.json({ user });
}
