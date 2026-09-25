import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";
import { hashSecret } from "@/lib/auth/crypto";
import { normalisePhone } from "@/lib/auth/phone";
import { sendOtpSms } from "@/lib/sms";

const CODE_TTL_MINUTES = 5;
const RESEND_COOLDOWN_SECONDS = 45;
const MAX_SENDS_PER_HOUR = 5;

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const phone = normalisePhone(body?.phone);

  if (!phone) {
    return NextResponse.json(
      { error: "Enter a valid 10-digit mobile number" },
      { status: 400 }
    );
  }

  // Throttle: both a short cooldown between sends and an hourly cap, so this
  // endpoint can't be used to run up SMS costs or spam a number.
  const [recent] = (await sql`
    select
      count(*) filter (where created_at > now() - interval '1 hour') as last_hour,
      max(created_at) as last_sent
    from otp_codes
    where phone = ${phone}
  `) as { last_hour: number; last_sent: string | null }[];

  if (recent?.last_sent) {
    const secondsSince = (Date.now() - new Date(recent.last_sent).getTime()) / 1000;
    if (secondsSince < RESEND_COOLDOWN_SECONDS) {
      return NextResponse.json(
        {
          error: `Please wait ${Math.ceil(
            RESEND_COOLDOWN_SECONDS - secondsSince
          )}s before requesting another code`,
        },
        { status: 429 }
      );
    }
  }

  if (Number(recent?.last_hour ?? 0) >= MAX_SENDS_PER_HOUR) {
    return NextResponse.json(
      { error: "Too many codes requested. Try again in an hour." },
      { status: 429 }
    );
  }

  // randomInt is cryptographically secure and unbiased, unlike Math.random.
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  const expiresAt = new Date(Date.now() + CODE_TTL_MINUTES * 60_000);

  // Retire any outstanding codes so only the newest one can be used.
  await sql`
    update otp_codes set consumed_at = now()
    where phone = ${phone} and consumed_at is null
  `;

  await sql`
    insert into otp_codes (phone, code_hash, expires_at)
    values (${phone}, ${hashSecret(code)}, ${expiresAt.toISOString()})
  `;

  try {
    await sendOtpSms(phone, code);
  } catch (err) {
    console.error("OTP send failed:", err);
    return NextResponse.json(
      { error: "Could not send the code. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
