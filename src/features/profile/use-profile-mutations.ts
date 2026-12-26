import { useMutation, useQueryClient } from '@tanstack/react-query'
import { authKeys } from '../auth/query-keys'
import { removeAvatar, replaceAvatar, updateProfile } from './api'

function useProfileMutation<T extends { userId: string }>(mutationFn: (input: T) => Promise<void>) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn,
    networkMode: 'always',
    onSettled: (_data, _error, input) => {
      queryClient.invalidateQueries({ queryKey: authKeys.profile(input.userId) })
    },
  })
}

export const useUpdateProfile = () => useProfileMutation(updateProfile)
export const useReplaceAvatar = () => useProfileMutation(replaceAvatar)
export const useRemoveAvatar = () => useProfileMutation(removeAvatar)
