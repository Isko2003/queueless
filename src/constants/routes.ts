export const ROUTES = {
  home: '/',
  explore: '/explore',
  login: '/login',
  register: '/register',
  business: (slug: string) => `/business/${encodeURIComponent(slug)}`,
  registerAsBusinessOwner: '/register?role=business-owner',
} as const
