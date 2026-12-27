import { ROUTES } from '@/constants/routes'

export function formatUnreadCount(count: number): string {
  if (count === 0) return ''
  return count > 99 ? '99+' : String(count)
}

export function getNotificationPath(
  item: { appointmentId: string | null; customerId: string | null },
  userId: string,
): string | null {
  if (!item.appointmentId) return null
  return item.customerId === userId
    ? ROUTES.confirmation(item.appointmentId)
    : ROUTES.businessBookings
}
