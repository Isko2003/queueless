import { supabase } from '@/lib/supabase'
import type { Appointment } from '../bookings/api'
import type { OwnerAction } from './booking-actions'

export async function fetchBusinessBookings(businessId: string) {
  const { data, error } = await supabase
    .from('appointments')
    .select(
      'id, status, starts_at, total_price, customer_notes, services ( name ), profiles ( full_name, phone, email )',
    )
    .eq('business_id', businessId)
    .order('starts_at', { ascending: false })
    .limit(200)
  if (error) throw error
  return data.map((row) => ({
    id: row.id,
    status: row.status as Appointment['status'],
    startsAt: row.starts_at,
    totalPrice: Number(row.total_price),
    notes: row.customer_notes,
    serviceName: row.services?.name ?? 'Service',
    customerName: row.profiles?.full_name || 'Customer',
    contact: [row.profiles?.phone, row.profiles?.email].filter(Boolean).join(' · '),
  }))
}

export type OwnerBooking = Awaited<ReturnType<typeof fetchBusinessBookings>>[number]

export async function setAppointmentStatus(input: {
  id: string
  status: OwnerAction
  reason: string
}) {
  const { error } = await supabase.rpc('set_appointment_status', {
    p_appointment_id: input.id,
    p_status: input.status,
    p_reason: input.reason || undefined,
  })
  if (error) throw error
}
