import { toCategorySlug } from './categories'
import type { BusinessListing, BusinessSearchResult } from './types'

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
