import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../use-auth'
import { PageLoader } from '@/components/common/Spinner'
import { ROUTES } from '@/constants/routes'

export function ProtectedRoute() {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <PageLoader />
  if (!user) {
    return (
      <Navigate to={ROUTES.login} replace state={{ from: location.pathname + location.search }} />
    )
  }
  return <Outlet />
}
