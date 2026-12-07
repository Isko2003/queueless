import { Section } from '@/components/layout/Section'
import { Badge } from '@/components/ui/Badge'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Reveal } from '@/components/ui/Reveal'
import { STAGGER_MS } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'
import { BusinessCard } from '@/features/businesses/components/BusinessCard'
import { DEMO_BUSINESSES } from '@/features/businesses/demo-businesses'

export function FeaturedBusinessesSection() {
  return (
    <Section
      heading="Featured Businesses"
      description="A preview of how businesses appear on QueueLess."
      className="border-y border-border bg-surface"
    >
      <div className="mb-8 flex items-center justify-center gap-2 text-sm text-foreground/70">
        <Badge variant="warning">Demo</Badge>
        <p>Sample businesses for demonstration. All names are fictional.</p>
      </div>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {DEMO_BUSINESSES.map((business, index) => (
          <li key={business.slug}>
            <Reveal delay={index * STAGGER_MS} className="h-full">
              <BusinessCard business={business} />
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex justify-center">
        <ButtonLink to={ROUTES.explore} variant="outline">
          View all businesses
        </ButtonLink>
      </div>
    </Section>
  )
}
