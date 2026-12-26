import { describe, expect, it } from 'vitest'
import { profileSchema } from './schemas'

describe('profileSchema', () => {
  it('accepts valid profile data', () => {
    const result = profileSchema.safeParse({
      fullName: 'Ismayil Ismayilov',
      phone: '+994 50 123 45 67',
    })

    expect(result.success).toBe(true)
  })

  it('accepts an empty phone number', () => {
    const result = profileSchema.safeParse({
      fullName: 'Ismayil Ismayilov',
      phone: '',
    })

    expect(result.success).toBe(true)
  })

  it('rejects a short full name', () => {
    const result = profileSchema.safeParse({
      fullName: 'A',
      phone: '',
    })

    expect(result.success).toBe(false)

    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['fullName'])
    }
  })

  it('rejects an invalid phone number', () => {
    const result = profileSchema.safeParse({
      fullName: 'Ismayil Ismayilov',
      phone: 'abc',
    })

    expect(result.success).toBe(false)

    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['phone'])
    }
  })
})
