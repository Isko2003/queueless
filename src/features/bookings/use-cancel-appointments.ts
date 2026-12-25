import { useMutation, useQueryClient } from '@tanstack/react-query'
import { cancelAppointment } from './api'

export function useCancelAppointment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: cancelAppointment,
    networkMode: 'always',
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}
