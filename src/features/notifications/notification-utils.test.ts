import { describe, expect, it } from 'vitest'
import { ROUTES } from '@/constants/routes'
import { formatUnreadCount, getNotificationPath } from './notification-utils'

describe('formatUnreadCount', () => {
  it('returns an empty string when count is zero', () => {
    expect(formatUnreadCount(0)).toBe('')
  })

  it('returns the count as a string when it is between 1 and 99', () => {
    expect(formatUnreadCount(25)).toBe('25')
  })

  it('returns 99+ when count exceeds 99', () => {
    expect(formatUnreadCount(100)).toBe('99+')
  })
})

describe('getNotificationPath', () => {
  it('returns null when appointmentId is null', () => {
    expect(getNotificationPath({ appointmentId: null, customerId: 'user-1' }, 'user-1')).toBeNull()
  })

  it('returns the confirmation route when the current user is the customer', () => {
    expect(
      getNotificationPath({ appointmentId: 'appointment-123', customerId: 'user-1' }, 'user-1'),
    ).toBe(ROUTES.confirmation('appointment-123'))
  })

  it('returns the business bookings route when the current user is the owner', () => {
    expect(
      getNotificationPath(
        { appointmentId: 'appointment-123', customerId: 'customer-1' },
        'owner-1',
      ),
    ).toBe(ROUTES.businessBookings)
  })
})
