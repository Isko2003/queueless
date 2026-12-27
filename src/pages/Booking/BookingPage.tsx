import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { ConfirmBooking } from '@/features/bookings/components/ConfirmBooking'
import { DateTimeSections } from '@/features/bookings/components/DateTimeSections'
import { formatDate, formatSlotTime } from '@/features/bookings/dates'
import { useSlotSelection } from '@/features/bookings/use-slot-selection'
import type { BusinessDetails, BusinessService } from '@/features/businesses/types'
import { useBusiness } from '@/features/businesses/use-business'
import { WaitingListForm } from '@/features/waiting-list/components/WaitingListForm'
import { formatDuration, formatPrice } from '@/utils/format'
import { type ReactNode } from 'react'
import { useParams, useSearchParams } from 'react-router'

interface BookingFlowProps {
  business: BusinessDetails
  service: BusinessService
}

function BookingFlow({ business, service }: BookingFlowProps) {
  const selection = useSlotSelection(business, service.id)
  const { date, selected } = selection

  if (!business.hasWorkingHours) {
    return (
      <p role="status" className="mt-8 text-foreground/70">
        This business has not set its working hours yet, so online booking is not available.
      </p>
    )
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
      <div className="min-w-0 space-y-6">
        <DateTimeSections selection={selection} timezone={business.timezone} />
        <WaitingListForm key={date} businessId={business.id} serviceId={service.id} date={date} />
      </div>{' '}
      <aside className="rounded-xl border border-border bg-surface p-5">
        <h2 className="text-lg font-semibold">Your booking</h2>
        <p className="mt-3 font-medium">{service.name}</p>
        <p className="text-sm text-foreground/70">
          {formatDuration(service.durationMinutes)} · {formatPrice(service.price)}
        </p>
        <p aria-live="polite" className="mt-3 text-sm">
          {selected
            ? `${formatDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}, ${formatSlotTime(selected.startsAt, business.timezone)}`
            : 'Select a time.'}
        </p>
        <ConfirmBooking serviceId={service.id} startsAt={selected?.startsAt ?? null} />
      </aside>
    </div>
  )
}

export default function BookingPage() {
  const { slug = '' } = useParams()
  const [searchParams] = useSearchParams()
  const business = useBusiness(slug || undefined)
  const service = business.data?.services.find((s) => s.id === searchParams.get('service'))

  let content: ReactNode
  if (business.isError) {
    content = (
      <ErrorState
        message="We could not load this business."
        onRetry={() => void business.refetch()}
      />
    )
  } else if (business.isPending) {
    content = <PageLoader />
  } else if (!business.data || !service) {
    content = (
      <div className="py-16 text-center">
        <p>Choose a service before booking.</p>
        <ButtonLink to={business.data ? ROUTES.business(slug) : ROUTES.explore} className="mt-5">
          Go back
        </ButtonLink>
      </div>
    )
  } else {
    content = <BookingFlow key={service.id} business={business.data} service={service} />
  }

  return (
    <Container className="py-10">
      <title>Book an appointment - QueueLess</title>
      <h1 className="text-3xl font-bold tracking-tight">Book an appointment</h1>
      {business.data && <p className="mt-2 text-foreground/70">{business.data.name}</p>}
      {content}
    </Container>
  )
}
