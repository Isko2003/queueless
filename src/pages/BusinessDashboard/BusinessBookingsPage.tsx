import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { ROUTES } from '@/constants/routes'
import { OwnerBookingCard } from '@/features/bookings/components/OwnerBookingCard'
import { OWNER_TABS, parseOwnerTab, selectBookings } from '@/features/my-business/booking-actions'
import { useBusinessBookings } from '@/features/my-business/booking-hooks'
import { cn } from '@/lib/cn'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useDashboardContext } from './use-dashboard-context'

const LABELS = { requests: 'Requests', confirmed: 'Confirmed', history: 'History' }

function Bookings({ businessId, timezone }: { businessId: string; timezone: string }) {
  const [searchParams] = useSearchParams()
  const tab = parseOwnerTab(searchParams.get('tab'))
  const { data, isPending, isError, refetch, dataUpdatedAt } = useBusinessBookings(businessId)
  const [done, setDone] = useState({ count: 0, message: '' })
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (done.count > 0) headingRef.current?.focus()
  }, [done.count])

  let content: ReactNode
  if (isError) {
    content = <ErrorState message="We could not load bookings." onRetry={() => void refetch()} />
  } else if (isPending) {
    content = <PageLoader />
  } else {
    const list = selectBookings(data, tab)

    content =
      list.length === 0 ? (
        <p className="py-8 text-foreground/70">Nothing here.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {list.map((booking) => (
            <li key={booking.id}>
              <OwnerBookingCard
                booking={booking}
                timezone={timezone}
                now={new Date(dataUpdatedAt)}
                onDone={(message) => setDone((d) => ({ count: d.count + 1, message }))}
              />
            </li>
          ))}
        </ul>
      )
  }

  return (
    <section className="mt-6">
      <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold focus:outline-hidden">
        Bookings ({timezone})
      </h2>
      <p role="status" className="mt-1 text-sm text-foreground/70">
        {done.message}
      </p>
      <nav aria-label="Booking lists" className="mt-3 flex gap-4 text-sm font-medium">
        {OWNER_TABS.map((item) => (
          <Link
            key={item}
            to={{ pathname: ROUTES.businessBookings, search: `?tab=${item}` }}
            aria-current={item === tab ? 'page' : undefined}
            className={cn(
              item === tab ? 'text-primary underline underline-offset-4' : 'text-foreground/70',
            )}
          >
            {LABELS[item]}
          </Link>
        ))}
      </nav>
      {content}
    </section>
  )
}

export default function BusinessBookingsPage() {
  const { business } = useDashboardContext()
  return business ? <Bookings businessId={business.id} timezone={business.values.timezone} /> : null
}
