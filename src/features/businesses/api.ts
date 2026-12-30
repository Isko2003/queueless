import { supabase } from '@/lib/supabase'
import type { BusinessDetails, BusinessSearchParams, BusinessSearchResult } from './types'
import { toBusinessDetails, toSearchResult } from './mappers'

const DETAILS_SELECT = `
  id, slug, name, description, address, city, phone, email, timezone, is_demo,
  logo_url, cover_image_url,
  categories ( slug ),
  services ( id, name, description, price, duration_minutes ),
  working_hours ( day_of_week, opening_time, closing_time, is_closed ),
  business_breaks ( day_of_week, start_time, end_time )
`

export async function searchBusinesses(
  params: BusinessSearchParams,
): Promise<BusinessSearchResult> {
  const { data, error } = await supabase.rpc('search_businesses', {
    p_query: params.query,
    p_location: params.location,
    p_category_slug: params.categorySlug,
    p_sort: params.sort,
    p_limit: params.pageSize,
    p_offset: (params.page - 1) * params.pageSize,
    p_min_rating: params.minRating,
  })
  if (error) throw error
  return toSearchResult(data)
}

export async function fetchBusinessBySlug(slug: string): Promise<BusinessDetails | null> {
  const { data, error } = await supabase
    .from('businesses')
    .select(DETAILS_SELECT)
    .eq('slug', slug)
    .eq('is_active', true)
    .eq('services.is_active', true)
    .order('name', { referencedTable: 'services' })
    .maybeSingle()
  if (error) throw error
  return data ? toBusinessDetails(data) : null
}

export function getBusinessImageUrl(path: string | null) {
  return path ? supabase.storage.from('business-images').getPublicUrl(path).data.publicUrl : null
}
