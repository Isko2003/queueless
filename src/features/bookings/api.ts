import { supabase } from '@/lib/supabase'
import type { Database } from '@/types/database.types'

export interface TimeSlot {
  startsAt: string
  endsAt: string
}

export interface NewAppointment {
  serviceId: string
  startsAt: string
  notes: string
}

export async function fetchAvailableSlots(serviceId: string, date: string): Promise<TimeSlot[]> {
  const { data, error } = await supabase.rpc('get_available_slots', {
    p_service_id: serviceId,
    p_date: date,
  })
  if (error) throw error
  return data.map((row) => ({ startsAt: row.starts_at, endsAt: row.ends_at }))
}

export async function createAppointment({ serviceId, startsAt, notes }: NewAppointment) {
  const { data, error } = await supabase.rpc('create_appointment', {
    p_service_id: serviceId,
    p_starts_at: startsAt,
    p_notes: notes.trim() || undefined,
  })
  if (error) throw error
  return data
}

export interface Appointment {
  id: string
  status: Database['public']['Enums']['appointment_status']
  startsAt: string
  durationMinutes: number
  totalPrice: number
  serviceName: string | null
  business: { name: string; slug: string; timezone: string } | null
}

export async function fetchAppointment(id: string): Promise<Appointment | null> {
  const { data, error } = await supabase
    .from('appointments')
    .select(
      'id, status, starts_at, ends_at, total_price, businesses ( name, slug, timezone ), services ( name )',
    )
    .eq('id', id)
    .maybeSingle()
  if (error?.code === '22P02') return null
  if (error) throw error
  if (!data) return null
  return {
    id: data.id,
    status: data.status,
    startsAt: data.starts_at,
    durationMinutes: Date.parse(data.ends_at) - Date.parse(data.starts_at),
    totalPrice: Number(data.total_price),
    serviceName: data.services?.name ?? null,
    business: data.businesses,
  }
}
