export interface ResultsStatusInput {
  isPending: boolean
  isError: boolean
  isPaused: boolean
  isPlaceholderData: boolean
  total: number | undefined
  itemCount: number
  page: number
}

export function getResultsStatus(input: ResultsStatusInput): string {
  const { isError, isPaused, isPending, isPlaceholderData, itemCount, page, total } = input

  if (isError) return ''
  if (isPaused) return 'You appear to be offline. Results will load when you reconnect.'
  if (isPending) return 'Loading businesses…'
  if (isPlaceholderData) return 'Updating results…'
  if (itemCount === 0) return page > 1 ? 'This page does not exist.' : 'No businesses found.'

  const count = total ?? itemCount
  return count === 1 ? '1 business found.' : `${count} businesses found.`
}
