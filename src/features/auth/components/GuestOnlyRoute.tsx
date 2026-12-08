import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/features/auth/use-auth'
import { Navigate, Outlet } from 'react-router'

export function GuestOnlyRoute() {
  const { user, isLoading } = useAuth()

  if (isLoading) return null
  if (user) return <Navigate to={ROUTES.home} replace />
  return <Outlet />
}
