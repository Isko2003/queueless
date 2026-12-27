import { describe, expect, it } from 'vitest'
import { ROUTES } from './routes'

describe('ROUTES.business', () => {
  it('builds a path from a slug', () => {
    expect(ROUTES.business('cedar-and-comb-barbers')).toBe('/business/cedar-and-comb-barbers')
  })

  it('does not let a slash create extra path segments', () => {
    expect(ROUTES.business('a b/c')).toBe('/business/a%20b%2Fc')
  })
})

describe('ROUTES.registerAsBusinessOwner', () => {
  it('points to the registration page with the business-owner role', () => {
    expect(ROUTES.registerAsBusinessOwner).toBe('/register?role=business-owner')
  })
})

describe('ROUTES.book', () => {
  it('builds a booking path with an encoded slug and service query', () => {
    expect(ROUTES.book('a b', 's1')).toBe('/business/a%20b/book?service=s1')
  })
})

describe('ROUTES.bookOnDate', () => {
  it('builds a booking link for a date', () => {
    expect(ROUTES.bookOnDate('a b', 's1', '2026-12-28')).toBe(
      '/business/a%20b/book?service=s1&date=2026-12-28',
    )
  })
})

describe('ROUTES.reschedule', () => {
  it('builds a reschedule path with an encoded appointment ID', () => {
    expect(ROUTES.reschedule('a b')).toBe('/appointments/a%20b/reschedule')
  })
})
