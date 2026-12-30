import { Suspense } from 'react'
import { Navigate, NavLink, Outlet, useMatch } from 'react-router'
import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/features/auth/use-auth'
import { useMyBusiness } from '@/features/my-business/hooks'
import { cn } from '@/lib/cn'
import type { DashboardContext } from '@/pages/BusinessDashboard/use-dashboard-context'
import { CalendarCheck, Clock, Store, Sun, Tag } from 'lucide-react'

const TABS = [
  { to: ROUTES.businessDashboard, label: 'Today', icon: Sun },
  { to: ROUTES.businessBookings, label: 'Bookings', icon: CalendarCheck },
  { to: ROUTES.businessServices, label: 'Services', icon: Tag },
  { to: ROUTES.businessSchedule, label: 'Schedule', icon: Clock },
  { to: ROUTES.businessProfile, label: 'Profile', icon: Store },
]

export default function BusinessDashboardLayout() {
  const ownerId = useAuth().user?.id
  const { data: business, isPending, isError, refetch } = useMyBusiness(ownerId)
  const isIndex = useMatch(ROUTES.businessDashboard) !== null

  if (isError)
    return <ErrorState message="We could not load your business." onRetry={() => void refetch()} />
  if (!ownerId || isPending) return <PageLoader />
  if (!business && !isIndex) return <Navigate to={ROUTES.businessDashboard} replace />

  return (
    <Container className="max-w-6xl py-8">
      <title>Business dashboard – QueueLess</title>

      <div className="flex flex-col gap-6 md:flex-row">
        {business && (
          <nav
            data-bottom-nav
            aria-label="Business sections"
            className="fixed inset-x-0 bottom-0 z-30 flex border-t border-border bg-surface p-1 md:sticky md:inset-x-auto md:top-24 md:bottom-auto md:w-16 md:shrink-0 md:flex-col md:gap-1 md:self-start md:rounded-xl md:border lg:w-52"
          >
            {TABS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end
                className={({ isActive }) =>
                  cn(
                    'flex flex-1 flex-col items-center gap-1 rounded-lg px-1 py-2 text-xs font-semibold md:flex-none md:flex-row md:justify-center md:p-3 lg:justify-start lg:gap-3 lg:text-sm',
                    isActive ? 'bg-primary text-primary-foreground' : 'text-muted hover:bg-mint',
                  )
                }
              >
                <Icon size={20} aria-hidden="true" />
                <span className="md:max-lg:sr-only">{label}</span>
              </NavLink>
            ))}
          </nav>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-extrabold sm:text-4xl">
              {business ? 'Your business' : 'Create your business'}
            </h1>

            <div className="flex flex-wrap gap-2">
              {business?.values.isActive && (
                <ButtonLink to={ROUTES.business(business.slug)} variant="outline" size="sm">
                  View public page
                </ButtonLink>
              )}
              <ButtonLink to={ROUTES.dashboard} variant="ghost" size="sm">
                My bookings
              </ButtonLink>
              <ButtonLink to={ROUTES.profile} variant="ghost" size="sm">
                Profile settings
              </ButtonLink>
            </div>
          </div>

          <Suspense fallback={<PageLoader />}>
            <Outlet context={{ business, ownerId } satisfies DashboardContext} />
          </Suspense>
        </div>
      </div>
    </Container>
  )
}
