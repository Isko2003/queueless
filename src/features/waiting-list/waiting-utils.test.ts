import { describe, expect, it } from 'vitest'
import { getWaitingListErrorMessage, getWaitingWindowError } from './waiting-utils'

describe('getWaitingWindowError', () => {
  it('returns an error when either time is missing', () => {
    expect(getWaitingWindowError('', '')).toBe('Set both times.')
  })

  it('returns an error when the end time is not after the start time', () => {
    expect(getWaitingWindowError('10:00', '10:00')).toBe(
      'The end time must be after the start time.',
    )
  })

  it('returns null when the end time is after the start time', () => {
    expect(getWaitingWindowError('09:00', '10:00')).toBeNull()
  })
})

describe('getWaitingListErrorMessage', () => {
  it('returns a duplicate entry message for 23505', () => {
    expect(getWaitingListErrorMessage({ code: '23505' })).toBe(
      'You are already on the waiting list for this date.',
    )
  })

  it('returns a permission message for 42501', () => {
    expect(getWaitingListErrorMessage({ code: '42501' })).toBe(
      'You cannot join the waiting list for this date.',
    )
  })

  it('returns a generic message for unknown errors', () => {
    expect(getWaitingListErrorMessage(new Error('Something went wrong'))).toBe(
      'We could not update the waiting list.',
    )
  })
})
