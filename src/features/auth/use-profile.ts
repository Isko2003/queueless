import { skipToken, useQuery } from '@tanstack/react-query'
import { useAuth } from './use-auth'
import { authKeys } from './query-keys'
import { fetchProfile } from './api'

export function useProfile() {
  const { user } = useAuth()
  const userId = user?.id

  return useQuery({
    queryKey: authKeys.profile(userId),
    queryFn: userId ? () => fetchProfile(userId) : skipToken,
  })
}
