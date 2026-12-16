export interface ResultsStatusInput {
  isPending: boolean
  isError: boolean
  isPlaceholderData: boolean
  total: number | undefined
  itemCount: number
  page: number
}

export function getResultsStatus(input: ResultsStatusInput): string {
  const { isError, isPending, isPlaceholderData, itemCount, page, total } = input

  switch (true) {
    case isError:
      return ''
    case isPending:
      return 'Loading businesses…'
    case isPlaceholderData:
      return 'Updating results…'
    case itemCount === 0 && page > 1:
      return 'This page does not exist.'
    case itemCount === 0:
      return 'No businesses found.'
    case total === 1:
      return '1 business found.'
    default:
      return `${total} businesses found.`
  }
}
