import { supabase, supabaseConfigured } from '@/lib/supabase'

// Loud, friendly banner that tells a beginner WHICH layer is wrong — so a key
// problem doesn't look like an empty database. Server component (safe).
export default async function ConnStatus() {
  if (!supabaseConfigured) {
    return (
      <div className="banner">
        ⚠️ Supabase not connected — add <code>SUPABASE_URL</code> and{' '}
        <code>SUPABASE_SERVICE_ROLE_KEY</code> to your <code>.env</code> (the O &amp; E steps), then refresh.
      </div>
    )
  }
  const { error } = await supabase.from('records').select('id').limit(1)
  if (error) {
    return (
      <div className="banner">
        ⚠️ Supabase rejected the request: <b>{error.message}</b>. Make sure you used the{' '}
        <code>service_role</code> key (not <code>publishable</code>/<code>anon</code>) and that you ran{' '}
        <code>supabase/schema.sql</code>.
      </div>
    )
  }
  return null
}
