export const ROUTES = {
  home: '/',
  explore: '/explore',
  login: '/login',
  register: '/register',
  business: (slug: string) => `/business/${encodeURIComponent(slug)}`,
} as const
