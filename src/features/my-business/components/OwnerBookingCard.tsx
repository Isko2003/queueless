import { getOwnerActions, type OwnerAction } from '@/features/my-business/booking-actions'
import type { OwnerBooking } from '@/features/my-business/booking-api'
import { useSetAppointmentStatus } from '@/features/my-business/booking-hooks'
import { useId, useState } from 'react'
import { formatDateTime } from '@/features/bookings/dates'
import { getBookingErrorMessage, getErrorCode } from '@/features/bookings/booking-errors'
import { Card } from '@/components/ui/Card'
import { formatPrice } from '@/utils/format'
import { STATUS_LABELS } from '@/features/bookings/appointments'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'

const LABELS: Record<OwnerAction, string> = {
  confirmed: 'Confirm',
  rejected: 'Reject',
  cancelled: 'Cancel booking',
  completed: 'Mark completed',
}

interface Props {
  booking: OwnerBooking
  timezone: string
  now: Date
  onDone: (message: string) => void
}

export function OwnerBookingCard({ booking, timezone, now, onDone }: Props) {
  const reasonId = useId()
  const change = useSetAppointmentStatus()
  const [dialog, setDialog] = useState<'rejected' | 'cancelled' | null>(null)
  const [reason, setReason] = useState('')
  const when = formatDateTime(booking.startsAt, timezone)
  const error = change.isError
    ? getBookingErrorMessage(getErrorCode(change.error), 'We could not update the booking.')
    : undefined

  function run(status: OwnerAction) {
    change.mutate(
      { id: booking.id, status, reason: dialog ? reason : '' },
      {
        onSuccess: () => {
          setDialog(null)
          onDone(`Booking ${status}.`)
        },
      },
    )
  }

  return (
    <Card className="p-4">
      <h3 className="font-semibold">{booking.customerName}</h3>
      <p className="text-sm text-muted">{booking.contact}</p>
      <p className="mt-2 text-sm">
        {booking.serviceName} · {formatPrice(booking.totalPrice)}
      </p>
      <p className="text-sm">
        {when} · {STATUS_LABELS[booking.status]}
      </p>
      {booking.notes && <p className="mt-2 text-sm">Note: {booking.notes}</p>}

      <div className="mt-3 flex flex-wrap gap-2">
        {getOwnerActions(booking, now).map((action) => (
          <Button
            key={action}
            size="sm"
            variant={action === 'confirmed' || action === 'completed' ? 'primary' : 'outline'}
            disabled={change.isPending}
            onClick={() => {
              change.reset()
              if (action === 'rejected' || action === 'cancelled') {
                setReason('')
                setDialog(action)
              } else run(action)
            }}
          >
            {LABELS[action]}
          </Button>
        ))}
      </div>
      {error && !dialog && (
        <p role="alert" className="mt-2 text-sm text-error-strong">
          {error}
        </p>
      )}
      <ConfirmDialog
        open={dialog !== null}
        title={dialog === 'cancelled' ? 'Cancel this booking?' : 'Reject this request?'}
        description={`${booking.customerName}, ${when}`}
        confirmLabel={dialog === 'cancelled' ? 'Yes, cancel' : 'Yes, reject'}
        pendingLabel="Saving…"
        isPending={change.isPending}
        errorMessage={error}
        onClose={() => setDialog(null)}
        onConfirm={() => {
          if (dialog) run(dialog)
        }}
      >
        <label htmlFor={reasonId} className="mt-4 block text-sm font-medium">
          Reason (optional, the customer can see it)
        </label>
        <textarea
          id={reasonId}
          rows={2}
          maxLength={300}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm"
        />
      </ConfirmDialog>
    </Card>
  )
}
