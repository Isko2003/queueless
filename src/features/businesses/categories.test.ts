import { describe, expect, it } from 'vitest'
import {
  CATEGORIES,
  FALLBACK_CATEGORY_SLUG,
  getCategoryName,
  isCategorySlug,
  toCategorySlug,
} from './categories'

describe('isCategorySlug', () => {
  it.each(CATEGORIES)('returns true for $slug', ({ slug }) => {
    expect(isCategorySlug(slug)).toBe(true)
  })

  it.each(['nope', '', 'Barber-Shops'])('returns false for invalid value: "%s"', (value) => {
    expect(isCategorySlug(value)).toBe(false)
  })
})

describe('toCategorySlug', () => {
  it.each(CATEGORIES)('returns the original slug: $slug', ({ slug }) => {
    expect(toCategorySlug(slug)).toBe(slug)
  })

  it.each(['nope', '', 'Barber-Shops', 'spa'])(
    'returns fallback for invalid value: "%s"',
    (value) => {
      expect(toCategorySlug(value)).toBe(FALLBACK_CATEGORY_SLUG)
    },
  )
})

describe('getCategoryName', () => {
  it.each(CATEGORIES)('returns the name for $slug', ({ slug, name }) => {
    expect(getCategoryName(slug)).toBe(name)
  })
})
