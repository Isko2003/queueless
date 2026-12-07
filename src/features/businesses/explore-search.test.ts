import { describe, expect, it } from 'vitest'
import { buildExploreSearch, type ExploreSearch } from '@/features/businesses/explore-search'

describe('buildExploreSearch', () => {
  it('returns an empty string when nothing is provided', () => {
    expect(buildExploreSearch({})).toBe('')
  })

  const cases: { name: string; input: ExploreSearch; expected: string }[] = [
    {
      name: 'query, location and category together',
      input: { query: 'barber', location: 'Baku', category: 'barber-shops' },
      expected: '?query=barber&location=Baku&category=barber-shops',
    },
    {
      name: 'trimmed value with special characters',
      input: { query: '  hair & beauty ' },
      expected: '?query=hair+%26+beauty',
    },
    {
      name: 'a non-ASCII location',
      input: { location: 'Bakı' },
      expected: '?location=Bak%C4%B1',
    },
    {
      name: 'category only',
      input: { category: 'barber-shops' },
      expected: '?category=barber-shops',
    },
    {
      name: 'whitespace-only value',
      input: { query: '   ' },
      expected: '',
    },
    {
      name: 'empty strings',
      input: { query: '', location: '' },
      expected: '',
    },
  ]

  it.each(cases)('builds $name', ({ input, expected }) => {
    expect(buildExploreSearch(input)).toBe(expected)
  })
})
