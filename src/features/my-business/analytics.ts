import { z } from '@/lib/zod'

export const analyticsSchema = z.object({
  today: z.number(),
  upcoming: z.number(),
  pending: z.number(),
  customers: z.number(),
  revenue: z.number(),
  cancellationRate: z.number(),
  daily: z.array(z.object({ day: z.string(), bookings: z.number(), revenue: z.number() })),
  services: z.array(z.object({ name: z.string(), bookings: z.number() })),
})

export type Analytics = z.infer<typeof analyticsSchema>

export function hasActivity(daily: Analytics['daily']): boolean {
  return daily.some((day) => day.bookings > 0 || day.revenue > 0)
}
