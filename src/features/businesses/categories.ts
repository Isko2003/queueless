export const CATEGORIES = [
  { slug: 'barber-shops', name: 'Barber Shops' },
  { slug: 'beauty-salons', name: 'Beauty Salons' },
  { slug: 'medical-clinics', name: 'Medical Clinics' },
  { slug: 'dental-clinics', name: 'Dental Clinics' },
  { slug: 'fitness-centers', name: 'Fitness Centers' },
  { slug: 'massage-centers', name: 'Massage Centers' },
  { slug: 'photography-studios', name: 'Photography Studios' },
  { slug: 'other-services', name: 'Other Services' },
] as const

export type CategorySlug = (typeof CATEGORIES)[number]['slug']
export const FALLBACK_CATEGORY_SLUG: CategorySlug = 'other-services'

export function getCategoryName(slug: CategorySlug): string {
  const category = CATEGORIES.find((c) => c.slug === slug)
  if (!category) throw new Error(`Unknown category slug: ${slug}`)
  return category.name
}

export function isCategorySlug(value: string): value is CategorySlug {
  return CATEGORIES.some((item) => item.slug === value)
}

export function toCategorySlug(value: string): CategorySlug {
  if (isCategorySlug(value)) {
    return value
  } else {
    return 'other-services'
  }
}
