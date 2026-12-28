import { z } from '@/lib/zod'
import { slugify } from './slug'

export const SLOT_INTERVALS = [5, 10, 15, 20, 30, 60]
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/
const wholeNumber = (max: number) =>
  z.number('Enter a number').int('Enter a whole number').min(0).max(max, `Maximum is ${max}`)

export const businessSchema = z.object({
  name: z.string().trim().min(2, 'Enter the business name').max(100),
  categoryId: z.string().min(1, 'Choose a category'),
  slug: z
    .string()
    .trim()
    .refine(
      (v) => v === '' || (v.length >= 3 && v.length <= 80 && SLUG.test(v)),
      'Use 3-80 characters: a-z, 0-9 and hyphens',
    ),
  description: z.string().trim().max(2000),
  address: z.string().trim().max(200),
  city: z.string().trim().min(2, 'Enter the city').max(80),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?[0-9 ()-]{7,20})?$/, 'Enter a valid phone number'),
  email: z.union([z.literal(''), z.email()], 'Enter a valid email address'),
  timezone: z.string().min(1),
  slotIntervalMinutes: z.number().refine((v) => SLOT_INTERVALS.includes(v), 'Choose an interval'),
  bufferMinutes: wholeNumber(120),
  cancellationNoticeHours: wholeNumber(168),
  autoConfirm: z.boolean(),
  isActive: z.boolean(),
})

export const newBusinessSchema = businessSchema.refine(
  (v) => v.slug !== '' || slugify(v.name).length >= 3,
  { path: ['slug'], message: 'Enter a web address for your page' },
)

export type BusinessValues = z.infer<typeof businessSchema>

export const EMPTY_BUSINESS: BusinessValues = {
  name: '',
  categoryId: '',
  slug: '',
  description: '',
  address: '',
  city: '',
  phone: '',
  email: '',
  timezone: 'Asia/Baku',
  slotIntervalMinutes: 30,
  bufferMinutes: 0,
  cancellationNoticeHours: 24,
  autoConfirm: false,
  isActive: false,
}
