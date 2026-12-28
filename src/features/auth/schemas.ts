import { z } from '@/lib/zod'

const passwordField = z.string().min(8, 'Password must be at least 8 characters')
const passwordsMatch = { message: 'Passwords do not match', path: ['confirmPassword'] }

export const registerSchema = z
  .object({
    fullName: z.string().trim().min(2, 'Enter your full name').max(100, 'Name is too long'),
    email: z.email('Enter a valid email address'),
    password: passwordField,
    confirmPassword: z.string().min(1, 'Confirm your password'),
  })
  .refine((values) => values.password === values.confirmPassword, passwordsMatch)

export const loginSchema = z.object({
  email: z.email('Enter a valid email address'),
  password: z.string().min(1, 'Enter your password'),
})

export const forgotPasswordSchema = z.object({ email: z.email('Enter a valid email address') })

export const updatePasswordSchema = z
  .object({ password: passwordField, confirmPassword: z.string().min(1, 'Confirm your password') })
  .refine((values) => values.password === values.confirmPassword, passwordsMatch)

export type RegisterValues = z.infer<typeof registerSchema>
export type LoginValues = z.infer<typeof loginSchema>
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>
export type UpdatePasswordValues = z.infer<typeof updatePasswordSchema>
