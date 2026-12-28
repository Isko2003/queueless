import { describe, expect, it } from 'vitest'
import type { ZodType } from '@/lib/zod'
import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  updatePasswordSchema,
} from '@/features/auth/schemas'

function failedFields(schema: ZodType, input: unknown) {
  const result = schema.safeParse(input)
  return result.success ? [] : result.error.issues.map((issue) => issue.path[0])
}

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
    expect(
      failedFields(registerSchema, {
        ...valid,
        password: 'abc1234',
        confirmPassword: 'abc1234',
      }),
    ).toEqual(['password'])
  })

  it('rejects a mismatched confirmPassword', () => {
    expect(failedFields(registerSchema, { ...valid, confirmPassword: 'wrong-horse' })).toEqual([
      'confirmPassword',
    ])
  })

  it('rejects an invalid email', () => {
    expect(failedFields(registerSchema, { ...valid, email: 'not-an-email' })).toEqual(['email'])
  })

  it('rejects a whitespace-only fullName', () => {
    expect(failedFields(registerSchema, { ...valid, fullName: '   ' })).toEqual(['fullName'])
  })
})

describe('loginSchema', () => {
  const validLogin = { email: 'aysel@example.com', password: 'correct-horse' }

  it('accepts valid credentials', () => {
    expect(loginSchema.safeParse(validLogin).success).toBe(true)
  })

  it('rejects an empty password', () => {
    expect(failedFields(loginSchema, { ...validLogin, password: '' })).toEqual(['password'])
  })

  it('rejects an invalid email', () => {
    expect(failedFields(loginSchema, { ...validLogin, email: 'not-an-email' })).toEqual(['email'])
  })
})

describe('forgotPasswordSchema', () => {
  it('accepts a valid email', () => {
    expect(forgotPasswordSchema.safeParse({ email: 'aysel@example.com' }).success).toBe(true)
  })

  it('rejects an invalid email', () => {
    expect(failedFields(forgotPasswordSchema, { email: 'not-an-email' })).toEqual(['email'])
  })
})

describe('updatePasswordSchema', () => {
  const validUpdate = { password: 'correct-horse', confirmPassword: 'correct-horse' }

  it('accepts matching valid passwords', () => {
    expect(updatePasswordSchema.safeParse(validUpdate).success).toBe(true)
  })

  it('rejects a 7-character password', () => {
    expect(
      failedFields(updatePasswordSchema, { password: 'abc1234', confirmPassword: 'abc1234' }),
    ).toEqual(['password'])
  })

  it('rejects a mismatched confirmPassword', () => {
    expect(
      failedFields(updatePasswordSchema, { ...validUpdate, confirmPassword: 'wrong-horse' }),
    ).toEqual(['confirmPassword'])
  })
})
