import { describe, expect, it } from 'vitest'
import { slugify } from './slug'

describe('slugify', () => {
  it('converts business names into lowercase URL-friendly slugs', () => {
    expect(slugify('Cedar & Comb Barbers')).toBe('cedar-comb-barbers')
  })

  it('converts Azerbaijani characters correctly', () => {
    expect(slugify('Gözəllik Salonu')).toBe('gozellik-salonu')
  })

  it('handles uppercase and Azerbaijani dotless characters', () => {
    expect(slugify('İşıq Mərkəzi')).toBe('isiq-merkezi')
  })

  it('removes leading and trailing hyphens', () => {
    expect(slugify('  --Hello--  ')).toBe('hello')
  })

  it('returns an empty string when the name contains no supported characters', () => {
    expect(slugify('Салон')).toBe('')
  })

  it('limits the slug to 80 characters', () => {
    expect(slugify('a'.repeat(100))).toHaveLength(80)
  })

  it('removes a trailing hyphen after truncation', () => {
    expect(slugify('a'.repeat(79) + ' b')).toBe('a'.repeat(79))
  })
})
