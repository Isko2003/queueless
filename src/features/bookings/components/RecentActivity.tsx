import { Link } from 'react-router'
import type { Appointment } from '../api'
import { ACTIVITY_LABELS, getRecentActivity } from '../overview'
import { ROUTES } from '@/constants/routes'

const activityTime = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' })

export function RecentActivity({ appointments }: { appointments: Appointment[] }) {
  const items = getRecentActivity(appointments)
  if (items.length === 0) return null

  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold">Recent activity</h2>
      <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-surface">
        {items.map((item) => (
          <li key={item.id} className="flex flex-wrap justify-between gap-2 p-4 text-sm">
            <Link
              to={ROUTES.confirmation(item.id)}
              className="font-medium text-primary hover:underline"
            >
              {ACTIVITY_LABELS[item.status]}: {item.serviceName ?? 'Service'}
            </Link>
            <time dateTime={item.updatedAt} className="text-foreground/70">
              {activityTime.format(new Date(item.updatedAt))}
            </time>
          </li>
        ))}
      </ul>
    </section>
  )
}
