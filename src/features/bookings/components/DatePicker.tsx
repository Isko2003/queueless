import { useId, useState } from 'react'
import { formatDate, isoWeekday } from '../dates'
import { Input } from '@/components/ui/Input'

interface DatePickerProps {
  days: string[]
  value: string
  min: string
  max: string
  openWeekDays: Set<number>
  onChange: (date: string) => void
}

export function DatePicker({ days, value, min, max, openWeekDays, onChange }: DatePickerProps) {
  const name = useId()
  const [draft, setDraft] = useState(value)
  const [synced, setSynced] = useState(value)
  if (synced !== value) {
    setSynced(value)
    setDraft(value)
  }

  return (
    <div className="space-y-4">
      <fieldset className="min-w-0">
        <legend className="sr-only">Choose a date</legend>
        <div className="flex gap-2 overflow-x-auto p-1">
          {days.map((day) => {
            const isOpen = openWeekDays.has(isoWeekday(day))
            return (
              <label
                key={day}
                className="relative flex min-w-16 shrink-0 cursor-pointer flex-col items-center rounded-md border-[1.5px] border-border-strong bg-surface px-3 py-2 text-sm has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-primary has-disabled:cursor-not-allowed has-disabled:bg-[repeating-linear-gradient(135deg,var(--color-border)_0_2px,transparent_2px_8px)] has-disabled:text-muted"
              >
                <input
                  type="radio"
                  name={name}
                  className="sr-only"
                  checked={day === value}
                  disabled={!isOpen}
                  onChange={() => onChange(day)}
                />
                <span>{formatDate(day, { weekday: 'short' })}</span>
                <span className="text-lg font-semibold">{formatDate(day, { day: 'numeric' })}</span>
                <span>{formatDate(day, { month: 'short' })}</span>
                {!isOpen && <span className="sr-only">Closed</span>}
              </label>
            )
          })}
        </div>
      </fieldset>
      <Input
        type="date"
        label="Or pick another date"
        min={min}
        max={max}
        value={draft}
        onChange={(event) => {
          const next = event.target.value
          setDraft(next)
          if (next >= min && next <= max) onChange(next)
        }}
      />
    </div>
  )
}
