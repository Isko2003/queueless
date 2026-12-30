import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { DASHBOARD_PATHS } from '@/features/auth/role-routes'
import { useProfile } from '@/features/auth/use-profile'
import { AvatarField } from '@/features/profile/components/AvatarField'
import { ProfileForm } from '@/features/profile/components/ProfileForm'

export default function ProfilePage() {
  const { data: profile, isPending, isError, refetch } = useProfile()

  if (isError)
    return <ErrorState message="We could not load your profile." onRetry={() => void refetch()} />
  if (isPending) return <PageLoader />

  return (
    <Container className="max-w-xl py-10">
      <title>Profile settings – QueueLess</title>
      <ButtonLink
        to={DASHBOARD_PATHS[profile.role]}
        variant="ghost"
        size="sm"
        className="mb-4 -ml-3"
      >
        Back to dashboard
      </ButtonLink>
      <h1 className="text-3xl font-extrabold sm:text-4xl">Profile settings</h1>
      <Card className="mt-6 space-y-6 p-5">
        <AvatarField profile={profile} />
        <ProfileForm profile={profile} />
      </Card>
    </Container>
  )
}
