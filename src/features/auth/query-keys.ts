export const authKeys = {
  profile: (userId: string | undefined) => ['auth', 'profile', userId] as const,
}
