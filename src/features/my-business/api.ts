import { supabase } from '@/lib/supabase'
import type { BusinessValues } from './schema'
import { slugify } from './slug'
import { IMAGE_EXTENSIONS } from '@/utils/image-file'

export interface MyBusiness {
  id: string
  slug: string
  values: BusinessValues
  logoPath: string | null
  coverPath: string | null
}

function toRow(v: BusinessValues) {
  return {
    name: v.name,
    category_id: v.categoryId,
    description: v.description || null,
    address: v.address || null,
    city: v.city,
    phone: v.phone || null,
    email: v.email || null,
    timezone: v.timezone,
    slot_interval_minutes: v.slotIntervalMinutes,
    buffer_minutes: v.bufferMinutes,
    cancellation_notice_hours: v.cancellationNoticeHours,
    auto_confirm: v.autoConfirm,
    is_active: v.isActive,
  }
}

export async function fetchMyBusiness(ownerId: string): Promise<MyBusiness | null> {
  const { data, error } = await supabase
    .from('businesses')
    .select('*')
    .eq('owner_id', ownerId)
    .maybeSingle()
  if (error) throw error
  if (!data) return null

  return {
    id: data.id,
    slug: data.slug,
    values: {
      name: data.name,
      categoryId: data.category_id,
      slug: '',
      description: data.description ?? '',
      address: data.address ?? '',
      city: data.city ?? '',
      phone: data.phone ?? '',
      email: data.email ?? '',
      timezone: data.timezone,
      slotIntervalMinutes: data.slot_interval_minutes,
      bufferMinutes: data.buffer_minutes,
      cancellationNoticeHours: data.cancellation_notice_hours,
      autoConfirm: data.auto_confirm,
      isActive: data.is_active,
    },
    logoPath: data.logo_url,
    coverPath: data.cover_image_url,
  }
}

export async function fetchCategoryOptions() {
  const { data, error } = await supabase.from('categories').select('id, name').order('sort_order')
  if (error) throw error
  return data
}

export async function saveBusiness(input: {
  ownerId: string
  id?: string
  values: BusinessValues
}) {
  const { ownerId, id, values } = input
  const table = supabase.from('businesses')
  const { error } = id
    ? await table.update(toRow(values)).eq('id', id).select('id').single()
    : await table
        .insert({
          ...toRow(values),
          owner_id: ownerId,
          slug: values.slug || slugify(values.name),
        })
        .select('id')
        .single()
  if (error) throw error
}

export function getSaveErrorMessage(error: unknown) {
  const text = error && typeof error === 'object' && 'message' in error ? String(error.message) : ''
  if (text.includes('businesses_slug_key')) return 'This web address is already taken.'
  if (text.includes('businesses_owner_id_key')) return 'You already have a business.'
  return 'We could not save your business. Please try again.'
}

export async function setBusinessImage(input: {
  ownerId: string
  businessId: string
  kind: 'logo' | 'cover'
  file: File | null
  previousPath: string | null
}) {
  const bucket = supabase.storage.from('business-images')
  let path: string | null = null
  if (input.file) {
    const extension = IMAGE_EXTENSIONS.get(input.file.type)
    if (!extension) throw new Error('Unsupported image type')
    path = `${input.ownerId}/${crypto.randomUUID()}.${extension}`
    const { error } = await bucket.upload(path, input.file, {
      contentType: input.file.type,
      cacheControl: '31536000',
    })
    if (error) throw error
  }
  const change = input.kind === 'logo' ? { logo_url: path } : { cover_image_url: path }
  const { error } = await supabase
    .from('businesses')
    .update(change)
    .eq('id', input.businessId)
    .select('id')
    .single()
  if (error) {
    if (path) await bucket.remove([path])
    throw error
  }
  if (input.previousPath) await bucket.remove([input.previousPath])
}
