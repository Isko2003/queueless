export function getWaitingWindowError(start: string, end: string): string | null {
  if (!start || !end) {
    return 'Set both times.'
  }
  if (end <= start) {
    return 'The end time must be after the start time.'
  }

  return null
}

export function getWaitingListErrorMessage(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error ? error.code : null

  if (code === '23505') {
    return 'You are already on the waiting list for this date.'
  }

  if (code === '42501') {
    return 'You cannot join the waiting list for this date.'
  }

  return 'We could not update the waiting list.'
}
