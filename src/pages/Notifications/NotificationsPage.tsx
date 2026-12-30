import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/features/auth/use-auth'
import { useMarkAllRead, useMarkRead, useNotifications } from '@/features/notifications/hooks'
import { getNotificationPath } from '@/features/notifications/notification-utils'
import { cn } from '@/lib/cn'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { EmptyState } from '@/components/common/EmptyState'

const time = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' })

export default function NotificationsPage() {
  const userId = useAuth().user?.id ?? ''
  const { data, isPending, isError, isPaused, refetch } = useNotifications()
  const markRead = useMarkRead()
  const markAllRead = useMarkAllRead()

  let content: ReactNode
  if (isError) {
    content = (
      <ErrorState message="We could not load notifications." onRetry={() => void refetch()} />
    )
  } else if (isPending) {
    content = isPaused ? <p className="mt-6">You appear to be offline.</p> : <PageLoader />
  } else if (data.items.length === 0) {
    content = <EmptyState message="You have no notifications yet." />
  } else {
    content = (
      <ul className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface">
        {data.items.map((item) => {
          const path = item.bookingPath ?? getNotificationPath(item, userId)
          return (
            <li key={item.id} className={cn('p-4', !item.isRead && 'bg-primary/5')}>
              <h2 className={cn('text-sm', !item.isRead && 'font-semibold')}>
                {!item.isRead && <span className="sr-only">Unread: </span>}
                {path ? (
                  <Link
                    to={path}
                    className="text-primary hover:underline"
                    onClick={() => markRead.mutate(item.id)}
                  >
                    {item.title}
                  </Link>
                ) : (
                  item.title
                )}
              </h2>
              <p className="mt-1 text-sm wrap-break-word">{item.message}</p>
              <time dateTime={item.createdAt} className="text-xs text-muted">
                {time.format(new Date(item.createdAt))}
              </time>
            </li>
          )
        })}
      </ul>
    )
  }
  return (
    <Container className="max-w-2xl py-10">
      <title>Notifications – QueueLess</title>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Notifications</h1>
        <Button
          variant="outline"
          size="sm"
          disabled={!data?.unread || markAllRead.isPending}
          onClick={() => markAllRead.mutate(userId)}
        >
          Mark all as read
        </Button>
      </div>
      {content}
    </Container>
  )
}
