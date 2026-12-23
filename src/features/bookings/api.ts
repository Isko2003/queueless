import { supabase } from '@/lib/supabase'

export interface TimeSlot {
  startsAt: string
  endsAt: string
}

export async function fetchAvailableSlots(serviceId: string, date: string): Promise<TimeSlot[]> {
  const { data, error } = await supabase.rpc('get_available_slots', {
    p_service_id: serviceId,
    p_date: date,
  })
  if (error) throw error
  return data.map((row) => ({ startsAt: row.starts_at, endsAt: row.ends_at }))
}
