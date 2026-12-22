import { describe, expect, it } from 'vitest'
import { getPageItems } from './pagination-items'

describe('getPageItems', () => {
  it.each([
    {
      total: 1,
      current: 1,
      expected: [1],
    },
    {
      total: 5,
      current: 3,
      expected: [1, 2, 3, 4, 5],
    },
    {
      total: 7,
      current: 4,
      expected: [1, 2, 3, 4, 5, 6, 7],
    },
    {
      total: 8,
      current: 4,
      expected: [1, 2, 3, 4, 5, 'ellipsis', 8],
    },
    {
      total: 8,
      current: 5,
      expected: [1, 'ellipsis', 4, 5, 6, 7, 8],
    },
    {
      total: 10,
      current: 1,
      expected: [1, 2, 3, 4, 5, 'ellipsis', 10],
    },
    {
      total: 10,
      current: 4,
      expected: [1, 2, 3, 4, 5, 'ellipsis', 10],
    },
    {
      total: 10,
      current: 5,
      expected: [1, 'ellipsis', 4, 5, 6, 'ellipsis', 10],
    },
    {
      total: 10,
      current: 6,
      expected: [1, 'ellipsis', 5, 6, 7, 'ellipsis', 10],
    },
    {
      total: 10,
      current: 7,
      expected: [1, 'ellipsis', 6, 7, 8, 9, 10],
    },
    {
      total: 10,
      current: 10,
      expected: [1, 'ellipsis', 6, 7, 8, 9, 10],
    },
  ])('returns the correct items for page $current of $total', ({ total, current, expected }) => {
    expect(getPageItems(current, total)).toEqual(expected)
  })

  it('maintains a consistent length and includes the current and boundary pages', () => {
    for (let total = 8; total <= 30; total++) {
      for (let current = 1; current <= total; current++) {
        const items = getPageItems(current, total)

        expect(items).toHaveLength(7)
        expect(items).toContain(current)
        expect(items[0]).toBe(1)
        expect(items[items.length - 1]).toBe(total)
      }
    }
  })
})
