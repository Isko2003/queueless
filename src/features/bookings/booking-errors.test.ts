import { describe, expect, it } from 'vitest'

import { getBookingErrorMessage, getErrorCode } from './booking-errors'

describe('getBookingErrorMessage', () => {
  it.each([
    ['BK001', 'Please log in to book an appointment.'],
    ['BK002', 'This service is no longer available.'],
    ['BK003', 'This time is no longer available. Please choose another one.'],
    ['BK004', 'You cannot book your own business.'],
    ['BK005', 'You have too many pending requests. Wait for a reply or cancel one.'],
    ['BK006', 'Notes must be 500 characters or fewer.'],
    ['BK007', 'This appointment was not found.'],
    ['BK008', 'This appointment can no longer be changed.'],
    ['BK009', 'The window for changes has closed. Please contact the business.'],
    ['BK010', 'Choose a different time.'],
    ['BK011', 'This booking can no longer be changed that way.'],
  ])('returns the correct message for %s', (code, expected) => {
    expect(getBookingErrorMessage(code)).toBe(expected)
  })

  it('returns a fallback message for an unknown code', () => {
    expect(getBookingErrorMessage('UNKNOWN')).toBe(
      'We could not complete your booking. Please try again.',
    )
  })

  it('returns a fallback message when code is undefined', () => {
    expect(getBookingErrorMessage(undefined)).toBe(
      'We could not complete your booking. Please try again.',
    )
  })
})

describe('getErrorCode', () => {
  it.each([
    [{ code: 'BK003' }, 'BK003'],
    [null, undefined],
    ['BK003', undefined],
    [{}, undefined],
    [{ code: 1 }, undefined],
  ])('returns the correct code for %j', (error, expected) => {
    expect(getErrorCode(error)).toBe(expected)
  })
})
