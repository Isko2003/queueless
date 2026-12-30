import { getTicketParts } from '@/features/bookings/dates'

export function DateStub({ instant, timeZone }: { instant: string; timeZone: string }) {
  const { weekday, day, month, time } = getTicketParts(instant, timeZone)
  return (
    <p>
      <span className="block text-sm text-white/75">
        {weekday}, {month}
      </span>
      <span className="block font-display text-5xl font-extrabold">{day}</span>
      <span className="block text-xl font-semibold">{time}</span>
    </p>
  )
}
