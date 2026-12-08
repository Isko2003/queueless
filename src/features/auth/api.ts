import type { Profile } from '@/features/auth/types'
import { supabase } from '@/lib/supabase'

export async function fetchProfile(userId: string): Promise<Profile> {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).single()
  if (error) throw error
  return data
}
