import { useState } from 'react'
import { DAY_NAMES, getDayError, type DayForm } from '../schedule'
import { useSaveWorkingHours } from '../schedule-hooks'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export function WorkingHoursForm({
  businessId,
  initial,
}: {
  businessId: string
  initial: DayForm[]
}) {
  const [days, setDays] = useState(initial)
  const save = useSaveWorkingHours()
  const hasError = days.some((day) => getDayError(day) !== null)

  function update(dayOfWeek: number, change: Partial<DayForm>) {
    save.reset()
    setDays((list) =>
      list.map((day) => (day.dayOfWeek === dayOfWeek ? { ...day, ...change } : day)),
    )
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        if (!hasError) save.mutate({ businessId, days })
      }}
    >
      <ul className="divide-y divide-border">
        {days.map((day) => {
          const name = DAY_NAMES[day.dayOfWeek - 1]
          const error = getDayError(day)
          return (
            <li key={day.dayOfWeek} className="flex flex-wrap items-center gap-3 py-3">
              <label className="flex w-32 items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  className="size-4 accent-primary"
                  checked={day.isOpen}
                  onChange={(e) => update(day.dayOfWeek, { isOpen: e.target.checked })}
                />
                {name}
              </label>
              {day.isOpen ? (
                <div className="flex items-center gap-2">
                  <Input
                    type="time"
                    className="w-32"
                    aria-label={`${name} opens at`}
                    value={day.opensAt}
                    onChange={(e) => update(day.dayOfWeek, { opensAt: e.target.value })}
                  />
                  <span aria-hidden="true">–</span>
                  <Input
                    type="time"
                    className="w-32"
                    aria-label={`${name} closes at`}
                    value={day.closesAt}
                    onChange={(e) => update(day.dayOfWeek, { closesAt: e.target.value })}
                  />
                </div>
              ) : (
                <span className="text-sm text-foreground/70">Closed</span>
              )}
              {error && (
                <p role="alert" className="w-full text-sm text-error-strong">
                  {error}
                </p>
              )}
            </li>
          )
        })}
      </ul>
      {save.isError && (
        <p role="alert" className="text-sm text-error-strong">
          We could not save the hours.
        </p>
      )}
      <p role="status" className="text-sm text-foreground/70">
        {save.isSuccess ? 'Working hours saved.' : ''}
      </p>
      <Button type="submit" className="mt-2" disabled={hasError || save.isPending}>
        {save.isPending ? 'Saving…' : 'Save hours'}
      </Button>
    </form>
  )
}
