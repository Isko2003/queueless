import { describe, expect, it } from 'vitest'
import type { Appointment } from '@/features/bookings/api'
import { getOwnerActions, getOwnerTab, parseOwnerTab, selectBookings } from './booking-actions'

const NOW = new Date('2026-12-27T10:00:00.000Z')

function createBooking(
  status: Appointment['status'],
  startsAt: string,
): Pick<Appointment, 'status' | 'startsAt'> {
  return { status, startsAt }
}

describe('getOwnerActions', () => {
  it('allows confirming and rejecting a future pending booking', () => {
    expect(getOwnerActions(createBooking('pending', '2026-12-27T11:00:00.000Z'), NOW)).toEqual([
      'confirmed',
      'rejected',
    ])
  })

  it('allows rejecting a past pending booking', () => {
    expect(getOwnerActions(createBooking('pending', '2026-12-27T09:00:00.000Z'), NOW)).toEqual([
      'rejected',
    ])
  })

  it('allows cancelling a future confirmed booking', () => {
    expect(getOwnerActions(createBooking('confirmed', '2026-12-27T11:00:00.000Z'), NOW)).toEqual([
      'cancelled',
    ])
  })

  it('allows completing a confirmed booking starting exactly now', () => {
    expect(getOwnerActions(createBooking('confirmed', '2026-12-27T10:00:00.000Z'), NOW)).toEqual([
      'completed',
    ])
  })

  it('allows completing a past confirmed booking', () => {
    expect(getOwnerActions(createBooking('confirmed', '2026-12-27T09:00:00.000Z'), NOW)).toEqual([
      'completed',
    ])
  })

  it('returns no actions for a completed booking', () => {
    expect(getOwnerActions(createBooking('completed', '2026-12-27T11:00:00.000Z'), NOW)).toEqual([])
  })

  it('returns no actions for a cancelled booking', () => {
    expect(getOwnerActions(createBooking('cancelled', '2026-12-27T11:00:00.000Z'), NOW)).toEqual([])
  })

  it('returns no actions for a rejected booking', () => {
    expect(getOwnerActions(createBooking('rejected', '2026-12-27T11:00:00.000Z'), NOW)).toEqual([])
  })
})

describe('getOwnerTab', () => {
  it.each([
    ['pending', 'requests'],
    ['confirmed', 'confirmed'],
    ['completed', 'history'],
    ['cancelled', 'history'],
    ['rejected', 'history'],
  ] as const)('puts %s bookings under %s', (status, tab) => {
    expect(getOwnerTab(status)).toBe(tab)
  })
})

describe('parseOwnerTab', () => {
  it.each(['requests', 'confirmed', 'history'] as const)('accepts the %s tab', (tab) => {
    expect(parseOwnerTab(tab)).toBe(tab)
  })

  it('defaults to requests for an invalid tab', () => {
    expect(parseOwnerTab('invalid')).toBe('requests')
  })

  it('defaults to requests when the value is null', () => {
    expect(parseOwnerTab(null)).toBe('requests')
  })
})

describe('selectBookings', () => {
  const bookings = [
    createBooking('pending', '2026-12-27T12:00:00.000Z'),
    createBooking('pending', '2026-12-27T11:00:00.000Z'),
    createBooking('confirmed', '2026-12-27T14:00:00.000Z'),
    createBooking('confirmed', '2026-12-27T13:00:00.000Z'),
    createBooking('completed', '2026-12-27T08:00:00.000Z'),
    createBooking('cancelled', '2026-12-27T07:00:00.000Z'),
  ]

  it('filters pending bookings and sorts them chronologically', () => {
    expect(selectBookings(bookings, 'requests')).toEqual([bookings[1], bookings[0]])
  })

  it('filters confirmed bookings and sorts them chronologically', () => {
    expect(selectBookings(bookings, 'confirmed')).toEqual([bookings[3], bookings[2]])
  })

  it('filters history bookings and sorts them in reverse chronological order', () => {
    expect(selectBookings(bookings, 'history')).toEqual([bookings[4], bookings[5]])
  })

  it('does not mutate the original bookings array', () => {
    const original = [...bookings]

    selectBookings(bookings, 'requests')

    expect(bookings).toEqual(original)
  })
})
