import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { ConfirmBooking } from '@/features/bookings/components/ConfirmBooking'
import { DatePicker } from '@/features/bookings/components/DatePicker'
import { SlotPicker } from '@/features/bookings/components/SlotPicker'
import {
  addDays,
  BOOKING_HORIZON_DAYS,
  formatDate,
  formatSlotTime,
  isoWeekday,
  parseDateParam,
  STRIP_DAYS,
  todayInTimeZone,
} from '@/features/bookings/dates'
import { useAvailableSlots } from '@/features/bookings/use-available-slots'
import type { BusinessDetails, BusinessService } from '@/features/businesses/types'
import { useBusiness } from '@/features/businesses/use-business'
import { formatDuration, formatPrice } from '@/utils/format'
import { useState, type ReactNode } from 'react'
import { useParams, useSearchParams } from 'react-router'

interface BookingFlowProps {
  business: BusinessDetails
  service: BusinessService
}

function BookingFlow({ business, service }: BookingFlowProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedStart, setSelectedStart] = useState<string | null>(null)

  const today = todayInTimeZone(business.timezone)
  const max = addDays(today, BOOKING_HORIZON_DAYS)
  const days = Array.from({ length: STRIP_DAYS }, (_, index) => addDays(today, index))
  const openWeekdays = new Set(business.week.filter((d) => d.isOpen).map((d) => d.dayOfWeek))
  const date =
    parseDateParam(searchParams.get('date'), today, max) ??
    days.find((day) => openWeekdays.has(isoWeekday(day))) ??
    today

  const slots = useAvailableSlots(service.id, date)

  if (!business.hasWorkingHours) {
    return (
      <p role="status" className="mt-8 text-foreground/70">
        This business has not set its working hours yet, so online booking is not available.
      </p>
    )
  }

  const selected = slots.data?.find((slot) => slot.startsAt === selectedStart)

  let times: ReactNode
  if (slots.isError) {
    times = (
      <ErrorState message="We could not load free times." onRetry={() => void slots.refetch()} />
    )
  } else if (slots.isPending) {
    times = (
      <p role="status" className="text-sm text-foreground/70">
        {slots.isPaused ? 'You appear to offline.' : 'Loading free times...'}
      </p>
    )
  } else if (slots.data.length === 0) {
    times = (
      <p role="status" className="text-sm">
        No free times on this day. Try another date.
      </p>
    )
  } else {
    times = (
      <SlotPicker
        slots={slots.data}
        timezone={business.timezone}
        selectedStart={selectedStart}
        onSelect={setSelectedStart}
      />
    )
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
      <div className="min-w-0 space-y-8">
        <section>
          <h2 className="mb-3 text-xl font-semibold">Date</h2>
          <DatePicker
            days={days}
            value={date}
            min={today}
            max={max}
            openWeekDays={openWeekdays}
            onChange={(next) =>
              setSearchParams({ service: service.id, date: next }, { replace: true })
            }
          />
        </section>
        <section>
          <h2 className="mb-1 text-xl font-semibold">Time</h2>
          <p className="mb-3 text-sm text-foreground/70">
            Business local time ({business.timezone}).
          </p>
          {times}
        </section>
      </div>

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
