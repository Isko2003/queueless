import type { WorkingDay } from '@/features/businesses/types'

const DAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const

interface WorkingHoursListProps {
  week: WorkingDay[]
  hasWorkingHours: boolean
  timezone: string
  weekday: number
}

export function WorkingHoursList({
  week,
  hasWorkingHours,
  timezone,
  weekday,
}: WorkingHoursListProps) {
  if (!hasWorkingHours) {
    return <p className="text-sm text-muted">Working hours have not been set yet.</p>
  }

  return (
    <div>
      <dl>
        {week.map((day) => {
          const isToday = day.dayOfWeek === weekday

          return (
            <div
              key={day.dayOfWeek}
              aria-current={isToday ? 'date' : undefined}
              className={`flex justify-between gap-4 border-b border-foreground/10 py-3 text-sm last:border-b-0 ${
                isToday ? 'bg-mint' : ''
              }`}
            >
              <dt className="font-medium">{DAY_NAMES[day.dayOfWeek - 1]}</dt>
              <dd className="text-right">
                {day.isOpen ? (
                  <>
                    <span>
                      {day.opensAt} – {day.closesAt}
                    </span>
                    {day.breaks.map((item) => (
                      <span
                        key={`${item.startsAt}-${item.endsAt}`}
                        className="block text-xs text-muted"
                      >
                        Break {item.startsAt} – {item.endsAt}
                      </span>
                    ))}
                  </>
                ) : (
                  <span className="text-muted">Closed</span>
                )}
              </dd>
            </div>
          )
        })}
      </dl>

      <p className="mt-3 text-xs text-muted">
        Times are in the business's local time ({timezone}).
      </p>
    </div>
  )
}
