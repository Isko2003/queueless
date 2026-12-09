import { PageLoader } from '@/components/common/Spinner'
import type { UserRole } from '../types'
import { useProfile } from '../use-profile'
import { ErrorState } from '@/components/common/ErrorState'
import { Outlet } from 'react-router'
import { AccessDenied } from './AccessDenied'

interface RoleRouteProps {
  allow: UserRole
}

export function RoleRoute({ allow }: RoleRouteProps) {
  const { data: profile, isPending, isError, refetch } = useProfile()

  if (isPending) return <PageLoader />
  if (isError) {
    return <ErrorState message="We could not load your profile." onRetry={() => void refetch()} />
  }
  if (profile.role !== allow) return <AccessDenied role={profile.role} />
  return <Outlet />
}
