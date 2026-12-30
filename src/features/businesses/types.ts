import type { CategorySlug } from './categories'

export type BusinessSort = 'name' | 'newest' | 'rating'

export interface BusinessSearchParams {
  query?: string
  location?: string
  categorySlug?: CategorySlug
  sort?: BusinessSort
  page: number
  pageSize: number
  minRating?: number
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

export interface BusinessService {
  id: string
  name: string
  description: string | null
  price: number
  durationMinutes: number
}

export interface WorkingDay {
  dayOfWeek: number
  isOpen: boolean
  opensAt: string | null
  closesAt: string | null
  breaks: { startsAt: string; endsAt: string }[]
}

export interface BusinessDetails {
  id: string
  slug: string
  name: string
  description: string | null
  address: string | null
  city: string | null
  phone: string | null
  email: string | null
  timezone: string
  categorySlug: CategorySlug
  isDemo: boolean
  services: BusinessService[]
  week: WorkingDay[]
  hasWorkingHours: boolean
  logoUrl: string | null
  coverImageUrl: string | null
}
