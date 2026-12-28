import { formatTime } from '@/utils/format'
import { toCategorySlug } from './categories'
import type {
  BusinessDetails,
  BusinessListing,
  BusinessSearchResult,
  BusinessService,
  WorkingDay,
} from './types'

export interface SearchBusinessesRow {
  id: string
  slug: string
  name: string
  description: string | null
  city: string | null
  address: string | null
  category_slug: string
  category_name: string
  rating_avg: number | null
  rating_count: number
  is_demo: boolean
  logo_url: string | null
  cover_image_url: string | null
  created_at: string
  total_count: number
}

export function toBusinessListing(row: SearchBusinessesRow): BusinessListing {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    city: row.city,
    address: row.address,
    categorySlug: toCategorySlug(row.category_slug),
    ratingAvg: row.rating_avg === null ? null : Number(row.rating_avg),
    ratingCount: Number(row.rating_count),
    isDemo: row.is_demo,
    logoUrl: row.logo_url,
    coverImageUrl: row.cover_image_url,
  }
}

export function toSearchResult(rows: SearchBusinessesRow[]): BusinessSearchResult {
  const items = rows.map((row) => toBusinessListing(row))

  const total = rows.length > 0 ? Number(rows[0].total_count) : 0

  return {
    items,
    total,
  }
}

export interface ServiceRow {
  id: string
  name: string
  description: string | null
  price: number
  duration_minutes: number
}

export interface WorkingHoursRow {
  day_of_week: number
  opening_time: string | null
  closing_time: string | null
  is_closed: boolean
}

export interface BreakRow {
  day_of_week: number
  start_time: string
  end_time: string
}

export interface BusinessDetailsRow {
  id: string
  slug: string
  name: string
  description: string | null
  address: string | null
  city: string | null
  phone: string | null
  email: string | null
  timezone: string
  is_demo: boolean
  categories: { slug: string } | null
  services: ServiceRow[]
  working_hours: WorkingHoursRow[]
  business_breaks: BreakRow[]
  logo_url: string | null
  cover_image_url: string | null
}

function toBusinessService(row: ServiceRow): BusinessService {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: Number(row.price),
    durationMinutes: Number(row.duration_minutes),
  }
}

export function toBusinessDetails(row: BusinessDetailsRow): BusinessDetails {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    address: row.address,
    city: row.city,
    phone: row.phone,
    email: row.email,
    timezone: row.timezone,
    categorySlug: toCategorySlug(row.categories?.slug ?? ''),
    isDemo: row.is_demo,
    services: row.services.map(toBusinessService),
    week: toWorkingWeek(row.working_hours, row.business_breaks),
    hasWorkingHours: row.working_hours.length > 0,
    logoUrl: row.logo_url,
    coverImageUrl: row.cover_image_url,
  }
}

export function toWorkingWeek(hours: WorkingHoursRow[], breaks: BreakRow[]): WorkingDay[] {
  return Array.from({ length: 7 }, (_, index): WorkingDay => {
    const dayOfWeek = index + 1
    const workingHours = hours.find((item) => item.day_of_week === dayOfWeek)

    if (
      !workingHours ||
      workingHours.is_closed ||
      workingHours.opening_time === null ||
      workingHours.closing_time === null
    ) {
      return {
        dayOfWeek,
        isOpen: false,
        opensAt: null,
        closesAt: null,
        breaks: [],
      }
    }

    const dayBreaks = breaks
      .filter((item) => item.day_of_week === dayOfWeek)
      .sort((a, b) => a.start_time.localeCompare(b.start_time))
      .map((item) => ({
        startsAt: formatTime(item.start_time),
        endsAt: formatTime(item.end_time),
      }))

    return {
      dayOfWeek,
      isOpen: true,
      opensAt: formatTime(workingHours.opening_time),
      closesAt: formatTime(workingHours.closing_time),
      breaks: dayBreaks,
    }
  })
}
