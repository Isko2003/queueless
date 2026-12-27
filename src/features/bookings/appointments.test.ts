import { describe, expect, it } from 'vitest'
import { getAppointmentTab, getCancelState, groupAppointments, parseTabParam } from './appointments'
import type { Appointment } from './api'

describe('getCancelState', () => {
  const now = new Date('2026-12-25T12:00:00.000Z')

  it('allows a future pending appointment regardless of notice hours', () => {
    expect(
      getCancelState({ status: 'pending', startsAt: '2026-12-25T13:00:00.000Z' }, 24, now),
    ).toBe('allowed')
  })

  it('allows a confirmed appointment outside the notice window', () => {
    expect(
      getCancelState({ status: 'confirmed', startsAt: '2026-12-26T13:00:00.000Z' }, 24, now),
    ).toBe('allowed')
  })

  it('allows a confirmed appointment exactly at the notice boundary', () => {
    expect(
      getCancelState({ status: 'confirmed', startsAt: '2026-12-26T12:00:00.000Z' }, 24, now),
    ).toBe('allowed')
  })

  it('rejects a confirmed appointment inside the notice window', () => {
    expect(
      getCancelState({ status: 'confirmed', startsAt: '2026-12-26T11:59:59.999Z' }, 24, now),
    ).toBe('too-late')
  })

  it.each(['cancelled', 'completed', 'rejected'] as const)(
    'rejects cancellation for %s appointments',
    (status) => {
      expect(getCancelState({ status, startsAt: '2026-12-26T13:00:00.000Z' }, 24, now)).toBe(
        'unavailable',
      )
    },
  )

  it('rejects an appointment that starts now', () => {
    expect(getCancelState({ status: 'pending', startsAt: now.toISOString() }, 0, now)).toBe(
      'unavailable',
    )
  })

  it('rejects an appointment in the past', () => {
    expect(
      getCancelState({ status: 'pending', startsAt: '2026-12-25T11:59:59.999Z' }, 0, now),
    ).toBe('unavailable')
  })
})

describe('getAppointmentTab', () => {
  const now = new Date('2026-12-25T12:00:00.000Z')

  it.each([
    ['pending', '2026-12-26T12:00:00.000Z', 'upcoming'],
    ['confirmed', '2026-12-26T12:00:00.000Z', 'upcoming'],
    ['pending', '2026-12-24T12:00:00.000Z', 'history'],
    ['confirmed', '2026-12-24T12:00:00.000Z', 'history'],
    ['completed', '2026-12-26T12:00:00.000Z', 'history'],
    ['cancelled', '2026-12-26T12:00:00.000Z', 'cancelled'],
    ['rejected', '2026-12-26T12:00:00.000Z', 'cancelled'],
  ] as const)('%s appointment starting at %s belongs to %s', (status, startsAt, expected) => {
    expect(getAppointmentTab({ status, startsAt }, now)).toBe(expected)
  })
})

describe('groupAppointments', () => {
  it('groups appointments and sorts them by start time', () => {
    const now = new Date('2026-12-25T12:00:00.000Z')

    const appointments: Appointment[] = [
      {
        id: '1',
        status: 'confirmed',
        startsAt: '2026-12-27T12:00:00.000Z',
        updatedAt: '2026-12-20T09:00:00.000Z',
        durationMinutes: 30,
        totalPrice: 20,
        serviceName: 'Haircut',
        serviceId: 'service-1',
        business: {
          name: 'Test Business',
          slug: 'test-business',
          timezone: 'Asia/Baku',
          cancellationNoticeHours: 24,
        },
        statusReason: null,
      },
      {
        id: '2',
        status: 'completed',
        startsAt: '2026-12-23T12:00:00.000Z',
        updatedAt: '2026-12-20T09:00:00.000Z',
        durationMinutes: 30,
        totalPrice: 20,
        serviceName: 'Haircut',
        serviceId: 'service-1',
        business: {
          name: 'Test Business',
          slug: 'test-business',
          timezone: 'Asia/Baku',
          cancellationNoticeHours: 24,
        },
        statusReason: null,
      },
      {
        id: '3',
        status: 'pending',
        startsAt: '2026-12-26T12:00:00.000Z',
        updatedAt: '2026-12-20T09:00:00.000Z',
        durationMinutes: 30,
        totalPrice: 20,
        serviceName: 'Haircut',
        serviceId: 'service-1',
        business: {
          name: 'Test Business',
          slug: 'test-business',
          timezone: 'Asia/Baku',
          cancellationNoticeHours: 24,
        },
        statusReason: null,
      },
      {
        id: '4',
        status: 'cancelled',
        startsAt: '2026-12-24T12:00:00.000Z',
        updatedAt: '2026-12-20T09:00:00.000Z',
        durationMinutes: 30,
        totalPrice: 20,
        serviceName: 'Haircut',
        serviceId: 'service-1',
        business: {
          name: 'Test Business',
          slug: 'test-business',
          timezone: 'Asia/Baku',
          cancellationNoticeHours: 24,
        },
        statusReason: null,
      },
      {
        id: '5',
        status: 'confirmed',
        startsAt: '2026-12-22T12:00:00.000Z',
        updatedAt: '2026-12-20T09:00:00.000Z',
        durationMinutes: 30,
        totalPrice: 20,
        serviceName: 'Haircut',
        serviceId: 'service-1',
        business: {
          name: 'Test Business',
          slug: 'test-business',
          timezone: 'Asia/Baku',
          cancellationNoticeHours: 24,
        },
        statusReason: null,
      },
    ]

    const groups = groupAppointments(appointments, now)

    expect(groups.upcoming.map((item) => item.id)).toEqual(['3', '1'])
    expect(groups.history.map((item) => item.id)).toEqual(['2', '5'])
    expect(groups.cancelled.map((item) => item.id)).toEqual(['4'])
  })
})

describe('parseTabParam', () => {
  it.each([
    [null, 'upcoming'],
    ['history', 'history'],
    ['cancelled', 'cancelled'],
    ['nope', 'upcoming'],
  ] as const)('parses %s as %s', (value, expected) => {
    expect(parseTabParam(value)).toBe(expected)
  })
})
