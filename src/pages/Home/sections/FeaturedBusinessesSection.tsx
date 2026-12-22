import { ErrorState } from '@/components/common/ErrorState'
import { Section } from '@/components/layout/Section'
import { Badge } from '@/components/ui/Badge'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Reveal } from '@/components/ui/Reveal'
import { STAGGER_MS } from '@/constants/motion'
import { ROUTES } from '@/constants/routes'
import { BusinessCard } from '@/features/businesses/components/BusinessCard'
import { BusinessCardSkeleton } from '@/features/businesses/components/BusinessCardSkeleton'
import type { BusinessSearchParams } from '@/features/businesses/types'
import { useBusinessSearch } from '@/features/businesses/use-business-search'
import type { ReactNode } from 'react'

const FEATURED_PARAMS: BusinessSearchParams = { sort: 'newest', page: 1, pageSize: 4 }
const GRID = 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4'

export function FeaturedBusinessesSection() {
  const { data, isPending, isError, isPaused, refetch } = useBusinessSearch(FEATURED_PARAMS)

  let content: ReactNode
  if (isError) {
    content = <ErrorState message="We could not load businesses." onRetry={() => void refetch()} />
  } else if (isPending && isPaused) {
    content = (
      <p role="status" className="py-10 text-center text-sm text-foreground/70">
        You appear to be offline. Businesses will load when you reconnect.
      </p>
    )
  } else if (isPending) {
    content = (
      <ul aria-hidden="true" className={GRID}>
        {Array.from({ length: 4 }, (_, index) => (
          <li key={index}>
            <BusinessCardSkeleton />
          </li>
        ))}
      </ul>
    )
  } else if (data.items.length === 0) {
    content = (
      <div className="py-10 text-center">
        <p className="text-foreground/70">No businesses have joined yet. Be the first.</p>
        <ButtonLink to={ROUTES.registerAsBusinessOwner} className="mt-5">
          List Your Business
        </ButtonLink>
      </div>
    )
  } else {
    content = (
      <>
        {data.items.some((business) => business.isDemo) && (
          <div className="mb-8 flex items-center justify-center gap-2 text-sm text-foreground/70">
            <Badge variant="warning">Demo</Badge>
            <p>Some businesses shown here are sample data. All of their names are fictional.</p>
          </div>
        )}
        <ul className={GRID}>
          {data.items.map((business, index) => (
            <li key={business.id}>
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
      </>
    )
  }

  return (
    <Section
      heading="Featured Businesses"
      description="A preview of how businesses appear on QueueLess."
      className="border-y border-border bg-surface"
    >
      {content}
    </Section>
  )
}
