import { ButtonLink } from '@/components/ui/ButtonLink'
import { useLeaveWaitingList, useMyWaitingList } from '../hooks'
import { ROUTES } from '@/constants/routes'
import { formatTime } from '@/utils/format'
import { formatDate } from '@/features/bookings/dates'
import { Button } from '@/components/ui/Button'

export function WaitingListSection() {
  const { data } = useMyWaitingList()
  const leave = useLeaveWaitingList()
  if (!data?.length) return null

  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">Waiting list</h2>
      <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-surface">
        {data.map((entry) => {
          const label = `${entry.services?.name ?? 'Service'}, ${formatDate(entry.preferred_date, { day: 'numeric', month: 'short' })}`
          return (
            <li
              key={entry.id}
              className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm"
            >
              <div>
                <p className="font-medium">{label}</p>
                <p className="text-foreground/70">
                  {entry.businesses?.name} · {formatTime(entry.preferred_start_time)} –{' '}
                  {formatTime(entry.preferred_end_time)}
                  {entry.status === 'notified' ? ' · A time has opened' : ''}
                </p>
              </div>
              <div className="flex gap-2">
                {entry.businesses && (
                  <ButtonLink
                    size="sm"
                    variant="outline"
                    to={ROUTES.bookOnDate(
                      entry.businesses.slug,
                      entry.service_id,
                      entry.preferred_date,
                    )}
                  >
                    See times
                  </ButtonLink>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Leave waiting list: ${label}`}
                  disabled={leave.isPending}
                  onClick={() => leave.mutate(entry.id)}
                >
                  Leave
                </Button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
