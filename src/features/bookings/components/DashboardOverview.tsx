import { useId } from 'react'
import type { Appointment } from '../api'
import { getAppointmentStats, getNextAppointment } from '../overview'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { StatTile } from '@/components/ui/StatTile'
import { ROUTES } from '@/constants/routes'
import { Ticket } from '@/components/ui/Ticket'
import { DateStub } from './DateStub'

const STATS = [
  ['upcoming', 'Upcoming'],
  ['awaiting', 'Awaiting confirmation'],
  ['completed', 'Completed'],
  ['cancelled', 'Cancelled'],
] as const

interface DashboardOverviewProps {
  appointments: Appointment[] | undefined
  now: Date
}

export function DashboardOverview({ appointments, now }: DashboardOverviewProps) {
  const headingId = useId()
  const stats = appointments && getAppointmentStats(appointments, now)
  const next = appointments && getNextAppointment(appointments, now)

  return (
    <section aria-labelledby={headingId} className="mt-6">
      <h2 id={headingId} className="sr-only">
        Overview
      </h2>
      {next && (
        <div className="mb-3">
          <Ticket
            stub={<DateStub instant={next.startsAt} timeZone={next.business?.timezone ?? 'UTC'} />}
          >
            <h3 className="text-sm text-muted">Next appointment</h3>
            <p className="font-display text-xl font-bold">{next.serviceName ?? 'Service'}</p>
            {next.business && <p className="text-muted">{next.business.name}</p>}
            <ButtonLink
              to={ROUTES.confirmation(next.id)}
              variant="outline"
              size="sm"
              className="mt-3"
            >
              View details
            </ButtonLink>
          </Ticket>
        </div>
      )}
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {STATS.map(([key, label]) => (
          <StatTile key={key} label={label} value={stats ? stats[key] : '–'} />
        ))}
      </dl>
    </section>
  )
}
