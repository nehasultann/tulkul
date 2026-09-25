# Database & auth setup (Neon)

The site uses **Neon** (serverless Postgres) for data and a **self-hosted phone-OTP
login** — there is no third-party auth service. Everything below is one-time setup.

## 1. Create the Neon database

1. Sign up at <https://neon.tech> (free tier is fine) and create a project.
   Pick the **AWS ap-south-1 (Mumbai)** region for the lowest latency from India.
2. In the project's **Connection Details**, copy the **Pooled connection** URI.
   It looks like:
   ```
   postgresql://user:password@ep-xxx-pooler.ap-south-1.aws.neon.tech/neondb?sslmode=require
   ```
   Use the *pooled* one — serverless functions open many short-lived connections.
3. Paste it into `.env.local` as `DATABASE_URL`.

## 2. Create the tables

In the Neon dashboard open **SQL Editor**, paste the whole contents of
[`db/schema.sql`](db/schema.sql), and run it. It is safe to re-run — every
statement uses `if not exists`.

## 3. Generate the auth secret

This pepper is mixed into every OTP and session-token hash. Generate one:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Put it in `.env.local` as `AUTH_SECRET`.

> Changing `AUTH_SECRET` later invalidates all existing sessions and pending
> OTP codes. That is a fine way to force-log-out everyone, but don't do it casually.

## 4. SMS delivery

**In development you can skip this.** With `SMS_PROVIDER` blank, OTP codes are
printed to the terminal running `npm run dev`, so you can test the whole login
flow without spending anything.

For real delivery set `SMS_PROVIDER` to `twilio` or `msg91` and fill in that
provider's keys. In production a missing provider throws rather than silently
failing to send.

- **MSG91** is usually the better choice for India — cheaper, and it handles
  DLT registration, which is mandatory for sending SMS to Indian numbers.
- **Twilio** is simpler to start with but needs its own DLT setup for India.

## 5. Razorpay

From the Razorpay dashboard → **Settings → API Keys**, generate keys and set
`RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET`. Test-mode keys work end to end with
Razorpay's [test cards](https://razorpay.com/docs/payments/payments/test-card-upi-details/).

---

## How the login works

| Step | Endpoint | What happens |
|---|---|---|
| 1 | `POST /api/auth/send-otp` | Validates the number, rate-limits, generates a 6-digit code, stores **only its hash**, sends the SMS |
| 2 | `POST /api/auth/verify-otp` | Checks the hash in constant time, creates the user if new, issues a session |
| 3 | `GET /api/auth/me` | Returns the signed-in user, or `null` |
| 4 | `POST /api/auth/logout` | Deletes the session server-side and clears the cookie |

Security properties worth knowing:

- OTP codes and session tokens are **hashed with a server-side pepper** before
  storage, so a database leak yields nothing replayable.
- Codes expire after **5 minutes**, allow **5 attempts**, and are burned on use.
- Sending is throttled to a **45-second cooldown** and **5 codes per hour** per
  number, which caps both SMS spend and brute-force attempts.
- Session cookies are `httpOnly`, `sameSite=lax`, and `secure` in production.
- Cart totals are **always re-priced server-side** from `src/lib/products.ts`;
  prices from the browser are ignored.
- Razorpay payments are only marked paid after the **HMAC signature** verifies.

## Housekeeping

Expired rows are harmless but accumulate. Optionally run this occasionally in
the Neon SQL editor:

```sql
delete from otp_codes where expires_at < now() - interval '1 day';
delete from sessions  where expires_at < now();
```
