import type { Appointment } from '../bookings/api'
import { todayInTimeZone } from '../bookings/dates'

export type OwnerAction = 'confirmed' | 'rejected' | 'cancelled' | 'completed'
export const OWNER_TABS = ['requests', 'confirmed', 'history'] as const
export type OwnerTab = (typeof OWNER_TABS)[number]
type Timed = Pick<Appointment, 'status' | 'startsAt'>

export function parseOwnerTab(value: string | null): OwnerTab {
  return OWNER_TABS.find((tab) => tab === value) ?? 'requests'
}

export function getOwnerTab(status: Appointment['status']): OwnerTab {
  if (status === 'pending') return 'requests'
  return status === 'confirmed' ? 'confirmed' : 'history'
}

export function selectBookings<T extends Timed>(list: T[], tab: OwnerTab): T[] {
  const direction = tab === 'history' ? -1 : 1
  return list
    .filter((item) => getOwnerTab(item.status) === tab)
    .sort((a, b) => direction * (Date.parse(a.startsAt) - Date.parse(b.startsAt)))
}

export function getOwnerActions({ status, startsAt }: Timed, now: Date): OwnerAction[] {
  const isFuture = Date.parse(startsAt) > now.getTime()

  if (status === 'pending') {
    return isFuture ? ['confirmed', 'rejected'] : ['rejected']
  }

  if (status === 'confirmed') {
    return isFuture ? ['cancelled'] : ['completed']
  }

  return []
}

export function getDayAgenda<T extends Timed>(list: T[], now: Date, timeZone: string): T[] {
  const today = todayInTimeZone(timeZone, now)

  return list
    .filter((item) => {
      const isRelevantStatus =
        item.status === 'pending' || item.status === 'confirmed' || item.status === 'completed'

      return isRelevantStatus && todayInTimeZone(timeZone, new Date(item.startsAt)) === today
    })
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))
}
