import { useState } from 'react'
import type { Appointment } from '../api'
import { useCancelAppointment } from '../use-cancel-appointments'
import { formatDateTime } from '../dates'
import { getCancelState, STATUS_LABELS } from '../appointments'
import { Card } from '@/components/ui/Card'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { Badge } from '@/components/ui/Badge'
import { formatDuration, formatPrice } from '@/utils/format'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { getBookingErrorMessage, getErrorCode } from '../booking-errors'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ReviewForm } from '@/features/reviews/components/ReviewForm'

interface AppointmentCardProps {
  appointment: Appointment
  now: Date
  onCancelled: () => void
}

const BADGES = {
  pending: 'warning',
  confirmed: 'success',
  completed: 'neutral',
  cancelled: 'neutral',
  rejected: 'error',
} as const

export function AppointmentCard({ appointment, now, onCancelled }: AppointmentCardProps) {
  const [open, setOpen] = useState(false)
  const cancel = useCancelAppointment()
  const { business, status, startsAt } = appointment
  const timezone = business?.timezone ?? 'UTC'
  const when = formatDateTime(startsAt, timezone)
  const cancelState = getCancelState(appointment, business?.cancellationNoticeHours ?? 0, now)
  const isUnanswered = status === 'pending' && Date.parse(startsAt) <= now.getTime()

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{appointment.serviceName ?? 'Service no longer listed'}</h3>
          {business ? (
            <Link
              to={ROUTES.business(business.slug)}
              className="text-sm text-primary hover:underline"
            >
              {business.name}
            </Link>
          ) : (
            <p className="text-sm text-muted">Business unavailable</p>
          )}
        </div>
        <Badge variant={BADGES[status]}>
          {isUnanswered ? 'Not confirmed' : STATUS_LABELS[status]}
        </Badge>
      </div>

      <p className="mt-3 text-sm">
        {when} ({timezone})
      </p>
      <p className="text-sm text-muted">
        {formatDuration(appointment.durationMinutes)} · {formatPrice(appointment.totalPrice)}
      </p>

      {appointment.statusReason && (status === 'rejected' || status === 'cancelled') && (
        <p className="mt-2 text-sm">Reason: {appointment.statusReason}</p>
      )}

      {cancelState === 'allowed' && (
        <div className="mt-4 flex flex-wrap gap-2">
          {business && (
            <ButtonLink to={ROUTES.reschedule(appointment.id)} variant="outline" size="sm">
              Change time
            </ButtonLink>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              cancel.reset()
              setOpen(true)
            }}
          >
            Cancel appointment
          </Button>
        </div>
      )}

      {cancelState === 'too-late' && (
        <p className="mt-4 text-sm text-muted">
          Changes need {business?.cancellationNoticeHours} h notice. Please contact the business.
        </p>
      )}

      {status === 'completed' && <ReviewForm appointmentId={appointment.id} />}

      <ConfirmDialog
        open={open}
        title="Cancel this appointment?"
        description={`${appointment.serviceName ?? 'Appointment'}, ${when}`}
        confirmLabel="Yes, cancel"
        pendingLabel="Cancelling…"
        isPending={cancel.isPending}
        errorMessage={
          cancel.isError
            ? getBookingErrorMessage(
                getErrorCode(cancel.error),
                'We could not cancel the appointment. Please try again.',
              )
            : undefined
        }
        onClose={() => setOpen(false)}
        onConfirm={() =>
          cancel.mutate(appointment.id, {
            onSuccess: () => {
              setOpen(false)
              onCancelled()
            },
          })
        }
      />
    </Card>
  )
}
