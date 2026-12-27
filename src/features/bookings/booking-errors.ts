const MESSAGES = new Map([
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
])

export function getBookingErrorMessage(
  code: string | undefined,
  fallback = 'We could not complete your booking. Please try again.',
): string {
  return MESSAGES.get(code ?? '') ?? fallback
}

export function getErrorCode(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null) {
    return undefined
  }

  if (!('code' in error) || typeof error.code !== 'string') {
    return undefined
  }

  return error.code
}
