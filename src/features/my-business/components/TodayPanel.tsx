import { useEffect, useRef, useState } from 'react'
import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { formatDate, formatSlotTime, todayInTimeZone } from '@/features/bookings/dates'
import { getDayAgenda, selectBookings } from '@/features/my-business/booking-actions'
import { useBusinessBookings } from '@/features/my-business/booking-hooks'
import { OwnerBookingCard } from './OwnerBookingCard'
import { cn } from '@/lib/cn'

export function TodayPanel({ businessId, timezone }: { businessId: string; timezone: string }) {
  const { data, isPending, isError, refetch, dataUpdatedAt } = useBusinessBookings(businessId)
  const [done, setDone] = useState({ count: 0, message: '' })
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (done.count > 0) headingRef.current?.focus()
  }, [done.count])

  if (isError)
    return <ErrorState message="We could not load bookings." onRetry={() => void refetch()} />
  if (isPending) return <PageLoader />

  const now = new Date(dataUpdatedAt)
  const agenda = getDayAgenda(data, now, timezone)
  const nextId = agenda.find((item) => Date.parse(item.startsAt) > now.getTime())?.id
  const requests = selectBookings(data, 'requests').filter(
    (item) => Date.parse(item.startsAt) > now.getTime(),
  )
  const today = formatDate(todayInTimeZone(timezone), {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
      <section>
        <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-bold focus:outline-hidden">
          {today}
        </h2>
        <p role="status" className="text-sm text-muted">
          {done.message}
        </p>
        {agenda.length === 0 ? (
          <p className="mt-3 text-muted">Nothing booked for today.</p>
        ) : (
          <ol className="mt-3">
            {agenda.map((item) => (
              <li
                key={item.id}
                className={cn(
                  'flex gap-4 py-4',
                  item.id === nextId ? 'border-t-2 border-now' : 'border-t border-border',
                )}
              >
                <span className="w-16 shrink-0 font-display text-xl font-bold">
                  {formatSlotTime(item.startsAt, timezone)}
                </span>
                <div>
                  <p className="font-semibold">
                    {item.id === nextId && <span className="sr-only">Next: </span>}
                    {item.customerName}
                  </p>
                  <p className="text-sm text-muted">
                    {item.serviceName}
                    {item.status === 'pending' ? ', waiting for your reply' : ''}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>
      <section>
        <h2 className="text-xl font-bold">Waiting for your reply ({requests.length})</h2>
        <ul className="mt-3 space-y-3">
          {requests.map((booking) => (
            <li key={booking.id}>
              <OwnerBookingCard
                booking={booking}
                timezone={timezone}
                now={now}
                onDone={(message) => setDone((d) => ({ count: d.count + 1, message }))}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
