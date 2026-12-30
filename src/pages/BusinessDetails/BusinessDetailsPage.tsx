import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import type { BusinessDetails } from '@/features/businesses/types'
import { ArrowLeft } from 'lucide-react'
import { useId, type ReactNode } from 'react'
import { BusinessHero } from './components/BusinessHero'
import { ServicePicker } from './components/ServicePicker'
import { WorkingHoursList } from './components/WorkingHoursList'
import { useParams } from 'react-router'
import { useBusiness } from '@/features/businesses/use-business'
import { ErrorState } from '@/components/common/ErrorState'
import { BusinessDetailsSkeleton } from './components/BusinessDetailsSkeleton'
import { Container } from '@/components/layout/Container'
import { isoWeekday, todayInTimeZone } from '@/features/bookings/dates'
import { BusinessReviews } from '@/features/reviews/components/BusinessReviews'

function BusinessDetailsContent({ business }: { business: BusinessDetails }) {
  const servicesHeadingId = useId()
  const hoursHeadingId = useId()
  const weekday = isoWeekday(todayInTimeZone(business.timezone))

  return (
    <>
      <ButtonLink to={ROUTES.explore} variant="ghost" size="sm" className="mb-6 -ml-3">
        <ArrowLeft size={16} />
        All businesses
      </ButtonLink>
      <BusinessHero business={business} />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
        <section aria-labelledby={servicesHeadingId}>
          <h2 id={servicesHeadingId} className="text-xl font-semibold">
            Services
          </h2>
          <div className="mt-4">
            <ServicePicker
              key={business.id}
              services={business.services}
              businessSlug={business.slug}
            />
          </div>
        </section>
        <section
          aria-labelledby={hoursHeadingId}
          className="rounded-xl border border-border bg-surface p-5"
        >
          <h2 id={hoursHeadingId} className="text-xl font-semibold">
            Working hours
          </h2>
          <div className="mt-4">
            <WorkingHoursList
              week={business.week}
              hasWorkingHours={business.hasWorkingHours}
              timezone={business.timezone}
              weekday={weekday}
            />
          </div>
        </section>
      </div>
      <BusinessReviews businessId={business.id} />
    </>
  )
}

export default function BusinessDetailsPage() {
  const { slug } = useParams()
  const { data: business, isPending, isError, isPaused, refetch } = useBusiness(slug)

  let title = 'Business - QueueLess'
  let content: ReactNode

  if (!slug || business === null) {
    title = 'Business not found - QueueLess'
    content = (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold">Business not found</h1>
        <p className="mt-2 text-muted">This business does not exist or is no longer available.</p>
        <ButtonLink to={ROUTES.explore} className="mt-6">
          Browse businesses
        </ButtonLink>
      </div>
    )
  } else if (isError) {
    content = (
      <ErrorState message="We could not load this business." onRetry={() => void refetch()} />
    )
  } else if (isPending && isPaused) {
    content = (
      <div role="status" className="py-16 text-center">
        <h1 className="text-xl font-semibold">You are offline</h1>
        <p className="mt-2 text-sm text-muted">
          This business will load automatically when your connection is back.
        </p>
      </div>
    )
  } else if (isPending) {
    content = <BusinessDetailsSkeleton />
  } else {
    title = `${business.name} - QueueLess`
    content = <BusinessDetailsContent business={business} />
  }

  return (
    <Container className="py-10">
      <title>{title}</title>
      {content}
    </Container>
  )
}
