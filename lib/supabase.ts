import { createClient } from '@supabase/supabase-js'

// Server-only Supabase client.
//
// We use the service_role key, which bypasses all security rules — so this file
// must NEVER be imported into a "use client" component. Keep it server-side.
//
// The `?? 'placeholder'` fallbacks let the app build and `npm run dev` start
// even before you've added your real keys in the O/E steps. Until then, queries
// just return nothing (you'll see an empty state), instead of a scary crash.
const url = process.env.SUPABASE_URL ?? 'https://placeholder.supabase.co'
const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'placeholder-key'

if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.warn('[GLCC] SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY not set yet — add them to .env (the O & E steps).')
}

export const supabase = createClient(url, key, { auth: { persistSession: false } })

// True only when BOTH real env vars are present — used to show a "connect me"
// banner instead of a confusingly-empty dashboard.
export const supabaseConfigured = Boolean(
  process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
)
