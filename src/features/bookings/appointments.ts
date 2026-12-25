import type { Appointment } from './api'

export const APPOINTMENT_TABS = ['upcoming', 'history', 'cancelled'] as const
export type AppointmentTab = (typeof APPOINTMENT_TABS)[number]
export type CancelState = 'allowed' | 'too-late' | 'unavailable'
type Timed = Pick<Appointment, 'status' | 'startsAt'>

export const STATUS_LABELS: Record<Appointment['status'], string> = {
  pending: 'Waiting for confirmation',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
  completed: 'Completed',
  rejected: 'Rejected',
}

export function parseTabParam(value: string | null): AppointmentTab {
  return APPOINTMENT_TABS.find((tab) => tab === value) ?? 'upcoming'
}

export function getAppointmentTab({ status, startsAt }: Timed, now: Date): AppointmentTab {
  if (status === 'cancelled' || status === 'rejected') return 'cancelled'
  if (status === 'completed') return 'history'
  return Date.parse(startsAt) > now.getTime() ? 'upcoming' : 'history'
}

export function groupAppointments(list: Appointment[], now: Date) {
  const groups: Record<AppointmentTab, Appointment[]> = { upcoming: [], history: [], cancelled: [] }

  for (const item of list) groups[getAppointmentTab(item, now)].push(item)

  const time = (item: Appointment) => Date.parse(item.startsAt)

  groups.upcoming.sort((a, b) => time(a) - time(b))
  groups.history.sort((a, b) => time(b) - time(a))
  groups.cancelled.sort((a, b) => time(b) - time(a))
  return groups
}

export function getCancelState(appointment: Timed, noticeHours: number, now: Date): CancelState {
  if (
    (appointment.status !== 'pending' && appointment.status !== 'confirmed') ||
    Date.parse(appointment.startsAt) <= now.getTime()
  ) {
    return 'unavailable'
  }

  if (
    appointment.status === 'confirmed' &&
    Date.parse(appointment.startsAt) - now.getTime() < noticeHours * 60 * 60 * 1000
  ) {
    return 'too-late'
  }

  return 'allowed'
}
