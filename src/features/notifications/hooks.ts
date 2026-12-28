import { skipToken, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../auth/use-auth'
import { fetchNotifications, makeAllAsRead, makeAsRead } from './api'

export function useNotifications() {
  const userId = useAuth().user?.id
  return useQuery({
    queryKey: ['notifications', userId],
    queryFn: userId ? () => fetchNotifications(userId) : skipToken,
  })
}

export function useReadMutation(mutationFn: (id: string) => Promise<void>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['notifications'] }),
  })
}

export const useMarkRead = () => useReadMutation(makeAsRead)
export const useMarkAllRead = () => useReadMutation(makeAllAsRead)
