import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set — see .env.local");
}

// Tagged-template queries are parameterised by the driver, so interpolated
// values are never concatenated into the SQL string.
export const sql = neon(process.env.DATABASE_URL);
