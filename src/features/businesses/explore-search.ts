export interface ExploreSearch {
  query: string
  location: string
}

export function buildExploreSearch(search: ExploreSearch): string {
  const params = new URLSearchParams()

  const query = search.query.trim()
  const location = search.location.trim()

  if (query) params.set('query', query)
  if (location) params.set('location', location)

  const result = params.toString()
  return result ? `?${result}` : ''
}
