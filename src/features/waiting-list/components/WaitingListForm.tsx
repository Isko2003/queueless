import { useAuth } from '@/features/auth/use-auth'
import { useJoinWaitingList } from '../hooks'
import { getWaitingListErrorMessage, getWaitingWindowError } from '../waiting-utils'
import { useState } from 'react'
import { formatDate } from '@/features/bookings/dates'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export function WaitingListForm(props: { businessId: string; serviceId: string; date: string }) {
  const userId = useAuth().user?.id
  const join = useJoinWaitingList()
  const [start, setStart] = useState('09:00')
  const [end, setEnd] = useState('18:00')
  const problem = getWaitingWindowError(start, end)
  const day = formatDate(props.date, { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <details className="rounded-xl border border-border bg-surface p-4">
      <summary className="cursor-pointer font-medium">
        No suitable time? Join the waiting list
      </summary>

      {join.isSuccess ? (
        <p role="status" className="mt-3 text-sm">
          You are on the list for {day}.
        </p>
      ) : (
        <form
          className="mt-3 space-y-3"
          onSubmit={(event) => {
            event.preventDefault()
            if (userId && !problem) join.mutate({ ...props, customerId: userId, start, end })
          }}
        >
          <p className="text-sm text-foreground/70">
            {' '}
            For {day}. A notification does not reserve the time.
          </p>
          <div className="flex flex-wrap gap-3">
            <Input
              label="Earliest"
              type="time"
              value={start}
              onChange={(e) => setStart(e.target.value)}
            />
            <Input
              label="Latest"
              type="time"
              value={end}
              onChange={(e) => setEnd(e.target.value)}
            />
          </div>
          {(problem || join.isError) && (
            <p role="alert" className="text-sm text-error-strong">
              {problem ?? getWaitingListErrorMessage(join.error)}
            </p>
          )}
          <Button type="submit" variant="outline" disabled={!userId || !!problem || join.isPending}>
            Join waiting list
          </Button>
        </form>
      )}
    </details>
  )
}
