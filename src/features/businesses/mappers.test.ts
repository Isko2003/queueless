import { describe, expect, it } from 'vitest'
import type { CategorySlug } from './categories'
import {
  toBusinessDetails,
  toBusinessListing,
  toSearchResult,
  toWorkingWeek,
  type BreakRow,
  type BusinessDetailsRow,
  type SearchBusinessesRow,
  type WorkingHoursRow,
} from './mappers'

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

const KNOWN_SLUG: CategorySlug = 'barber-shops'

function hoursRow(day: number, overrides: Partial<WorkingHoursRow> = {}): WorkingHoursRow {
  return {
    day_of_week: day,
    opening_time: '09:00:00',
    closing_time: '18:00:00',
    is_closed: false,
    ...overrides,
  }
}

function breakRow(day: number, start: string, end: string): BreakRow {
  return { day_of_week: day, start_time: start, end_time: end }
}

function detailsRow(overrides: Partial<BusinessDetailsRow> = {}): BusinessDetailsRow {
  return {
    id: 'b1',
    slug: 'test-business',
    name: 'Test Business',
    description: 'Description',
    address: 'Nizami 1',
    city: 'Baku',
    phone: '+994000000000',
    email: 'test@example.com',
    timezone: 'Asia/Baku',
    is_demo: false,
    categories: { slug: KNOWN_SLUG },
    services: [{ id: 's1', name: 'Service', description: null, price: 25, duration_minutes: 30 }],
    working_hours: [hoursRow(1)],
    business_breaks: [],
    logo_url: null,
    cover_image_url: null,
    ...overrides,
  }
}

const closedDay = (dayOfWeek: number) => ({
  dayOfWeek,
  isOpen: false,
  opensAt: null,
  closesAt: null,
  breaks: [],
})

const closedWeek = [1, 2, 3, 4, 5, 6, 7].map(closedDay)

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

describe('toWorkingWeek', () => {
  it('returns 7 closed days in order for empty input', () => {
    expect(toWorkingWeek([], [])).toEqual(closedWeek)
  })

  it('formats open day times as HH:MM', () => {
    const [monday] = toWorkingWeek([hoursRow(1)], [])

    expect(monday).toMatchObject({ isOpen: true, opensAt: '09:00', closesAt: '18:00' })
  })

  it('treats an is_closed row as closed', () => {
    const [monday] = toWorkingWeek([hoursRow(1, { is_closed: true })], [])

    expect(monday).toEqual(closedDay(1))
  })

  it('treats a day without a row as closed', () => {
    const week = toWorkingWeek([hoursRow(1)], [])

    expect(week[1]).toEqual(closedDay(2))
  })

  it('attaches breaks to the correct day', () => {
    const week = toWorkingWeek([hoursRow(1), hoursRow(2)], [breakRow(2, '13:00:00', '14:00:00')])

    expect(week[0].breaks).toEqual([])
    expect(week[1].breaks).toEqual([{ startsAt: '13:00', endsAt: '14:00' }])
  })

  it('sorts breaks by start time', () => {
    const [monday] = toWorkingWeek(
      [hoursRow(1)],
      [breakRow(1, '15:00:00', '15:15:00'), breakRow(1, '11:00:00', '11:15:00')],
    )

    expect(monday.breaks).toEqual([
      { startsAt: '11:00', endsAt: '11:15' },
      { startsAt: '15:00', endsAt: '15:15' },
    ])
  })

  it('drops breaks of a closed day', () => {
    const [monday] = toWorkingWeek(
      [hoursRow(1, { is_closed: true })],
      [breakRow(1, '13:00:00', '14:00:00')],
    )

    expect(monday.breaks).toEqual([])
  })

  it('starts from Monday regardless of input order', () => {
    const week = toWorkingWeek([hoursRow(7), hoursRow(1), hoursRow(3)], [])

    expect(week.map((day) => day.dayOfWeek)).toEqual([1, 2, 3, 4, 5, 6, 7])
    expect(week.filter((day) => day.isOpen).map((day) => day.dayOfWeek)).toEqual([1, 3, 7])
  })
})

describe('toBusinessDetails', () => {
  it('maps a full row', () => {
    expect(toBusinessDetails(detailsRow())).toEqual({
      id: 'b1',
      slug: 'test-business',
      name: 'Test Business',
      description: 'Description',
      address: 'Nizami 1',
      city: 'Baku',
      phone: '+994000000000',
      email: 'test@example.com',
      timezone: 'Asia/Baku',
      categorySlug: KNOWN_SLUG,
      isDemo: false,
      services: [{ id: 's1', name: 'Service', description: null, price: 25, durationMinutes: 30 }],
      week: [
        { dayOfWeek: 1, isOpen: true, opensAt: '09:00', closesAt: '18:00', breaks: [] },
        ...closedWeek.slice(1),
      ],
      hasWorkingHours: true,
      logoUrl: null,
      coverImageUrl: null,
    })
  })

  it('maps null categories to other-services', () => {
    const result = toBusinessDetails(detailsRow({ categories: null }))

    expect(result.categorySlug).toBe('other-services')
  })

  it('maps an unknown slug to other-services', () => {
    const result = toBusinessDetails(detailsRow({ categories: { slug: 'spa' } }))

    expect(result.categorySlug).toBe('other-services')
  })

  it('handles empty arrays', () => {
    const result = toBusinessDetails(
      detailsRow({ services: [], working_hours: [], business_breaks: [] }),
    )

    expect(result.services).toEqual([])
    expect(result.hasWorkingHours).toBe(false)
    expect(result.week).toEqual(closedWeek)
  })

  it('maps logo and cover image paths', () => {
    const result = toBusinessDetails(
      detailsRow({
        logo_url: 'business-1/logo.png',
        cover_image_url: 'business-1/cover.webp',
      }),
    )

    expect(result.logoUrl).toBe('business-1/logo.png')
    expect(result.coverImageUrl).toBe('business-1/cover.webp')
  })
})
