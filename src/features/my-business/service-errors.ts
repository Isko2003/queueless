import { getErrorCode } from '@/features/bookings/booking-errors'

export function getServiceErrorMessage(error: unknown): string {
  const code = getErrorCode(error)

  switch (code) {
    case '23505':
      return 'A service with this name already exists.'

    case '23503':
      return 'This service has bookings, so it cannot be deleted. Deactivate it instead.'

    default:
      return 'We could not save the change. Please try again.'
  }
}
