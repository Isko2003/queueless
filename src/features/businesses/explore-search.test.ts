import { describe, expect, it } from 'vitest'
import {
  buildExploreSearch,
  hasActiveFilters,
  type ExploreSearch,
} from '@/features/businesses/explore-search'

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

  const sortAndPageCases: {
    name: string
    input: ExploreSearch
    expected: string
  }[] = [
    {
      name: 'includes newest sort',
      input: { sort: 'newest' },
      expected: '?sort=newest',
    },
    {
      name: 'omits the default name sort',
      input: { sort: 'name' },
      expected: '',
    },
    {
      name: 'includes page number greater than one',
      input: { page: 2 },
      expected: '?page=2',
    },
    {
      name: 'omits the default first page',
      input: { page: 1 },
      expected: '',
    },
    {
      name: 'includes filters, sort and page in the correct order',
      input: {
        query: 'barber',
        location: 'Baku',
        category: 'barber-shops',
        sort: 'newest',
        page: 3,
      },
      expected: '?query=barber&location=Baku&category=barber-shops&sort=newest&page=3',
    },
  ]

  it.each(sortAndPageCases)('$name', ({ input, expected }) => {
    expect(buildExploreSearch(input)).toBe(expected)
  })
})

describe('hasActiveFilters', () => {
  it.each([
    {
      name: 'returns false when only default values are present',
      filters: { sort: 'name', page: 1 },
      expected: false,
    },
    {
      name: 'returns true when query is present',
      filters: { sort: 'name', page: 1, query: 'barber' },
      expected: true,
    },
    {
      name: 'returns true when category is present',
      filters: { sort: 'name', page: 1, category: 'beauty-salons' },
      expected: true,
    },
    {
      name: 'returns true when sort is newest',
      filters: { sort: 'newest', page: 1 },
      expected: true,
    },
    {
      name: 'returns false when only page is changed',
      filters: { sort: 'name', page: 3 },
      expected: false,
    },
  ] satisfies {
    name: string
    filters: ExploreSearch
    expected: boolean
  }[])('$name', ({ filters, expected }) => {
    expect(hasActiveFilters(filters)).toBe(expected)
  })
})
