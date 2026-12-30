import { useId } from 'react'
import type { TimeSlot } from '../api'
import { formatSlotTime } from '../dates'

interface SlotPickerProps {
  slots: TimeSlot[]
  timezone: string
  selectedStart: string | null
  onSelect: (startsAt: string) => void
}

export function SlotPicker({ slots, timezone, selectedStart, onSelect }: SlotPickerProps) {
  const name = useId()

  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Choose a time</legend>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {slots.map((slot) => (
          <label
            key={slot.startsAt}
            className="relative cursor-pointer rounded-md border-[1.5px] border-primary bg-surface py-3 text-center text-sm font-semibold text-primary hover:bg-mint has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary"
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={slot.startsAt === selectedStart}
              onChange={() => onSelect(slot.startsAt)}
            />
            {formatSlotTime(slot.startsAt, timezone)}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
