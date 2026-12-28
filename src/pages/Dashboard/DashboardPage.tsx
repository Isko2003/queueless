import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import {
  APPOINTMENT_TABS,
  groupAppointments,
  parseTabParam,
} from '@/features/bookings/appointments'
import { AppointmentCard } from '@/features/bookings/components/AppointmentCard'
import { DashboardOverview } from '@/features/bookings/components/DashboardOverview'
import { RecentActivity } from '@/features/bookings/components/RecentActivity'
import { useMyAppointments } from '@/features/bookings/use-my-appointments'
import { WaitingListSection } from '@/features/waiting-list/components/WaitingListSection'
import { cn } from '@/lib/cn'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useSearchParams } from 'react-router'

const LABELS = { upcoming: 'Upcoming', history: 'History', cancelled: 'Cancelled' }
const EMPTY = {
  upcoming: 'You have no upcoming appointments.',
  history: 'No past appointments yet.',
  cancelled: 'Nothing has been cancelled.',
}

export default function DashboardPage() {
  const [searchParams] = useSearchParams()
  const tab = parseTabParam(searchParams.get('tab'))
  const { data, isPending, isError, isPaused, refetch, dataUpdatedAt } = useMyAppointments()
  const now = new Date(dataUpdatedAt)
  const [cancelledCount, setCancelledCount] = useState(0)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (cancelledCount > 0) headingRef.current?.focus()
  }, [cancelledCount])

  const groups = data && groupAppointments(data, now)

  let content: ReactNode
  if (isError) {
    content = (
      <ErrorState message="We could not load your appointments." onRetry={() => void refetch()} />
    )
  } else if (isPending || !groups) {
    content = isPaused ? <p className="mt-6">You appear to be offline.</p> : <PageLoader />
  } else if (groups[tab].length === 0) {
    content = (
      <div className="py-12 text-center">
        <p className="text-foreground/70">{EMPTY[tab]}</p>
        {tab === 'upcoming' && (
          <ButtonLink to={ROUTES.explore} className="mt-5">
            Browse businesses
          </ButtonLink>
        )}
      </div>
    )
  } else {
    content = (
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {groups[tab].map((item) => (
          <li key={item.id}>
            <AppointmentCard
              appointment={item}
              now={now}
              onCancelled={() => setCancelledCount((count) => count + 1)}
            />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <Container className="py-10">
      <title>Your appointments – QueueLess</title>
      <div className="flex items-center justify-between gap-4">
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-3xl font-bold tracking-tight focus:outline-hidden"
        >
          Your appointments
        </h1>

        <ButtonLink to={ROUTES.profile} variant="outline">
          Profile
        </ButtonLink>
      </div>

      <p role="status" className="sr-only">
        {cancelledCount > 0 ? 'Appointment cancelled.' : ''}
      </p>

      <DashboardOverview appointments={data} now={now} />

      <h2 className="mt-10 text-xl font-semibold">Appointments</h2>

      <nav aria-label="Appointment lists" className="mt-3 flex gap-1 border-b border-border">
        {APPOINTMENT_TABS.map((item) => (
          <Link
            key={item}
            to={{ pathname: ROUTES.dashboard, search: item === 'upcoming' ? '' : `?tab=${item}` }}
            aria-current={item === tab ? 'page' : undefined}
            className={cn(
              'border-b-2 px-3 py-2 text-sm font-medium',
              item === tab
                ? 'border-primary text-primary'
                : 'border-transparent text-foreground/70',
            )}
          >
            {LABELS[item]}
            {groups ? ` (${groups[item].length})` : ''}
          </Link>
        ))}
      </nav>
      {content}

      <WaitingListSection />

      {data && <RecentActivity appointments={data} />}
    </Container>
  )
}
