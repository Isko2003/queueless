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

export async function fetchAvailableSlots(
  serviceId: string,
  date: string,
  excludeAppointmentId?: string,
): Promise<TimeSlot[]> {
  const { data, error } = await supabase.rpc('get_available_slots', {
    p_service_id: serviceId,
    p_date: date,
    p_exclude_appointment_id: excludeAppointmentId,
  })
  if (error) throw error
  return data.map((row) => ({ startsAt: row.starts_at, endsAt: row.ends_at }))
}

export async function rescheduleAppointment({ id, startsAt }: { id: string; startsAt: string }) {
  const { error } = await supabase.rpc('reschedule_appointment', {
    p_appointment_id: id,
    p_starts_at: startsAt,
  })
  if (error) throw error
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
  business: { name: string; slug: string; timezone: string; cancellationNoticeHours: number } | null
  serviceId: string
  updatedAt: string
  statusReason: string | null
}

const APPOINTMENT_SELECT =
  'id, status, starts_at, ends_at, total_price, businesses ( name, slug, timezone, cancellation_notice_hours ), services ( name ), service_id, updated_at, status_reason'

interface AppointmentRow {
  id: string
  status: Appointment['status']
  starts_at: string
  ends_at: string
  total_price: number
  businesses: {
    name: string
    slug: string
    timezone: string
    cancellation_notice_hours: number
  } | null
  services: { name: string } | null
  service_id: string
  updated_at: string
  status_reason: string | null
}

function toAppointment(row: AppointmentRow): Appointment {
  const business = row.businesses
  return {
    id: row.id,
    status: row.status,
    startsAt: row.starts_at,
    durationMinutes: (Date.parse(row.ends_at) - Date.parse(row.starts_at)) / 60_000,
    totalPrice: Number(row.total_price),
    serviceName: row.services?.name ?? null,
    business: business && {
      name: business.name,
      slug: business.slug,
      timezone: business.timezone,
      cancellationNoticeHours: business.cancellation_notice_hours,
    },
    serviceId: row.service_id,
    updatedAt: row.updated_at,
    statusReason: row.status_reason,
  }
}

export async function fetchAppointment(id: string): Promise<Appointment | null> {
  const { data, error } = await supabase
    .from('appointments')
    .select(APPOINTMENT_SELECT)
    .eq('id', id)
    .maybeSingle()
  if (error?.code === '22P02') return null
  if (error) throw error
  return data ? toAppointment(data) : null
}

export async function fetchMyAppointments(customerId: string): Promise<Appointment[]> {
  const { data, error } = await supabase
    .from('appointments')
    .select(APPOINTMENT_SELECT)
    .eq('customer_id', customerId)
    .order('starts_at', { ascending: false })
    .limit(200)
  if (error) throw error
  return data.map(toAppointment)
}

export async function cancelAppointment(id: string): Promise<void> {
  const { error } = await supabase.rpc('cancel_appointment', { p_appointment_id: id })
  if (error) throw error
}
