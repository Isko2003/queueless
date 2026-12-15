import { describe, expect, it } from 'vitest'
import { toBusinessListing, toSearchResult } from './mappers'
import type { SearchBusinessesRow } from './mappers'

const mockBusiness: SearchBusinessesRow = {
  id: 'business-1',
  slug: 'cedar-barber',
  name: 'Cedar Barber',
  description: 'A professional barber shop',
  city: 'Baku',
  address: 'Nizami Street 10',
  category_slug: 'barber-shops',
  category_name: 'Barber Shops',
  rating_avg: 4.5,
  rating_count: 12,
  is_demo: true,
  logo_url: 'https://example.com/logo.png',
  cover_image_url: 'https://example.com/cover.png',
  created_at: '2026-12-15T10:00:00Z',
  total_count: 8,
}

describe('toBusinessListing', () => {
  it('maps database row to BusinessListing', () => {
    expect(toBusinessListing(mockBusiness)).toEqual({
      id: 'business-1',
      slug: 'cedar-barber',
      name: 'Cedar Barber',
      description: 'A professional barber shop',
      city: 'Baku',
      address: 'Nizami Street 10',
      categorySlug: 'barber-shops',
      ratingAvg: 4.5,
      ratingCount: 12,
      isDemo: true,
      logoUrl: 'https://example.com/logo.png',
      coverImageUrl: 'https://example.com/cover.png',
    })
  })

  it('preserves null values', () => {
    const row: SearchBusinessesRow = {
      ...mockBusiness,
      description: null,
      city: null,
      address: null,
      rating_avg: null,
      logo_url: null,
      cover_image_url: null,
    }

    expect(toBusinessListing(row)).toMatchObject({
      description: null,
      city: null,
      address: null,
      ratingAvg: null,
      logoUrl: null,
      coverImageUrl: null,
    })
  })

  it('uses fallback category for unknown category slug', () => {
    const row: SearchBusinessesRow = {
      ...mockBusiness,
      category_slug: 'spa',
    }

    expect(toBusinessListing(row).categorySlug).toBe('other-services')
  })

  it('converts rating values to numbers', () => {
    const row: SearchBusinessesRow = {
      ...mockBusiness,
      rating_avg: '4.5' as unknown as number,
      rating_count: '12' as unknown as number,
    }

    const result = toBusinessListing(row)

    expect(result.ratingAvg).toBe(4.5)
    expect(result.ratingCount).toBe(12)
  })
})

describe('toSearchResult', () => {
  it('maps all rows and returns total count', () => {
    const secondBusiness: SearchBusinessesRow = {
      ...mockBusiness,
      id: 'business-2',
      slug: 'lumina-beauty',
      name: 'Lumina Beauty',
      category_slug: 'beauty-salons',
    }

    const result = toSearchResult([mockBusiness, secondBusiness])

    expect(result.items).toHaveLength(2)
    expect(result.items[0].name).toBe('Cedar Barber')
    expect(result.items[1].name).toBe('Lumina Beauty')
    expect(result.total).toBe(8)
  })

  it('returns empty items and zero total for empty rows', () => {
    expect(toSearchResult([])).toEqual({
      items: [],
      total: 0,
    })
  })

  it('converts total_count to a number', () => {
    const row: SearchBusinessesRow = {
      ...mockBusiness,
      total_count: '8' as unknown as number,
    }

    expect(toSearchResult([row]).total).toBe(8)
  })
})
