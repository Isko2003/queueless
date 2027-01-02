import { describe, expect, it } from 'vitest'
import { getLoginErrorMessage } from './login-errors'

describe('getLoginErrorMessage', () => {
  it('returns an incorrect credentials message', () => {
    expect(getLoginErrorMessage('invalid_credentials')).toBe('Incorrect email or password.')
  })

  it('asks users to confirm their email', () => {
    expect(getLoginErrorMessage('email_not_confirmed')).toBe(
      'Confirm your email before logging in.',
    )
  })

  it('returns a rate limit message', () => {
    expect(getLoginErrorMessage('over_request_rate_limit')).toBe(
      'Too many attempts. Wait a minute and try again.',
    )
  })

  it('returns a generic message for unknown or missing error codes', () => {
    expect(getLoginErrorMessage('unknown_error')).toBe('We could not log you in. Please try again.')

    expect(getLoginErrorMessage(undefined)).toBe('We could not log you in. Please try again.')
  })
})
