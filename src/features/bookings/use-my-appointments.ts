import { skipToken, useQuery } from '@tanstack/react-query'
import { useAuth } from '../auth/use-auth'
import { fetchMyAppointments } from './api'

export function useMyAppointments() {
  const userId = useAuth().user?.id
  return useQuery({
    queryKey: ['bookings', 'mine', userId],
    queryFn: userId ? () => fetchMyAppointments(userId) : skipToken,
  })
}
