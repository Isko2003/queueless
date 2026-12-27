import { describe, expect, it } from 'vitest'
import type { Appointment } from '@/features/bookings/api'
import {
  getAppointmentStats,
  getNextAppointment,
  getRecentActivity,
} from '@/features/bookings/overview'

const now = new Date('2026-12-27T12:00:00Z')

function make(id: string, overrides: Partial<Appointment> = {}): Appointment {
  return {
    id,
    status: 'confirmed',
    startsAt: '2026-12-29T09:00:00Z',
    updatedAt: '2026-12-20T09:00:00Z',
    serviceId: 's1',
    serviceName: 'Haircut',
    durationMinutes: 30,
    totalPrice: 15,
    business: null,
    statusReason: null,
    ...overrides,
  }
}

describe('getNextAppointment', () => {
  it('returns the nearest upcoming one', () => {
    const list = [make('b', { startsAt: '2026-12-30T09:00:00Z' }), make('a')]
    expect(getNextAppointment(list, now)?.id).toBe('a')
  })

  it('ignores cancelled and past ones', () => {
    const list = [
      make('x', { status: 'cancelled' }),
      make('y', { startsAt: '2026-12-01T09:00:00Z' }),
      make('z', { startsAt: '2026-12-31T09:00:00Z' }),
    ]
    expect(getNextAppointment(list, now)?.id).toBe('z')
  })

  it('returns undefined for an empty list', () => {
    expect(getNextAppointment([], now)).toBeUndefined()
  })
})

describe('getRecentActivity', () => {
  const list = [make('old'), make('new', { updatedAt: '2026-12-26T09:00:00Z' })]

  it('puts the latest change first', () => {
    expect(getRecentActivity(list).map((item) => item.id)).toEqual(['new', 'old'])
  })

  it('respects the limit', () => {
    expect(getRecentActivity(list, 1)).toHaveLength(1)
  })

  it('does not reorder the input', () => {
    getRecentActivity(list)
    expect(list[0].id).toBe('old')
  })
})

describe('getAppointmentStats', () => {
  it('returns zero for an empty list', () => {
    expect(getAppointmentStats([], now)).toEqual({
      upcoming: 0,
      awaiting: 0,
      completed: 0,
      cancelled: 0,
    })
  })

  it('counts mixed appointment statuses correctly', () => {
    const list = [
      make('1', { status: 'pending' }),
      make('2', { status: 'confirmed' }),
      make('3', { status: 'completed' }),
      make('4', { status: 'cancelled' }),
      make('5', { status: 'rejected' }),
    ]

    expect(getAppointmentStats(list, now)).toEqual({
      upcoming: 2,
      awaiting: 1,
      completed: 1,
      cancelled: 2,
    })
  })

  it('does not count past pending appointments as upcoming or awaiting', () => {
    const list = [
      make('1', {
        status: 'pending',
        startsAt: '2026-12-26T09:00:00Z',
      }),
    ]

    expect(getAppointmentStats(list, now)).toEqual({
      upcoming: 0,
      awaiting: 0,
      completed: 0,
      cancelled: 0,
    })
  })
})
