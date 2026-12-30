import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Ticket } from '@/components/ui/Ticket'
import { ROUTES } from '@/constants/routes'
import { STATUS_LABELS } from '@/features/bookings/appointments'
import { DateStub } from '@/features/bookings/components/DateStub'
import { useAppointment } from '@/features/bookings/use-appointment'
import { formatDuration, formatPrice } from '@/utils/format'
import { useParams } from 'react-router'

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
  const details = [
    ['Duration', formatDuration(data.durationMinutes)],
    ['Price', formatPrice(data.totalPrice)],
    ['Status', STATUS_LABELS[data.status]],
  ]

  return (
    <Container className="max-w-xl py-12">
      <title>{`${heading} - QueueLess`}</title>
      <h1 ref={focusOnMount} tabIndex={-1} className="text-3xl font-extrabold sm:text-4xl">
        {heading}
      </h1>
      {data.status === 'pending' && (
        <p className="mt-2 text-muted">The business has not confirmed it yet.</p>
      )}
      <div className="mt-6">
        <Ticket stub={<DateStub instant={data.startsAt} timeZone={business.timezone} />}>
          <p className="font-display text-xl font-bold">
            {data.serviceName ?? 'Service no longer listed'}
          </p>
          <p className="text-muted">{business.name}</p>
          <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-sm">
            {details.map(([term, value]) => (
              <div key={term}>
                <dt className="text-muted">{term}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-muted">Times are local ({business.timezone}).</p>
        </Ticket>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink to={ROUTES.dashboard}>Your appointments</ButtonLink>
        <ButtonLink to={ROUTES.business(business.slug)} variant="outline">
          Back to the business
        </ButtonLink>
      </div>
    </Container>
  )
}
