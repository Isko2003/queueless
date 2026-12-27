import { skipToken, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  addBlockedPeriod,
  addBreak,
  fetchSchedule,
  removeBlockedPeriod,
  removeBreak,
  saveWorkingHours,
} from './schedule-api'
import { businessKeys } from '../businesses/query-keys'

export function useSchedule(businessId: string | undefined) {
  return useQuery({
    queryKey: ['my-business', 'schedule', businessId],
    queryFn: businessId ? () => fetchSchedule(businessId) : skipToken,
  })
}

function useScheduleMutation<T>(mutationFn: (input: T) => Promise<void>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    networkMode: 'always',
    onSettled: () => {
      for (const queryKey of [
        ['my-business', 'schedule'],
        ['bookings', 'slots'],
        businessKeys.all,
      ]) {
        void queryClient.invalidateQueries({ queryKey })
      }
    },
  })
}

export const useSaveWorkingHours = () => useScheduleMutation(saveWorkingHours)
export const useAddBreak = () => useScheduleMutation(addBreak)
export const useRemoveBreak = () => useScheduleMutation(removeBreak)
export const useAddBlockedPeriod = () => useScheduleMutation(addBlockedPeriod)
export const useRemoveBlockedPeriod = () => useScheduleMutation(removeBlockedPeriod)
