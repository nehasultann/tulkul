import { createHash, timingSafeEqual } from "node:crypto";

const secret = process.env.AUTH_SECRET;

if (!secret) {
  throw new Error("AUTH_SECRET is not set — see .env.local");
}

/**
 * Hash a secret (OTP code or session token) with a server-side pepper.
 * Only hashes are persisted, so a database leak yields nothing replayable.
 */
export function hashSecret(value: string): string {
  return createHash("sha256").update(`${value}${secret}`).digest("hex");
}

/** Compare two hex digests without leaking timing information. */
export function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "hex");
  const bufB = Buffer.from(b, "hex");
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}
