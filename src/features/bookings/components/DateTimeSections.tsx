import type { ReactNode } from 'react'
import type { SlotSelection } from '../use-slot-selection'
import { ErrorState } from '@/components/common/ErrorState'
import { SlotPicker } from './SlotPicker'
import { DatePicker } from './DatePicker'

export function DateTimeSections({
  selection,
  timezone,
}: {
  selection: SlotSelection
  timezone: string
}) {
  const { slots } = selection

  let times: ReactNode
  if (slots.error) {
    times = (
      <ErrorState message="We could not load free times." onRetry={() => void slots.refetch()} />
    )
  } else if (slots.isPending) {
    times = (
      <p role="status" className="text-sm text-foreground/70">
        {slots.isPaused ? 'You appear to be offline.' : 'Loading free times…'}
      </p>
    )
  } else if (slots.data.length === 0) {
    times = (
      <p role="status" className="text-sm">
        No free times on this day. Try another date.
      </p>
    )
  } else {
    times = (
      <SlotPicker
        slots={slots.data}
        timezone={timezone}
        selectedStart={selection.selectedStart}
        onSelect={selection.setSelectedStart}
      />
    )
  }

  return (
    <div className="min-w-0 space-y-8">
      <section>
        <h2 className="mb-3 text-xl font-semibold">Date</h2>
        <DatePicker
          days={selection.days}
          value={selection.date}
          min={selection.min}
          max={selection.max}
          openWeekDays={selection.openWeekdays}
          onChange={selection.setDate}
        />
      </section>
      <section>
        <h2 className="mb-1 text-xl font-semibold">Time</h2>
        <p className="mb-3 text-sm text-foreground/70">Business local time ({timezone}).</p>
        {times}
      </section>
    </div>
  )
}
