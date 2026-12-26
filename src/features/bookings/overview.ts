import type { Appointment } from './api'
import { getAppointmentTab, groupAppointments } from './appointments'

export interface AppointmentStats {
  upcoming: number
  awaiting: number
  completed: number
  cancelled: number
}

export const ACTIVITY_LABELS: Record<Appointment['status'], string> = {
  pending: 'Requested',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
  completed: 'Completed',
  rejected: 'Rejected',
}

export function getAppointmentStats(list: Appointment[], now: Date): AppointmentStats {
  const upcoming = list.filter((appointment) => getAppointmentTab(appointment, now) === 'upcoming')

  return {
    upcoming: upcoming.length,
    awaiting: upcoming.filter((appointment) => appointment.status === 'pending').length,
    completed: list.filter((appointment) => appointment.status === 'completed').length,
    cancelled: list.filter(
      (appointment) => appointment.status === 'cancelled' || appointment.status === 'rejected',
    ).length,
  }
}

export function getNextAppointment(list: Appointment[], now: Date): Appointment | undefined {
  return groupAppointments(list, now).upcoming[0]
}

export function getRecentActivity(list: Appointment[], limit = 5): Appointment[] {
  return [...list].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)).slice(0, limit)
}
