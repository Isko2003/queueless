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

export function getCategoryName(slug: CategorySlug): string {
  const category = CATEGORIES.find((c) => c.slug === slug)
  if (!category) throw new Error(`Unknown category slug: ${slug}`)
  return category.name
}
