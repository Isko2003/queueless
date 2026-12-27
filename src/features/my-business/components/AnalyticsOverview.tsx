import { ErrorState } from '@/components/common/ErrorState'
import { useAnalytics } from '../analytics-hooks'
import { PageLoader } from '@/components/common/Spinner'
import { formatMoney, formatPercent } from '@/utils/format'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { hasActivity } from '../analytics'
import { lazy, Suspense } from 'react'

const AnalyticsCharts = lazy(() =>
  import('@/features/my-business/components/AnalyticsCharts').then((module) => ({
    default: module.AnalyticsCharts,
  })),
)

export function AnalyticsOverview({
  businessId,
  isActive,
}: {
  businessId: string
  isActive: boolean
}) {
  const { data, isPending, isError, refetch } = useAnalytics(businessId)
  if (isError)
    return <ErrorState message="We could not load your overview." onRetry={() => void refetch()} />
  if (isPending) return <PageLoader />

  const stats = [
    ['Today', data.today],
    ['Upcoming', data.upcoming],
    ['Waiting for your reply', data.pending],
    ['Customers', data.customers],
    ['Revenue, 30 days', formatMoney(data.revenue)],
    ['Cancellation rate', formatPercent(data.cancellationRate)],
  ] as const

  return (
    <section className="mt-6 space-y-4">
      <h2 className="text-xl font-semibold">Overview</h2>
      {!isActive && (
        <p className="rounded-xl border border-border bg-surface p-4 text-sm">
          Your business is hidden.{' '}
          <Link to={ROUTES.businessProfile} className="font-medium text-primary underline">
            Publish it in your profile
          </Link>
          .
        </p>
      )}
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div
            key={label}
            className="flex flex-col-reverse justify-end rounded-xl border border-border bg-surface p-4"
          >
            <dt className="text-sm text-foreground/70">{label}</dt>
            <dd className="text-2xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      {hasActivity(data.daily) ? (
        <Suspense fallback={<PageLoader />}>
          <AnalyticsCharts daily={data.daily} services={data.services} />
        </Suspense>
      ) : (
        <p className="py-6 text-foreground/70">No bookings in the last 30 days yet.</p>
      )}
    </section>
  )
}
