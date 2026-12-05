import type { CategorySlug } from './categories'

export interface BusinessSummary {
  slug: string
  name: string
  categorySlug: CategorySlug
  city: string
  description: string
}
