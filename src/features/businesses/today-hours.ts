import type { WorkingDay } from './types'

export function getTodayHours(week: WorkingDay[], weekday: number): string {
  const today = week.find((day) => day.dayOfWeek === weekday)

  if (!today || !today.isOpen || !today.opensAt || !today.closesAt) {
    return 'Closed today'
  }

  return `Today ${today.opensAt} – ${today.closesAt}`
}
