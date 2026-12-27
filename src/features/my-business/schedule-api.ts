import { supabase } from '@/lib/supabase'
import type { DayForm } from './schedule'

export async function fetchSchedule(businessId: string) {
  const [hours, breaks, blocked] = await Promise.all([
    supabase
      .from('working_hours')
      .select('day_of_week, opening_time, closing_time, is_closed')
      .eq('business_id', businessId),
    supabase
      .from('business_breaks')
      .select('id, day_of_week, start_time, end_time')
      .eq('business_id', businessId)
      .order('day_of_week')
      .order('start_time'),
    supabase
      .from('blocked_periods')
      .select('id, starts_at, ends_at, reason')
      .eq('business_id', businessId)
      .gte('ends_at', new Date().toISOString())
      .order('starts_at'),
  ])
  if (hours.error) throw hours.error
  if (breaks.error) throw breaks.error
  if (blocked.error) throw blocked.error
  return { hours: hours.data, breaks: breaks.data, blocked: blocked.data }
}

export type Schedule = Awaited<ReturnType<typeof fetchSchedule>>

export async function saveWorkingHours({
  businessId,
  days,
}: {
  businessId: string
  days: DayForm[]
}) {
  const { error } = await supabase.rpc('save_working_hours', {
    p_business_id: businessId,
    p_days: days.map((day) => ({
      day_of_week: day.dayOfWeek,
      opening_time: day.isOpen ? day.opensAt : null,
      closing_time: day.isOpen ? day.closesAt : null,
      is_closed: !day.isOpen,
    })),
  })
  if (error) throw error
}

export async function addBreak(input: {
  businessId: string
  dayOfWeek: number
  startsAt: string
  endsAt: string
}) {
  const { error } = await supabase.from('business_breaks').insert({
    business_id: input.businessId,
    day_of_week: input.dayOfWeek,
    start_time: input.startsAt,
    end_time: input.endsAt,
  })
  if (error) throw error
}

export async function removeBreak(id: string) {
  const { error } = await supabase
    .from('business_breaks')
    .delete()
    .eq('id', id)
    .select('id')
    .single()
  if (error) throw error
}

export async function addBlockedPeriod(input: {
  businessId: string
  startsAt: string
  endsAt: string
  reason: string
}) {
  const { error } = await supabase.rpc('add_blocked_period', {
    p_business_id: input.businessId,
    p_starts_local: input.startsAt,
    p_ends_local: input.endsAt,
    p_reason: input.reason || undefined,
  })
  if (error) throw error
}

export async function removeBlockedPeriod(id: string) {
  const { error } = await supabase
    .from('blocked_periods')
    .delete()
    .eq('id', id)
    .select('id')
    .single()
  if (error) throw error
}
