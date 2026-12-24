import { useId, useState } from 'react'
import { useNavigate } from 'react-router'
import { useCreateAppointment } from '../use-create-appointment'
import { ROUTES } from '@/constants/routes'
import { getBookingErrorMessage, getErrorCode } from '../booking-errors'
import { Button } from '@/components/ui/Button'

interface ConfirmBookingProps {
  serviceId: string
  startsAt: string | null
}

export function ConfirmBooking({ serviceId, startsAt }: ConfirmBookingProps) {
  const notesId = useId()
  const navigate = useNavigate()
  const [notes, setNotes] = useState('')
  const booking = useCreateAppointment()

  const showError =
    booking.isError && (startsAt === null || booking.variables.startsAt === startsAt)

  return (
    <form
      className="mt-4 space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
        if (!startsAt) return
        booking.mutate(
          { serviceId, startsAt, notes },
          { onSuccess: (id) => navigate(ROUTES.confirmation(id), { replace: true }) },
        )
      }}
    >
      <label htmlFor={notesId} className="block text-sm font-medium">
        Notes for the business (optional)
      </label>
      <textarea
        id={notesId}
        rows={3}
        maxLength={500}
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm"
      />
      {showError && (
        <p role="alert" className="text-sm text-error-strong">
          {getBookingErrorMessage(getErrorCode(booking.error))}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={!startsAt || booking.isPending}>
        {booking.isPending ? 'Booking…' : 'Confirm booking'}
      </Button>
    </form>
  )
}
