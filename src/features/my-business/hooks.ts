import { skipToken, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchCategoryOptions, fetchMyBusiness, saveBusiness, setBusinessImage } from './api'
import { businessKeys } from '../businesses/query-keys'

export function useMyBusiness(ownerId: string | undefined) {
  return useQuery({
    queryKey: ['my-business', ownerId],
    queryFn: ownerId ? () => fetchMyBusiness(ownerId) : skipToken,
  })
}

export function useCategoryOptions() {
  return useQuery({
    queryKey: ['category-options'],
    queryFn: fetchCategoryOptions,
    staleTime: Infinity,
  })
}

export function useSaveBusiness() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: saveBusiness,
    networkMode: 'always',
    onSuccess: () => {
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['my-business'] }),
        queryClient.invalidateQueries({ queryKey: businessKeys.all }),
      ])
    },
  })
}

export function useSetBusinessImage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: setBusinessImage,
    networkMode: 'always',
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['my-business'] })
      void queryClient.invalidateQueries({ queryKey: businessKeys.all })
    },
  })
}
