import type { Appointment } from '../bookings/api'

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
