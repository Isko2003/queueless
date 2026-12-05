import {
  Camera,
  Dumbbell,
  Flower2,
  LayoutGrid,
  Scissors,
  Smile,
  Sparkles,
  Stethoscope,
  type LucideIcon,
} from 'lucide-react'
import { CATEGORIES, type CategorySlug } from '@/features/businesses/categories'
import { Section } from '@/components/layout/Section'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { buildExploreSearch } from '@/features/businesses/explore-search'
import { Card } from '@/components/ui/Card'

const CATEGORY_ICONS: Record<CategorySlug, LucideIcon> = {
  'barber-shops': Scissors,
  'beauty-salons': Sparkles,
  'medical-clinics': Stethoscope,
  'dental-clinics': Smile,
  'fitness-centers': Dumbbell,
  'massage-centers': Flower2,
  'photography-studios': Camera,
  'other-services': LayoutGrid,
}

export function CategoriesSection() {
  return (
    <Section heading="Popular Categories" description="Browse local businesses by category.">
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICONS[category.slug]
          return (
            <li key={category.slug}>
              <Link
                to={{
                  pathname: ROUTES.explore,
                  search: buildExploreSearch({ category: category.slug }),
                }}
                className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Card className="flex flex-col items-center gap-3 p-6 text-center transition hover:border-primary hover:shadow-md">
                  <Icon size={28} className="text-primary" />
                  <span className="font-medium">{category.name}</span>
                </Card>
              </Link>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
