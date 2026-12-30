export const BOOKING_HORIZON_DAYS = 90
export const STRIP_DAYS = 24

const toUtc = (date: string) => new Date(`${date}T00:00:00Z`)

export function todayInTimeZone(timeZone: string, now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((p) => p.type === type)?.value
  return `${part('year')}-${part('month')}-${part('day')}`
}

export function addDays(date: string, days: number): string {
  const result = toUtc(date)
  result.setUTCDate(result.getUTCDate() + days)
  return result.toISOString().slice(0, 10)
}

export function isoWeekday(date: string): number {
  return toUtc(date).getUTCDay() || 7
}

export function formatDate(date: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...options }).format(toUtc(date))
}

export function formatSlotTime(instant: string, timeZone: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date(instant))
}

export function parseDateParam(value: string | null, min: string, max: string): string | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null
  }

  const date = new Date(`${value}T00:00:00Z`)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  if (date.toISOString().slice(0, 10) !== value) {
    return null
  }

  if (value < min || value > max) {
    return null
  }

  return value
}

export function getTicketParts(
  instant: string,
  timeZone: string,
): {
  weekday: string
  day: string
  month: string
  time: string
} {
  const date = todayInTimeZone(timeZone, new Date(instant))

  return {
    weekday: formatDate(date, { weekday: 'short' }),
    day: formatDate(date, { day: '2-digit' }),
    month: formatDate(date, { month: 'short' }),
    time: formatSlotTime(instant, timeZone),
  }
}

export function formatDateTime(instant: string, timeZone: string): string {
  const date = todayInTimeZone(timeZone, new Date(instant))
  const day = formatDate(date, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  return `${day}, ${formatSlotTime(instant, timeZone)}`
}
