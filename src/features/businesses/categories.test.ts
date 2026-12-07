import { describe, expect, it } from 'vitest'
import { CATEGORIES, getCategoryName } from '@/features/businesses/categories'

describe('getCategoryName', () => {
  it.each(CATEGORIES)('returns the display name for $slug', ({ slug, name }) => {
    expect(getCategoryName(slug)).toBe(name)
  })
})
