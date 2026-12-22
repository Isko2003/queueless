import { fetchBusinessBySlug } from '@/features/businesses/api'
import { businessKeys } from '@/features/businesses/query-keys'
import { skipToken, useQuery } from '@tanstack/react-query'

export function useBusiness(slug: string | undefined) {
  return useQuery({
    queryKey: businessKeys.detail(slug),
    queryFn: slug ? () => fetchBusinessBySlug(slug) : skipToken,
  })
}
