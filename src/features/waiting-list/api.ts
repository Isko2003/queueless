import { supabase } from '@/lib/supabase'

export interface JoinInput {
  customerId: string
  businessId: string
  serviceId: string
  date: string
  start: string
  end: string
}

export async function joinWaitingList(input: JoinInput) {
  const { error } = await supabase.from('waiting_list').insert({
    customer_id: input.customerId,
    business_id: input.businessId,
    service_id: input.serviceId,
    preferred_date: input.date,
    preferred_start_time: input.start,
    preferred_end_time: input.end,
  })
  if (error) throw error
}

export async function fetchMyWatchingList(userId: string) {
  const { data, error } = await supabase
    .from('waiting_list')
    .select(
      'id, status, preferred_date, preferred_start_time, preferred_end_time, service_id, services ( name ), businesses ( name, slug )',
    )
    .eq('customer_id', userId)
    .in('status', ['active', 'notified'])
    .gte('preferred_date', new Date().toISOString().slice(0, 10))
    .order('preferred_date')
  if (error) throw error
  return data
}

export async function leaveWaitingList(id: string) {
  const { error } = await supabase
    .from('waiting_list')
    .update({ status: 'cancelled' })
    .eq('id', id)
    .select('id')
    .single()
  if (error) throw error
}
