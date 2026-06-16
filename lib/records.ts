import { supabase, supabaseConfigured } from './supabase'

// One row of the "second brain". The whole app reads this single table.
export type Rec = {
  id: number
  title: string
  status: string
  amount: number
  category: string | null
  due_date: string | null
  notes: string | null
  created_at: string
}

// Every tab calls this, then filters in its own way.
export async function getRecords(): Promise<Rec[]> {
  // Before Supabase is wired (placeholder env), skip the fetch entirely — a bad
  // or unreachable URL otherwise hangs ~7s per request before failing. The
  // ConnStatus banner tells the user to add their keys. (Found in the live run.)
  if (!supabaseConfigured) return []
  const { data, error } = await supabase
    .from('records')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) console.warn('[GLCC] could not read records:', error.message)
  return (data ?? []) as Rec[]
}

export const rm = (n: number) => 'RM ' + Number(n || 0).toLocaleString('en-MY')

// Status buckets (free text, so we group loosely).
export const STILL_OPEN = ['open', 'new', 'contacted', 'pending']
export const CLOSED = ['won', 'done', 'paid', 'lost']
export const todayISO = () => new Date().toISOString().slice(0, 10)
