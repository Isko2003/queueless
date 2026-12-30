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
      <p role="status" className="mt-8 text-muted">
        This business has not set its working hours yet, so online booking is not available.
      </p>
    )
  }

  return (
    <div className="mt-8 grid gap-8 pb-24 lg:grid-cols-[1fr_22rem] lg:items-start lg:pb-0">
      <div className="min-w-0 space-y-6">
        <DateTimeSections selection={selection} timezone={business.timezone} />
        <WaitingListForm key={date} businessId={business.id} serviceId={service.id} date={date} />
      </div>
      <aside
        id="booking-summary"
        tabIndex={-1}
        className="scroll-mt-24 rounded-xl border border-border bg-surface p-5 lg:sticky lg:top-24"
      >
        <h2 className="text-lg font-bold">Your booking</h2>
        <p className="mt-3 font-semibold">{service.name}</p>
        <p className="text-sm text-muted">
          {formatDuration(service.durationMinutes)}, {formatPrice(service.price)}
        </p>
        <p
          aria-live="polite"
          className="mt-4 border-t border-border pt-4 font-display text-xl font-bold"
        >
          {selected
            ? `${formatDate(date, { weekday: 'short', day: 'numeric', month: 'short' })}, ${formatSlotTime(selected.startsAt, business.timezone)}`
            : 'Select a time.'}
        </p>
        <ConfirmBooking serviceId={service.id} startsAt={selected?.startsAt ?? null} />
      </aside>
      {selected && (
        <a
          href="#booking-summary"
          className="fixed inset-x-3 bottom-3 z-20 flex items-center justify-between rounded-xl bg-ink px-5 py-4 text-sm font-semibold text-white shadow-lg lg:hidden"
        >
          <span>{formatSlotTime(selected.startsAt, business.timezone)}</span>
          <span>Review and confirm</span>
        </a>
      )}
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
      <h1 className="text-3xl font-extrabold sm:text-4xl">Book an appointment</h1>
      {business.data && <p className="mt-2 text-muted">{business.data.name}</p>}
      {content}
    </Container>
  )
}
