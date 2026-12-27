import { skipToken, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { deleteService, fetchOwnServices, saveService } from './service-api'
import { businessKeys } from '../businesses/query-keys'

export function useOwnServices(businessId: string | undefined) {
  return useQuery({
    queryKey: ['my-business', 'services', businessId],
    queryFn: businessId ? () => fetchOwnServices(businessId) : skipToken,
  })
}

function useServiceMutation<T>(mutationFn: (input: T) => Promise<void>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    networkMode: 'always',
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['my-business', 'services'] })
      void queryClient.invalidateQueries({ queryKey: businessKeys.all })
    },
  })
}

export const useSaveService = () => useServiceMutation(saveService)
export const useDeleteService = () => useServiceMutation(deleteService)
