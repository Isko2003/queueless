export const ROLE_QUERY_PARAM = 'role'
export const BUSINESS_OWNER_QUERY_VALUE = 'business-owner'

export const ROUTES = {
  home: '/',
  explore: '/explore',
  login: '/login',
  register: '/register',
  business: (slug: string) => `/business/${encodeURIComponent(slug)}`,
  registerAsBusinessOwner: `/register?${ROLE_QUERY_PARAM}=${BUSINESS_OWNER_QUERY_VALUE}`,
  dashboard: '/dashboard',
  businessDashboard: '/business-dashboard',
  forgotPassword: '/forgot-password',
  updatePassword: '/update-password',
  book: (slug: string, serviceId: string) =>
    `/business/${encodeURIComponent(slug)}/book?service=${encodeURIComponent(serviceId)}`,
  confirmation: (id: string) => `/booking/confirmation/${encodeURIComponent(id)}`,
  reschedule: (id: string) => `/appointments/${encodeURIComponent(id)}/reschedule`,
  profile: '/profile',
  businessServices: '/business-dashboard/services',
  businessSchedule: '/business-dashboard/schedule',
  businessBookings: '/business-dashboard/bookings',
  businessProfile: '/business-dashboard/profile',
  notifications: '/notifications',
  bookOnDate: (slug: string, serviceId: string, date: string) =>
    `/business/${encodeURIComponent(slug)}/book?service=${encodeURIComponent(serviceId)}&date=${date}`,
} as const
