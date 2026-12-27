import { formatTime } from '@/utils/format'

export const DAY_NAMES = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

export interface DayForm {
  dayOfWeek: number
  isOpen: boolean
  opensAt: string
  closesAt: string
}

interface HoursRow {
  day_of_week: number
  opening_time: string | null
  closing_time: string | null
  is_closed: boolean
}

export function toWeekForm(rows: HoursRow[]): DayForm[] {
  return DAY_NAMES.map((_name, index) => {
    const row = rows.find((item) => item.day_of_week === index + 1)
    return {
      dayOfWeek: index + 1,
      isOpen: row !== undefined && !row.is_closed,
      opensAt: row?.opening_time ? formatTime(row.opening_time) : '09:00',
      closesAt: row?.closing_time ? formatTime(row.closing_time) : '18:00',
    }
  })
}

export function getDayError(day: DayForm): string | null {
  if (!day.isOpen) return null

  if (!day.opensAt || !day.closesAt) {
    return 'Set both times.'
  }

  if (day.closesAt <= day.opensAt) {
    return 'Closing must be after opening.'
  }

  return null
}
