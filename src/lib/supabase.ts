import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://tlyojyjmtejawkhlidqx.supabase.co'
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || 'sb_publishable_v0zUCKUJWTyMJIvhnHGdPQ_e-LXS64X'

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
})

// Each saved name has its own session, separate from any pre-existing school account.
const clients = new Map<string, typeof supabase>()

export function pupilClient(key: string) {
  const existing = clients.get(key)
  if (existing) return existing
  const client = createClient(supabaseUrl, supabaseKey, {
    auth: { storageKey: 'shkolo-pupil-' + key, autoRefreshToken: false, detectSessionInUrl: false },
  })
  clients.set(key, client)
  return client
}
