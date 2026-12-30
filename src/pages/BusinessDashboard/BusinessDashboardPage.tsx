import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/features/auth/use-auth'
import { BusinessForm } from '@/features/my-business/components/BusinessForm'
import { useCategoryOptions, useMyBusiness } from '@/features/my-business/hooks'

export default function BusinessDashboardPage() {
  const ownerId = useAuth().user?.id
  const business = useMyBusiness(ownerId)
  const categories = useCategoryOptions()

  if (business.isError || categories.isError) {
    return (
      <ErrorState
        message="We could not load your business."
        onRetry={() => {
          void business.refetch()
          void categories.refetch()
        }}
      />
    )
  }

  if (!ownerId || business.isPending || categories.isPending) return <PageLoader />

  return (
    <Container className="max-w-3xl py-10">
      <title>Business dashboard – QueueLess</title>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          {business.data ? 'Your business' : 'Create your business'}
        </h1>
        <div className="flex flex-wrap gap-2">
          {business.data?.values.isActive && (
            <ButtonLink to={ROUTES.business(business.data.slug)} variant="outline" size="sm">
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
      <BusinessForm
        key={business.data?.id ?? 'new'}
        ownerId={ownerId}
        business={business.data}
        categories={categories.data}
      />
    </Container>
  )
}
