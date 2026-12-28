import { z } from '@/lib/zod'

export const serviceSchema = z.object({
  name: z.string().trim().min(2, 'Enter the service name').max(100),
  description: z.string().trim().max(1000),
  price: z
    .number('Enter a price')
    .min(0, 'Price cannot be negative')
    .max(100000)
    .multipleOf(0.01, 'Use at most 2 decimals'),
  durationMinutes: z
    .number('Enter a duration')
    .int('Enter a whole number')
    .min(5, 'At least 5 minutes')
    .max(480, 'At most 480 minutes'),
  isActive: z.boolean(),
})

export type ServiceValues = z.infer<typeof serviceSchema>
