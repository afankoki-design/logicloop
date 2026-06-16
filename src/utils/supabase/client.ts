import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  // We use placeholder values here to prevent crashes if environment variables are missing during initial deployment.
  // The USER must provide actual Supabase keys in .env.local for functionality.
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-project.supabase.co'
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'

  return createBrowserClient(
    supabaseUrl,
    supabaseAnonKey
  )
}
