// True only when the Supabase env vars are set on this deployment.
// Lets the shop run without Supabase (login / online payment switched off).
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
