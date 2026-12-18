import { describe, expect, it } from 'vitest'
import { getResultsStatus } from './results-status'
import type { ExploreFilters } from '@/features/businesses/explore-search'
import { hasActiveFilters } from '@/features/businesses/explore-search'

describe('getResultsStatus', () => {
  it.each([
    {
      name: 'returns an empty string when there is an error',
      input: {
        isPending: false,
        isError: true,
        isPaused: false,
        isPlaceholderData: false,
        total: 8,
        itemCount: 8,
        page: 1,
      },
      expected: '',
    },
    {
      name: 'returns a loading message when data is pending',
      input: {
        isPending: true,
        isError: false,
        isPaused: false,
        isPlaceholderData: false,
        total: undefined,
        itemCount: 0,
        page: 1,
      },
      expected: 'Loading businesses…',
    },
    {
      name: 'returns an updating message when placeholder data is displayed',
      input: {
        isPending: false,
        isError: false,
        isPaused: false,
        isPlaceholderData: true,
        total: 8,
        itemCount: 8,
        page: 1,
      },
      expected: 'Updating results…',
    },
    {
      name: 'returns a missing page message when there are no items on a later page',
      input: {
        isPending: false,
        isError: false,
        isPaused: false,
        isPlaceholderData: false,
        total: 8,
        itemCount: 0,
        page: 2,
      },
      expected: 'This page does not exist.',
    },
    {
      name: 'returns a no businesses message when there are no items on the first page',
      input: {
        isPending: false,
        isError: false,
        isPaused: false,
        isPlaceholderData: false,
        total: 0,
        itemCount: 0,
        page: 1,
      },
      expected: 'No businesses found.',
    },
    {
      name: 'returns singular business message when total is one',
      input: {
        isPending: false,
        isError: false,
        isPaused: false,
        isPlaceholderData: false,
        total: 1,
        itemCount: 1,
        page: 1,
      },
      expected: '1 business found.',
    },
    {
      name: 'returns plural business message when total is greater than one',
      input: {
        isPending: false,
        isError: false,
        isPaused: false,
        isPlaceholderData: false,
        total: 8,
        itemCount: 8,
        page: 1,
      },
      expected: '8 businesses found.',
    },
    {
      name: 'uses item count when total is undefined',
      input: {
        isPending: false,
        isError: false,
        isPaused: false,
        isPlaceholderData: false,
        total: undefined,
        itemCount: 2,
        page: 1,
      },
      expected: '2 businesses found.',
    },
  ])('$name', ({ input, expected }) => {
    expect(getResultsStatus(input)).toBe(expected)
  })

  it.each([
    {
      name: 'prioritizes error over pending state',
      input: {
        isPending: true,
        isError: true,
        isPaused: false,
        isPlaceholderData: false,
        total: undefined,
        itemCount: 0,
        page: 1,
      },
      expected: '',
    },
    {
      name: 'prioritizes placeholder data over empty results',
      input: {
        isPending: false,
        isError: false,
        isPaused: false,
        isPlaceholderData: true,
        total: 0,
        itemCount: 0,
        page: 1,
      },
      expected: 'Updating results…',
    },
    {
      name: 'prioritizes error over offline state',
      input: {
        isPending: false,
        isError: true,
        isPaused: true,
        isPlaceholderData: false,
        total: undefined,
        itemCount: 0,
        page: 1,
      },
      expected: '',
    },
    {
      name: 'prioritizes offline state over pending state',
      input: {
        isPending: true,
        isError: false,
        isPaused: true,
        isPlaceholderData: false,
        total: undefined,
        itemCount: 0,
        page: 1,
      },
      expected: 'You appear to be offline. Results will load when you reconnect.',
    },
    {
      name: 'prioritizes offline state when existing data is available',
      input: {
        isPending: false,
        isError: false,
        isPaused: true,
        isPlaceholderData: false,
        total: 8,
        itemCount: 3,
        page: 1,
      },
      expected: 'You appear to be offline. Results will load when you reconnect.',
    },
    {
      name: 'prioritizes offline state over placeholder data',
      input: {
        isPending: false,
        isError: false,
        isPaused: true,
        isPlaceholderData: true,
        total: 8,
        itemCount: 3,
        page: 1,
      },
      expected: 'You appear to be offline. Results will load when you reconnect.',
    },
  ])('priority: $name', ({ input, expected }) => {
    expect(getResultsStatus(input)).toBe(expected)
  })
})

describe('hasActiveFilters', () => {
  const testCases: {
    name: string
    filters: ExploreFilters
    expected: boolean
  }[] = [
    {
      name: 'returns false when only default filters are used',
      filters: {
        query: '',
        location: '',
        sort: 'name',
        page: 1,
      },
      expected: false,
    },
    {
      name: 'returns true when query is provided',
      filters: {
        query: 'barber',
        location: '',
        sort: 'name',
        page: 1,
      },
      expected: true,
    },
    {
      name: 'returns true when category is selected',
      filters: {
        query: '',
        location: '',
        category: 'beauty-salons',
        sort: 'name',
        page: 1,
      },
      expected: true,
    },
    {
      name: 'returns true when sort is newest',
      filters: {
        query: '',
        location: '',
        sort: 'newest',
        page: 1,
      },
      expected: true,
    },
    {
      name: 'returns false when only page changes',
      filters: {
        query: '',
        location: '',
        sort: 'name',
        page: 3,
      },
      expected: false,
    },
  ]

  it.each(testCases)('$name', ({ filters, expected }) => {
    expect(hasActiveFilters(filters)).toBe(expected)
  })
})
