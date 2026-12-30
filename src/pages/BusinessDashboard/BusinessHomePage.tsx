import { AnalyticsOverview } from '@/features/my-business/components/AnalyticsOverview'
import BusinessProfilePage from './BusinessProfilePage'
import { useDashboardContext } from './use-dashboard-context'
import { TodayPanel } from '@/features/my-business/components/TodayPanel'

export default function BusinessHomePage() {
  const { business } = useDashboardContext()
  if (!business) return <BusinessProfilePage />
  return (
    <>
      <TodayPanel businessId={business.id} timezone={business.values.timezone} />
      <AnalyticsOverview businessId={business.id} isActive={business.values.isActive} />
    </>
  )
}
