import { describe, expect, it } from 'vitest'
import { analyticsSchema, hasActivity } from './analytics'

describe('hasActivity', () => {
  it('returns false for an empty array', () => {
    expect(hasActivity([])).toBe(false)
  })

  it('returns false when all days have zero activity', () => {
    expect(
      hasActivity([
        { day: '2026-12-25', bookings: 0, revenue: 0 },
        { day: '2026-12-26', bookings: 0, revenue: 0 },
      ]),
    ).toBe(false)
  })

  it('returns true when at least one day has activity', () => {
    expect(
      hasActivity([
        { day: '2026-12-25', bookings: 0, revenue: 0 },
        { day: '2026-12-26', bookings: 2, revenue: 0 },
      ]),
    ).toBe(true)
  })
})

describe('analyticsSchema', () => {
  it('accepts the shape returned by the database', () => {
    const data = {
      today: 0,
      upcoming: 0,
      pending: 0,
      customers: 0,
      revenue: 0,
      cancellationRate: 0,
      daily: [],
      services: [],
    }

    expect(analyticsSchema.safeParse(data).success).toBe(true)
  })

  it('rejects a missing field', () => {
    expect(analyticsSchema.safeParse({ today: 0 }).success).toBe(false)
  })
})
