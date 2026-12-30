import { describe, expect, it } from 'vitest'
import { getMonogram, getToneIndex } from './monogram'

describe('getMonogram', () => {
  it('returns initials from the first two words', () => {
    expect(getMonogram('Cedar & Comb Barbers')).toBe('CC')
  })

  it('returns initials from business names', () => {
    expect(getMonogram('Lumina Beauty Lounge')).toBe('LB')
  })

  it('returns one initial for a single word', () => {
    expect(getMonogram('FixIt')).toBe('F')
  })

  it('supports Unicode letters', () => {
    expect(getMonogram('İşıq Mərkəzi')).toBe('İM')
  })

  it('returns a question mark when no valid words exist', () => {
    expect(getMonogram('   &  +  ')).toBe('?')
  })
})

describe('getToneIndex', () => {
  it('returns the same index for the same seed', () => {
    expect(getToneIndex('Cedar & Comb Barbers', 5)).toBe(getToneIndex('Cedar & Comb Barbers', 5))
  })

  it('returns an index within the given range', () => {
    const count = 5
    const result = getToneIndex('Cedar & Comb Barbers', count)

    expect(result).toBeGreaterThanOrEqual(0)
    expect(result).toBeLessThan(count)
  })
})
