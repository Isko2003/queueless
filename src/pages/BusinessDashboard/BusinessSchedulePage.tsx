import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { BlockedPeriodsManager } from '@/features/my-business/components/BlockedPeriodsManager'
import { BreaksManager } from '@/features/my-business/components/BreaksManager'
import { WorkingHoursForm } from '@/features/my-business/components/WorkingHoursForm'
import { toWeekForm } from '@/features/my-business/schedule'
import { useSchedule } from '@/features/my-business/schedule-hooks'
import { useDashboardContext } from './use-dashboard-context'

function Schedule({ businessId, timezone }: { businessId: string; timezone: string }) {
  const { data, isPending, isError, refetch } = useSchedule(businessId)

  if (isError)
    return <ErrorState message="We could not load your schedule." onRetry={() => void refetch()} />
  if (isPending) return <PageLoader />

  return (
    <div className="mt-6 space-y-10">
      <section>
        <h2 className="mb-2 text-xl font-semibold">Working hours</h2>
        <WorkingHoursForm businessId={businessId} initial={toWeekForm(data.hours)} />
      </section>
      <section>
        <h2 className="mb-2 text-xl font-semibold">Breaks</h2>
        <BreaksManager businessId={businessId} breaks={data.breaks} />
      </section>
      <section>
        <h2 className="mb-2 text-xl font-semibold">Blocked time</h2>
        <BlockedPeriodsManager businessId={businessId} timezone={timezone} blocked={data.blocked} />
      </section>
    </div>
  )
}

export default function BusinessSchedulePage() {
  const { business } = useDashboardContext()
  return business ? <Schedule businessId={business.id} timezone={business.values.timezone} /> : null
}
