import { PageLoader } from '@/components/common/Spinner'
import { useAuth } from '@/features/auth/use-auth'
import { Navigate, Outlet, useLocation } from 'react-router'
import { getRedirectPath } from '../redirect'

export function GuestOnlyRoute() {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <PageLoader />
  if (user) return <Navigate to={getRedirectPath(location.state)} replace />
  return <Outlet />
}
