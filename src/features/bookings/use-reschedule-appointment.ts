import { useMutation, useQueryClient } from '@tanstack/react-query'
import { rescheduleAppointment } from './api'

export function useRescheduleAppointment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: rescheduleAppointment,
    networkMode: 'always',
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}
