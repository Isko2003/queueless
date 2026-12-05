export interface ExploreSearch {
  query?: string
  location?: string
  category?: string
}

export function buildExploreSearch(search: ExploreSearch): string {
  const params = new URLSearchParams()

  const query = search.query?.trim()
  const location = search.location?.trim()
  const category = search.category?.trim()

  if (query) params.set('query', query)
  if (location) params.set('location', location)
  if (category) params.set('category', category)

  const result = params.toString()
  return result ? `?${result}` : ''
}
