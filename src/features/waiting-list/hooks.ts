import { skipToken, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../auth/use-auth'
import { fetchMyWatchingList, joinWaitingList, leaveWaitingList } from './api'

export function useMyWaitingList() {
  const userId = useAuth().user?.id
  return useQuery({
    queryKey: ['bookings', 'waiting-list', userId],
    queryFn: userId ? () => fetchMyWatchingList(userId) : skipToken,
  })
}

function useWaitingMutation<T>(mutationFn: (input: T) => Promise<void>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    networkMode: 'always',
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['bookings', 'waiting-list'] }),
  })
}

export const useJoinWaitingList = () => useWaitingMutation(joinWaitingList)
export const useLeaveWaitingList = () => useWaitingMutation(leaveWaitingList)
