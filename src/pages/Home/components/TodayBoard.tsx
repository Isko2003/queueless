import { cn } from '@/lib/cn'

const TIMES = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30']
const ROWS = [
  { name: 'Cedar & Comb Barbers', states: 'bfsfbffb' },
  { name: 'Lumina Beauty Lounge', states: 'ffbbffbf' },
  { name: 'Brightwave Dental Clinic', states: 'bbffbfff' },
]
const STATES: Record<string, string> = {
  f: 'border-[1.5px] border-primary text-primary',
  b: 'bg-[repeating-linear-gradient(135deg,var(--color-border)_0_2px,transparent_2px_8px)] text-muted',
  s: 'bg-primary text-primary-foreground',
}

export function TodayBoard() {
  return (
    <figure className="mt-12 rounded-xl border border-border bg-surface p-4 sm:p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-display text-xl font-bold">A day at a glance</span>
        <span className="text-sm text-muted">
          Sample schedule. Striped is taken, solid is your pick.
        </span>
      </figcaption>
      <ul aria-hidden="true" className="mt-5 space-y-3">
        {ROWS.map((row) => (
          <li key={row.name} className="grid gap-2 md:grid-cols-[13rem_1fr] md:items-center">
            <span className="text-sm font-semibold">{row.name}</span>
            <span className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
              {TIMES.map((time, index) => (
                <span
                  key={time}
                  className={cn(
                    'relative rounded-md py-2.5 text-center text-xs font-semibold',
                    STATES[row.states[index]],
                    index >= 4 && 'hidden sm:block',
                    index === 2 &&
                      'before:absolute before:-inset-y-1.5 before:-left-1 before:w-0.5 before:bg-now',
                  )}
                >
                  {time}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  )
}
