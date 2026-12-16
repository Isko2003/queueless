import type { CategorySlug } from './categories'

export type BusinessSort = 'name' | 'newest'

export interface BusinessSearchParams {
  query?: string
  location?: string
  categorySlug?: CategorySlug
  sort?: BusinessSort
  page: number
  pageSize: number
}

export interface BusinessListing {
  id: string
  slug: string
  name: string
  description: string | null
  city: string | null
  address: string | null
  categorySlug: CategorySlug
  ratingAvg: number | null
  ratingCount: number
  isDemo: boolean
  logoUrl: string | null
  coverImageUrl: string | null
}

export interface BusinessSearchResult {
  items: BusinessListing[]
  total: number
}

export interface BusinessSummary {
  slug: string
  name: string
  categorySlug: CategorySlug
  city: string | null
  description: string | null
  isDemo?: boolean
}
