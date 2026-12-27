import { describe, expect, it } from 'vitest'
import { EMPTY_BUSINESS, newBusinessSchema } from '@/features/my-business/schema'

const valid = { ...EMPTY_BUSINESS, name: 'My Shop', categoryId: 'c1', city: 'Baku' }

function failed(input: unknown) {
  const result = newBusinessSchema.safeParse(input)
  return result.success ? [] : result.error.issues.map((issue) => issue.path[0])
}

describe('newBusinessSchema', () => {
  it.each([
    ['valid input', {}, []],
    ['no category', { categoryId: '' }, ['categoryId']],
    ['bad slug', { slug: 'Bad Slug' }, ['slug']],
    ['name without latin letters', { name: 'Салон' }, ['slug']],
    ['empty number', { bufferMinutes: Number.NaN }, ['bufferMinutes']],
  ])('%s', (_label, change, fields) => {
    expect(failed({ ...valid, ...change })).toEqual(fields)
  })
})
