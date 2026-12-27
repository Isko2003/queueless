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

const TABS = [
  { to: ROUTES.businessDashboard, label: 'Overview' },
  { to: ROUTES.businessProfile, label: 'Profile' },
  { to: ROUTES.businessServices, label: 'Services' },
  { to: ROUTES.businessSchedule, label: 'Schedule' },
  { to: ROUTES.businessBookings, label: 'Bookings' },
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
    <Container className="max-w-3xl py-10">
      <title>Business dashboard – QueueLess</title>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold tracking-tight">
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
      {business && (
        <nav
          aria-label="Business sections"
          className="mt-6 flex gap-1 overflow-x-auto border-b border-border"
        >
          {TABS.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end
              className={({ isActive }) =>
                cn(
                  'border-b-2 px-3 py-2 text-sm font-medium',
                  isActive
                    ? 'border-primary text-primary'
                    : 'border-transparent text-foreground/70',
                )
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>
      )}
      <Suspense fallback={<PageLoader />}>
        <Outlet context={{ business, ownerId } satisfies DashboardContext} />
      </Suspense>
    </Container>
  )
}
