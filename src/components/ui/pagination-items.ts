export type PageItem = number | 'ellipsis'

function range(from: number, to: number): number[] {
  const result: number[] = []

  for (let page = from; page <= to; page++) {
    result.push(page)
  }

  return result
}

export function getPageItems(currentPage: number, totalPages: number): PageItem[] {
  if (totalPages <= 7) {
    return range(1, totalPages)
  } else if (currentPage <= 4) {
    return [...range(1, 5), 'ellipsis', totalPages]
  } else if (currentPage >= totalPages - 3) {
    return [1, 'ellipsis', ...range(totalPages - 4, totalPages)]
  } else {
    return [1, 'ellipsis', ...range(currentPage - 1, currentPage + 1), 'ellipsis', totalPages]
  }
}
