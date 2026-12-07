import { CATEGORIES } from '@/features/businesses/categories'
import { Section } from '@/components/layout/Section'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { buildExploreSearch } from '@/features/businesses/explore-search'
import { Card } from '@/components/ui/Card'
import { CATEGORY_ICONS } from '@/features/businesses/category-icons'
import { Reveal } from '@/components/ui/Reveal'
import { STAGGER_MS } from '@/constants/motion'

export function CategoriesSection() {
  return (
    <Section heading="Popular Categories" description="Browse local businesses by category.">
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {CATEGORIES.map((category, index) => {
          const Icon = CATEGORY_ICONS[category.slug]
          return (
            <li key={category.slug}>
              <Reveal delay={index * STAGGER_MS}>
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
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
