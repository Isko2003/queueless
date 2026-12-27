import { supabase } from '@/lib/supabase'
import type { ServiceValues } from './service-schema'

export interface OwnedService {
  id: string
  values: ServiceValues
}

export async function fetchOwnServices(businessId: string): Promise<OwnedService[]> {
  const { data, error } = await supabase
    .from('services')
    .select('id, name, description, price, duration_minutes, is_active')
    .eq('business_id', businessId)
    .order('name')
  if (error) throw error
  return data.map((row) => ({
    id: row.id,
    values: {
      name: row.name,
      description: row.description ?? '',
      price: Number(row.price),
      durationMinutes: row.duration_minutes,
      isActive: row.is_active,
    },
  }))
}

export async function saveService(input: {
  businessId: string
  id?: string
  values: ServiceValues
}) {
  const { businessId, id, values } = input
  const row = {
    name: values.name,
    description: values.description || null,
    price: values.price,
    duration_minutes: values.durationMinutes,
    is_active: values.isActive,
  }
  const table = supabase.from('services')
  const { error } = id
    ? await table.update(row).eq('id', id).select('id').single()
    : await table
        .insert({ ...row, business_id: businessId })
        .select('id')
        .single()
  if (error) throw error
}

export async function deleteService(id: string) {
  const { error } = await supabase.from('services').delete().eq('id', id).select('id').single()
  if (error) throw error
}
