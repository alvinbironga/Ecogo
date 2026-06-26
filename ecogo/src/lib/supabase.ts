import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

if (!supabaseUrl || !supabaseAnonKey) {
  // We don't throw here — throwing would take down the whole app with a blank
  // screen. Instead, queries.ts checks `isSupabaseConfigured` and surfaces a
  // friendly "not configured" state in the UI. This matters most right after
  // cloning the repo, before a .env file has been created.
  console.warn(
    '[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are not set. ' +
      'Copy .env.example to .env and fill in your Supabase project credentials.'
  )
}

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase = createClient(
  supabaseUrl ?? 'https://placeholder.supabase.co',
  supabaseAnonKey ?? 'placeholder-anon-key'
)

// Public URL helper for files stored in the "product-images" Storage bucket.
export function storageUrl(path: string): string {
  if (!supabaseUrl) return path
  return `${supabaseUrl}/storage/v1/object/public/product-images/${path}`
}
