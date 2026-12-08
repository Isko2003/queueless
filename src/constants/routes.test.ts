import { describe, expect, it } from 'vitest'
import { ROUTES } from '@/constants/routes'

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
