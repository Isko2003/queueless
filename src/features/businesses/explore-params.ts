import { z } from '@/lib/zod'
import { isCategorySlug, type CategorySlug } from '@/features/businesses/categories'
import type { ExploreFilters } from '@/features/businesses/explore-search'
import type { BusinessSearchParams } from '@/features/businesses/types'

export const EXPLORE_PAGE_SIZE = 12
export const MAX_PAGE = 1000

// Empty or invalid text means "no filter".
const optionalText = z
  .string()
  .trim()
  .max(100)
  .transform((value) => value || undefined)
  .catch(undefined)

const category = z
  .string()
  .pipe(z.custom<CategorySlug>((value) => typeof value === 'string' && isCategorySlug(value)))
  .optional()
  .catch(undefined)

const exploreSchema = z.object({
  query: optionalText,
  location: optionalText,
  category,
  sort: z.enum(['name', 'newest']).catch('name'),
  page: z.coerce.number().int().min(1).max(MAX_PAGE).catch(1),
})

export function parseExploreSearch(params: URLSearchParams): ExploreFilters {
  return exploreSchema.parse({
    query: params.get('query'),
    location: params.get('location'),
    category: params.get('category'),
    sort: params.get('sort'),
    page: params.get('page'),
  })
}

export function toSearchParams(filters: ExploreFilters): BusinessSearchParams {
  return {
    query: filters.query,
    location: filters.location,
    categorySlug: filters.category,
    sort: filters.sort,
    page: filters.page,
    pageSize: EXPLORE_PAGE_SIZE,
  }
}
