import { describe, expect, it } from 'vitest'
import { serviceSchema } from '@/features/my-business/service-schema'

const valid = { name: 'Haircut', description: '', price: 15.5, durationMinutes: 30, isActive: true }

describe('serviceSchema', () => {
  it.each([
    ['valid input', {}, true],
    ['negative price', { price: -1 }, false],
    ['three decimals', { price: 1.999 }, false],
    ['too short', { durationMinutes: 4 }, false],
    ['fraction of a minute', { durationMinutes: 30.5 }, false],
    ['one-letter name', { name: 'a' }, false],
  ])('%s', (_label, change, ok) => {
    expect(serviceSchema.safeParse({ ...valid, ...change }).success).toBe(ok)
  })
})
