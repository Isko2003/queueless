import { Button } from '@/components/ui/Button'
import type { Schedule } from '../schedule-api'
import { useAddBlockedPeriod, useRemoveBlockedPeriod } from '../schedule-hooks'
import { formatDateTime } from '@/features/bookings/dates'
import { Input } from '@/components/ui/Input'
import { useState } from 'react'

interface Props {
  businessId: string
  timezone: string
  blocked: Schedule['blocked']
}

export function BlockedPeriodsManager({ businessId, timezone, blocked }: Props) {
  const add = useAddBlockedPeriod()
  const remove = useRemoveBlockedPeriod()
  const [startsAt, setStartsAt] = useState('')
  const [endsAt, setEndsAt] = useState('')
  const [reason, setReason] = useState('')
  const isValid = startsAt !== '' && endsAt > startsAt

  return (
    <div className="space-y-3">
      <p className="text-sm text-foreground/70">
        Times are local ({timezone}). Existing bookings are not cancelled.
      </p>
      <ul className="space-y-2">
        {blocked.map((item) => {
          const label = `${formatDateTime(item.starts_at, timezone)} to ${formatDateTime(item.ends_at, timezone)}`
          return (
            <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
              <span>
                {label}
                {item.reason ? ` (${item.reason})` : ''}
              </span>
              <Button
                variant="ghost"
                size="sm"
                aria-label={`Remove blocked time ${label}`}
                disabled={remove.isPending}
                onClick={() => remove.mutate(item.id)}
              >
                Remove
              </Button>
            </li>
          )
        })}
      </ul>

      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          if (!isValid) return
          add.mutate(
            { businessId, startsAt, endsAt, reason },
            {
              onSuccess: () => {
                setStartsAt('')
                setEndsAt('')
                setReason('')
              },
            },
          )
        }}
      >
        <Input
          label="Starts"
          type="datetime-local"
          value={startsAt}
          onChange={(e) => setStartsAt(e.target.value)}
        />
        <Input
          label="Ends"
          type="datetime-local"
          value={endsAt}
          onChange={(e) => setEndsAt(e.target.value)}
        />
        <Input
          label="Reason (optional)"
          maxLength={200}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
        <Button type="submit" variant="outline" disabled={!isValid || add.isPending}>
          Block time
        </Button>
      </form>
      {(add.isError || remove.isError) && (
        <p role="alert" className="text-sm text-error-strong">
          We could not update the blocked times.
        </p>
      )}
    </div>
  )
}
