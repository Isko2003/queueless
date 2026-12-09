import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/cn'

type SlotState = 'available' | 'selected' | 'unavailable'

interface PreviewSlot {
  time: string
  state: SlotState
}

const SERVICES = [
  { name: 'Haircut', duration: '30 min', selected: true },
  { name: 'Beard trim', duration: '20 min', selected: false },
]

const DAYS = [
  { label: 'Mon', date: '14', selected: false },
  { label: 'Tue', date: '15', selected: true },
  { label: 'Wed', date: '16', selected: false },
  { label: 'Thu', date: '17', selected: false },
  { label: 'Fri', date: '18', selected: false },
]

const SLOTS: PreviewSlot[] = [
  { time: '09:00', state: 'available' },
  { time: '09:30', state: 'available' },
  { time: '10:00', state: 'selected' },
  { time: '10:30', state: 'unavailable' },
  { time: '11:00', state: 'available' },
  { time: '11:30', state: 'available' },
]

const slotClasses: Record<SlotState, string> = {
  available: 'border border-border',
  selected: 'bg-primary text-primary-foreground',
  unavailable: 'border border-border text-foreground/60 line-through',
}

export function BookingPreview() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none mx-auto w-full max-w-md rounded-2xl border border-border bg-surface p-5 shadow-xl select-none sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-foreground/60">Book an appointment</p>
          <p className="mt-0.5 font-semibold">Cedar &amp; Comb Barbers</p>
        </div>
        <Badge>Preview</Badge>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {SERVICES.map((service) => (
          <div
            key={service.name}
            className={cn(
              'rounded-lg border p-3 text-sm',
              service.selected ? 'border-primary bg-primary/5' : 'border-border',
            )}
          >
            <p className="font-medium">{service.name}</p>
            <p className="text-foreground/60">{service.duration}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-5 gap-2 text-center">
        {DAYS.map((day) => (
          <div
            key={day.label}
            className={cn(
              'rounded-lg py-2 text-sm',
              day.selected ? 'bg-primary text-primary-foreground' : 'border border-border',
            )}
          >
            <p className={day.selected ? 'text-primary-foreground/80' : 'text-foreground/60'}>
              {day.label}
            </p>
            <p className="font-semibold">{day.date}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {SLOTS.map((slot) => (
          <div
            key={slot.time}
            className={cn(
              'rounded-lg py-2 text-center text-sm font-medium',
              slotClasses[slot.state],
            )}
          >
            {slot.time}
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-lg bg-primary py-2.5 text-center text-sm font-medium text-primary-foreground">
        Confirm booking
      </div>
    </div>
  )
}
