import { skipToken, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createReview, fetchBusinessReviews, fetchMyReviews } from './api'
import { useAuth } from '../auth/use-auth'
import { businessKeys } from '../businesses/query-keys'

export function useBusinessReviews(businessId: string) {
  return useQuery({
    queryKey: ['reviews', 'business', businessId],
    queryFn: () => fetchBusinessReviews(businessId),
  })
}

export function useMyReviews() {
  const userId = useAuth().user?.id
  return useQuery({
    queryKey: ['reviews', 'mine', userId],
    queryFn: userId ? () => fetchMyReviews(userId) : skipToken,
  })
}

export function useCreateReview() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createReview,
    networkMode: 'always',
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['reviews'] })
      void queryClient.invalidateQueries({ queryKey: businessKeys.all })
    },
  })
}
