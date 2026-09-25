/** Normalise a 10-digit Indian mobile number to E.164, or null if invalid. */
export function normalisePhone(input: unknown): string | null {
  if (typeof input !== "string") return null;

  const digits = input.replace(/\D/g, "");
  // Accept 10 digits, or 12 digits already prefixed with the 91 country code.
  const local = digits.length === 12 && digits.startsWith("91")
    ? digits.slice(2)
    : digits;

  // Indian mobile numbers are 10 digits starting 6-9.
  if (!/^[6-9]\d{9}$/.test(local)) return null;

  return `+91${local}`;
}
