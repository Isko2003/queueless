import { formatTime } from '@/utils/format'
import { DAY_NAMES } from '../schedule'
import type { Schedule } from '../schedule-api'
import { useAddBreak, useRemoveBreak } from '../schedule-hooks'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Input } from '@/components/ui/Input'
import { useState } from 'react'

export function BreaksManager({
  businessId,
  breaks,
}: {
  businessId: string
  breaks: Schedule['breaks']
}) {
  const add = useAddBreak()
  const remove = useRemoveBreak()
  const [dayOfWeek, setDayOfWeek] = useState(1)
  const [startsAt, setStartsAt] = useState('13:00')
  const [endsAt, setEndsAt] = useState('14:00')
  const isValid = startsAt !== '' && endsAt > startsAt

  return (
    <div className="space-y-3">
      <ul className="space-y-2">
        {breaks.map((item) => {
          const label = `${DAY_NAMES[item.day_of_week - 1]} ${formatTime(item.start_time)} – ${formatTime(item.end_time)}`
          return (
            <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
              {label}
              <Button
                variant="ghost"
                size="sm"
                aria-label={`Remove break ${label}`}
                disabled={remove.isPending}
                onClick={() => remove.mutate(item.id)}
              >
                Remove
              </Button>
            </li>
          )
        })}
      </ul>

      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          if (isValid) add.mutate({ businessId, dayOfWeek, startsAt, endsAt })
        }}
      >
        <Select
          label="Day"
          value={dayOfWeek}
          onChange={(e) => setDayOfWeek(Number(e.target.value))}
        >
          {DAY_NAMES.map((name, index) => (
            <option key={name} value={index + 1}>
              {name}
            </option>
          ))}
        </Select>
        <Input
          label="From"
          type="time"
          value={startsAt}
          onChange={(e) => setStartsAt(e.target.value)}
        />
        <Input label="To" type="time" value={endsAt} onChange={(e) => setEndsAt(e.target.value)} />
        <Button type="submit" variant="outline" disabled={!isValid || add.isPending}>
          Add break
        </Button>
      </form>
      {(add.isError || remove.isError) && (
        <p role="alert" className="text-sm text-error-strong">
          We could not update the breaks.
        </p>
      )}
    </div>
  )
}
