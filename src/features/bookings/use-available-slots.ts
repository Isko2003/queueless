import { useQuery } from '@tanstack/react-query'
import { fetchAvailableSlots } from './api'

export function useAvailableSlots(serviceId: string, date: string, excludeAppointmentId?: string) {
  return useQuery({
    queryKey: ['bookings', 'slots', serviceId, date, excludeAppointmentId],
    queryFn: () => fetchAvailableSlots(serviceId, date, excludeAppointmentId),
    staleTime: 0,
  })
}
