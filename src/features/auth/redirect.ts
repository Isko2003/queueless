import { ROUTES } from '@/constants/routes'

export function getRedirectPath(state: unknown): string {
  if (typeof state !== 'object' || state === null || !('from' in state)) {
    return ROUTES.home
  }

  const from = state.from

  if (typeof from !== 'string') {
    return ROUTES.home
  }

  if (!from.startsWith('/')) {
    return ROUTES.home
  }

  if (from[1] === '/' || from[1] === '\\') {
    return ROUTES.home
  }

  return from
}
