import { skipToken, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchBusinessBookings, setAppointmentStatus } from './booking-api'

export function useBusinessBookings(businessId: string | undefined) {
  return useQuery({
    queryKey: ['my-business', 'bookings', businessId],
    queryFn: businessId ? () => fetchBusinessBookings(businessId) : skipToken,
  })
}

export function useSetAppointmentStatus() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: setAppointmentStatus,
    networkMode: 'always',
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['my-business', 'bookings'] })
      void queryClient.invalidateQueries({ queryKey: ['bookings'] })
    },
  })
}
