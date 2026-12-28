import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { BusinessForm } from '@/features/my-business/components/BusinessForm'
import { BusinessImages } from '@/features/my-business/components/BusinessImages'
import { useCategoryOptions } from '@/features/my-business/hooks'
import { useDashboardContext } from '@/pages/BusinessDashboard/use-dashboard-context'

export default function BusinessProfilePage() {
  const { business, ownerId } = useDashboardContext()
  const { data, isPending, isError, refetch } = useCategoryOptions()

  if (isError)
    return <ErrorState message="We could not load categories." onRetry={() => void refetch()} />
  if (isPending) return <PageLoader />

  return (
    <>
      {business && <BusinessImages ownerId={ownerId} business={business} />}
      <BusinessForm
        key={business?.id ?? 'new'}
        ownerId={ownerId}
        business={business}
        categories={data}
      />
    </>
  )
}
