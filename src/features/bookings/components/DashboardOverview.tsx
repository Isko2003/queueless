import { useId } from 'react'
import type { Appointment } from '../api'
import { getAppointmentStats, getNextAppointment } from '../overview'
import { formatDateTime } from '../dates'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'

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
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {STATS.map(([key, label]) => (
          <div
            key={key}
            className="flex flex-col-reverse justify-end rounded-xl border border-border bg-surface p-4"
          >
            <dt className="text-sm text-foreground/70">{label}</dt>
            <dd className="text-2xl font-bold">{stats ? stats[key] : '–'}</dd>
          </div>
        ))}
      </dl>
      {next && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/40 bg-primary/5 p-4">
          <div>
            <h3 className="font-semibold">Next appointment</h3>
            <p className="text-sm">
              {next.serviceName ?? 'Service'}
              {next.business ? ` at ${next.business.name}` : ''}
            </p>
            <p className="text-sm text-foreground/70">
              {formatDateTime(next.startsAt, next.business?.timezone ?? 'UTC')} (
              {next.business?.timezone ?? 'UTC'})
            </p>
          </div>
          <ButtonLink to={ROUTES.confirmation(next.id)} variant="outline" size="sm">
            View details
          </ButtonLink>
        </div>
      )}
    </section>
  )
}
