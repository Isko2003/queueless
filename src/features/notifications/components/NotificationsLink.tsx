import { Bell } from 'lucide-react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/features/auth/use-auth'
import { useNotifications } from '@/features/notifications/hooks'
import { formatUnreadCount } from '@/features/notifications/notification-utils'

export function NotificationsLink() {
  const { user } = useAuth()
  const { data } = useNotifications()
  if (!user) return null
  const badge = formatUnreadCount(data?.unread ?? 0)

  return (
    <ButtonLink to={ROUTES.notifications} variant="ghost" size="sm">
      <Bell size={18} aria-hidden="true" />
      <span className="md:sr-only">Notifications</span>
      {badge && (
        <span className="rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
          {badge}
          <span className="sr-only"> unread</span>
        </span>
      )}
    </ButtonLink>
  )
}
