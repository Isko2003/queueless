import { AnalyticsOverview } from '@/features/my-business/components/AnalyticsOverview'
import BusinessProfilePage from './BusinessProfilePage'
import { useDashboardContext } from './use-dashboard-context'

export default function BusinessHomePage() {
  const { business } = useDashboardContext()
  if (!business) return <BusinessProfilePage />
  return <AnalyticsOverview businessId={business.id} isActive={business.values.isActive} />
}
