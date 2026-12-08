import { describe, expect, it } from 'vitest'
import { registerSchema } from '@/features/auth/schemas'

const valid = {
  fullName: 'Aysel Mammadova',
  email: 'aysel@example.com',
  password: 'correct-horse',
  confirmPassword: 'correct-horse',
}

describe('registerSchema', () => {
  it('accepts valid input', () => {
    expect(registerSchema.safeParse(valid).success).toBe(true)
  })

  it('rejects a 7-character password', () => {
    const result = registerSchema.safeParse({
      ...valid,
      password: 'abc1234',
      confirmPassword: 'abc1234',
    })
    expect(result.success).toBe(false)
  })

  it('rejects a mismatched confirmPassword', () => {
    const result = registerSchema.safeParse({
      ...valid,
      confirmPassword: 'wrong-horse',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].path).toEqual(['confirmPassword'])
    }
  })

  it('rejects an invalid email', () => {
    const result = registerSchema.safeParse({ ...valid, email: 'not-an-email' })
    expect(result.success).toBe(false)
  })

  it('rejects a whitespace-only fullName', () => {
    const result = registerSchema.safeParse({ ...valid, fullName: '   ' })
    expect(result.success).toBe(false)
  })
})
