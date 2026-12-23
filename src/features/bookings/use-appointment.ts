import { skipToken, useQuery } from '@tanstack/react-query'
import { fetchAppointment } from './api'

export function useAppointment(id: string | undefined) {
  return useQuery({
    queryKey: ['bookings', 'appointment', id],
    queryFn: id ? () => fetchAppointment(id) : skipToken,
  })
}
