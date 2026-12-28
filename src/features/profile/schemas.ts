import { z } from '@/lib/zod'

export const profileSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(100, 'Name is too long'),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?[0-9 ()-]{7,20})?$/, 'Enter a valid phone number'),
})

export type ProfileValues = z.infer<typeof profileSchema>
