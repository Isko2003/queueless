import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import type { Appointment } from '@/features/bookings/api'
import { formatDate, formatSlotTime, todayInTimeZone } from '@/features/bookings/dates'
import { useAppointment } from '@/features/bookings/use-appointment'
import { formatDuration, formatPrice } from '@/utils/format'
import { useParams } from 'react-router'

const STATUS_LABELS: Record<Appointment['status'], string> = {
  pending: 'Waiting for confirmation',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
  completed: 'Completed',
  rejected: 'Rejected',
}

function focusOnMount(node: HTMLHeadingElement | null) {
  node?.focus()
}

export default function ConfirmationPage() {
  const { appointmentId } = useParams()
  const { data, isPending, isError, refetch } = useAppointment(appointmentId)

  if (isError) {
    return <ErrorState message="We could not load your booking." onRetry={() => void refetch()} />
  }
  if (isPending) return <PageLoader />

  if (!data?.business) {
    return (
      <Container className="py-16 text-center">
        <title>Booking not found – QueueLess</title>
        <h1 className="text-2xl font-bold">Booking not found</h1>
        <ButtonLink to={ROUTES.explore} className="mt-6">
          Browse businesses
        </ButtonLink>
      </Container>
    )
  }

  const { business } = data
  const heading =
    data.status === 'confirmed'
      ? 'Booking confirmed'
      : data.status === 'pending'
        ? 'Request sent'
        : 'Your appointment'
  const date = todayInTimeZone(business.timezone, new Date(data.startsAt))
  const rows = [
    ['Business', business.name],
    ['Service', data.serviceName ?? 'Service no longer listed'],
    ['Date', formatDate(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })],
    ['Time', `${formatSlotTime(data.startsAt, business.timezone)} (${business.timezone})`],
    ['Duration', formatDuration(data.durationMinutes)],
    ['Price', formatPrice(data.totalPrice)],
    ['Status', STATUS_LABELS[data.status]],
  ]

  return (
    <Container className="max-w-xl py-12">
      <title>{`${heading} - QueueLess`}</title>
      <h1 ref={focusOnMount} tabIndex={-1} className="text-3xl font-bold tracking-tight">
        {heading}
      </h1>
      {data.status === 'pending' && (
        <p className="mt-2 text-foreground/70">The business has not confirmed it yet.</p>
      )}
      <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface px-5">
        {rows.map(([term, value]) => (
          <div key={term} className="flex justify-between gap-4 py-3 text-sm">
            <dt className="text-foreground/70">{term}</dt>
            <dd className="text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>
      <ButtonLink to={ROUTES.business(business.slug)} variant="outline" className="mt-6">
        Back to the business
      </ButtonLink>
    </Container>
  )
}
