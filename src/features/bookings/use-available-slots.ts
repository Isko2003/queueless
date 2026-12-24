import { useQuery } from '@tanstack/react-query'
import { fetchAvailableSlots } from './api'

export function useAvailableSlots(serviceId: string, date: string) {
  return useQuery({
    queryKey: ['bookings', 'slots', serviceId, date],
    queryFn: () => fetchAvailableSlots(serviceId, date),
    staleTime: 0,
  })
}
