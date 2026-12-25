import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import type { Appointment } from '@/features/bookings/api'
import { getCancelState } from '@/features/bookings/appointments'
import { getBookingErrorMessage, getErrorCode } from '@/features/bookings/booking-errors'
import { DateTimeSections } from '@/features/bookings/components/DateTimeSections'
import { formatDate, formatSlotTime, todayInTimeZone } from '@/features/bookings/dates'
import { useAppointment } from '@/features/bookings/use-appointment'
import { useRescheduleAppointment } from '@/features/bookings/use-reschedule-appointment'
import { useSlotSelection } from '@/features/bookings/use-slot-selection'
import type { BusinessDetails } from '@/features/businesses/types'
import { useBusiness } from '@/features/businesses/use-business'
import { useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router'

function formatWhen(instant: string, timezone: string) {
  const date = todayInTimeZone(timezone, new Date(instant))
  return `${formatDate(date, { weekday: 'long', day: 'numeric', month: 'long' })}, ${formatSlotTime(instant, timezone)}`
}

function RescheduleFlow({
  appointment,
  business,
}: {
  appointment: Appointment
  business: BusinessDetails
}) {
  const navigate = useNavigate()
  const selection = useSlotSelection(business, appointment.serviceId, appointment.id)
  const reschedule = useRescheduleAppointment()
  const { selected } = selection

  const isSameTime =
    selected !== undefined && Date.parse(selected.startsAt) === Date.parse(appointment.startsAt)
  const showError =
    reschedule.isError && (!selected || reschedule.variables.startsAt === selected.startsAt)

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
      <DateTimeSections selection={selection} timezone={business.timezone} />
      <aside className="rounded-xl border border-border bg-surface p-5">
        <h2 className="text-lg font-semibold">Change time</h2>
        <p className="mt-3 font-medium">{appointment.serviceName}</p>
        <p className="mt-2 text-sm text-foreground/70">
          Now: {formatWhen(appointment.startsAt, business.timezone)}
        </p>
        <p aria-live="polite" className="mt-1 text-sm">
          {selected
            ? `New: ${formatWhen(selected.startsAt, business.timezone)}`
            : 'Select a new time.'}
        </p>
        <p className="mt-3 text-sm text-foreground/70">
          Unless the business confirms automatically, the new time waits for its confirmation.
        </p>
        {showError && (
          <p role="alert" className="mt-3 text-sm text-error-strong">
            {getBookingErrorMessage(
              getErrorCode(reschedule.error),
              'We could not change the time. Please try again.',
            )}
          </p>
        )}
        <Button
          className="mt-4 w-full"
          disabled={!selected || isSameTime || reschedule.isPending}
          onClick={() => {
            if (!selected) return
            reschedule.mutate(
              { id: appointment.id, startsAt: selected.startsAt },
              { onSuccess: () => navigate(ROUTES.confirmation(appointment.id), { replace: true }) },
            )
          }}
        >
          {reschedule.isPending ? 'Saving…' : 'Confirm new time'}
        </Button>
      </aside>
    </div>
  )
}

function Notice({ text }: { text: string }) {
  return (
    <div className="py-12 text-center">
      <p className="text-foreground/70">{text}</p>
      <ButtonLink to={ROUTES.dashboard} className="mt-5">
        Back to your appointments
      </ButtonLink>
    </div>
  )
}

export default function ReschedulePage() {
  const { appointmentId } = useParams()
  const appointment = useAppointment(appointmentId)
  const business = useBusiness(appointment?.data?.business?.slug)
  const [now] = useState(() => new Date())

  let content: ReactNode
  if (appointment.isError) {
    content = (
      <ErrorState
        message="We could not load your appointment."
        onRetry={() => void appointment.refetch()}
      />
    )
  } else if (appointment.isPending) {
    content = <PageLoader />
  } else if (!appointment.data) {
    content = <Notice text="This appointment was not found." />
  } else if (!appointment.data.business) {
    content = <Notice text="This business is not available." />
  } else if (
    getCancelState(appointment.data, appointment.data.business.cancellationNoticeHours, now) !==
    'allowed'
  ) {
    content = <Notice text="This appointment can no longer be changed online." />
  } else if (business.isError) {
    content = (
      <ErrorState
        message="We could not load this business."
        onRetry={() => void business.refetch()}
      />
    )
  } else if (business.isPending) {
    content = <PageLoader />
  } else if (!business.data?.services.some((s) => s.id === appointment.data?.serviceId)) {
    content = <Notice text="This service is no longer offered." />
  } else {
    content = <RescheduleFlow appointment={appointment.data} business={business.data} />
  }

  return (
    <Container className="py-10">
      <title>Change appointment time – QueueLess</title>
      <h1 className="text-3xl font-bold tracking-tight">Change appointment time</h1>
      {content}
    </Container>
  )
}
