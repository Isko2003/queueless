import { useQuery } from '@tanstack/react-query'
import { fetchAnalytics } from './analytics-api'

export function useAnalytics(businessId: string) {
  return useQuery({
    queryKey: ['my-business', 'analytics', businessId],
    queryFn: () => fetchAnalytics(businessId),
  })
}
