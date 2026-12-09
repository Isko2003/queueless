import { ROUTES } from '@/constants/routes'

const BASE = 'http://redirect.invalid'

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

  try {
    const url = new URL(from, BASE)
    if (url.origin !== BASE) return ROUTES.home
    return url.pathname + url.search + url.hash
  } catch {
    return ROUTES.home
  }
}
