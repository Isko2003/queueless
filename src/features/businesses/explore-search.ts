import type { CategorySlug } from './categories'
import type { BusinessSort } from './types'

export const DEFAULT_SORT: BusinessSort = 'name'

export interface ExploreFilters {
  query?: string
  location?: string
  category?: CategorySlug
  sort: BusinessSort
  page: number
  minRating?: 4
}

export type ExploreSearch = Partial<ExploreFilters>

export function buildExploreSearch(search: ExploreSearch): string {
  const params = new URLSearchParams()

  const query = search.query?.trim()
  const location = search.location?.trim()
  const category = search.category?.trim()
  const minRating = search.minRating

  if (query) params.set('query', query)
  if (location) params.set('location', location)
  if (category) params.set('category', category)

  if (minRating) params.set('rating', String(minRating))

  if (search.sort && search.sort !== DEFAULT_SORT) {
    params.set('sort', search.sort)
  }

  if (search.page && search.page > 1) {
    params.set('page', String(search.page))
  }

  const result = params.toString()
  return result ? `?${result}` : ''
}

export function hasActiveFilters(filters: ExploreFilters): boolean {
  return (
    Boolean(filters.query || filters.location || filters.category || filters.minRating) ||
    filters.sort !== DEFAULT_SORT
  )
}
