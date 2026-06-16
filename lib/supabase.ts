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

export const supabase = createClient(url, key, {
  auth: { persistSession: false },
  // Cap every request at 4s so a wrong/unreachable SUPABASE_URL fails fast
  // instead of hanging ~7s per page (found in the live participant run).
  global: { fetch: (input: RequestInfo | URL, init?: RequestInit) => fetch(input, { ...init, signal: AbortSignal.timeout(4000) }) },
})

// "Configured" = REAL values present. We also treat the .env.example
// placeholders as NOT configured — so a participant who runs `npm run dev` right
// after `cp .env.example .env` (before filling Supabase) sees the connect banner
// INSTANTLY, instead of a ~7s-per-page hang on the unreachable placeholder URL.
// (Found in the live run; the first fix missed this because a placeholder still
//  reads as "present".)
export const supabaseConfigured = Boolean(
  process.env.SUPABASE_URL &&
  process.env.SUPABASE_SERVICE_ROLE_KEY &&
  !/YOUR-PROJECT|placeholder/i.test(process.env.SUPABASE_URL) &&
  !/placeholder/i.test(process.env.SUPABASE_SERVICE_ROLE_KEY),
)
