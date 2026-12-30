import { describe, expect, it } from 'vitest'
import { EXPLORE_PAGE_SIZE, parseExploreSearch, toSearchParams } from './explore-params'
import { buildExploreSearch, type ExploreSearch } from './explore-search'

function parse(search: string) {
  return parseExploreSearch(new URLSearchParams(search))
}

describe('parseExploreSearch', () => {
  it.each([
    {
      search: '',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?query=barber&location=Baku&category=barber-shops&sort=newest&page=2',
      expected: {
        query: 'barber',
        location: 'Baku',
        category: 'barber-shops',
        sort: 'newest',
        page: 2,
      },
    },
    {
      search: `?location=${'a'.repeat(101)}`,
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?page=1e3',
      expected: { sort: 'name', page: 1000 },
    },
    {
      search: '?query=%20%20barber%20%20',
      expected: { query: 'barber', sort: 'name', page: 1 },
    },
    {
      search: '?query=',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?query=%20%20',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: `?query=${'a'.repeat(101)}`,
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?category=nope',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?category=Barber-Shops',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?sort=rating',
      expected: { sort: 'rating', page: 1 },
    },
    {
      search: '?rating=4',
      expected: { sort: 'name', page: 1, minRating: 4 },
    },
    {
      search: '?sort=weird',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?page=0',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?page=-1',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?page=abc',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?page=2.5',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?page=1001',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?page=',
      expected: { sort: 'name', page: 1 },
    },
    {
      search: '?page=1000',
      expected: { sort: 'name', page: 1000 },
    },
    {
      search: '?page=2&page=3',
      expected: { sort: 'name', page: 2 },
    },
  ])('parses "$search" correctly', ({ search, expected }) => {
    expect(parse(search)).toEqual(expected)
  })
})

describe('Explore URL round-trip', () => {
  it.each([
    {
      query: 'barber',
      category: 'barber-shops',
    },
    {
      query: 'beauty',
      location: 'Baku',
      sort: 'newest',
      page: 2,
    },
    {
      location: 'Ganja',
      category: 'other-services',
      sort: 'name',
      page: 1,
    },
    {
      query: 'barber',
      sort: 'rating',
      minRating: 4,
    },
  ] satisfies ExploreSearch[])('preserves filters: %o', (filters) => {
    const search = buildExploreSearch(filters)

    const result = parseExploreSearch(new URLSearchParams(search))

    expect(result).toEqual({
      ...filters,
      sort: filters.sort ?? 'name',
      page: filters.page ?? 1,
    })
  })
})

describe('toSearchParams', () => {
  it('maps category and rating to search params and uses pageSize 12', () => {
    const result = toSearchParams({
      query: 'barber',
      location: 'Baku',
      category: 'barber-shops',
      sort: 'rating',
      page: 2,
      minRating: 4,
    })

    expect(result).toEqual({
      query: 'barber',
      location: 'Baku',
      categorySlug: 'barber-shops',
      sort: 'rating',
      page: 2,
      minRating: 4,
      pageSize: 12,
    })
  })

  it('uses the page size approved in DISCOVERY_DESIGN.md', () => {
    expect(EXPLORE_PAGE_SIZE).toBe(12)
  })
})
