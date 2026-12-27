import { describe, expect, it } from 'vitest'
import { getServiceErrorMessage } from './service-errors'

describe('getServiceErrorMessage', () => {
  it('returns a duplicate name message for error code 23505', () => {
    expect(getServiceErrorMessage({ code: '23505' })).toBe(
      'A service with this name already exists.',
    )
  })

  it('returns a booking conflict message for error code 23503', () => {
    expect(getServiceErrorMessage({ code: '23503' })).toBe(
      'This service has bookings, so it cannot be deleted. Deactivate it instead.',
    )
  })

  it('returns a generic message for unknown error codes', () => {
    expect(getServiceErrorMessage({ code: '99999' })).toBe(
      'We could not save the change. Please try again.',
    )
  })

  it('returns a generic message for null', () => {
    expect(getServiceErrorMessage(null)).toBe('We could not save the change. Please try again.')
  })
})
