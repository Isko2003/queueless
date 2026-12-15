import { supabase } from '@/lib/supabase'
import type { BusinessSearchParams, BusinessSearchResult } from './types'
import { toSearchResult } from './mappers'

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
  })
  if (error) throw error
  return toSearchResult(data)
}
