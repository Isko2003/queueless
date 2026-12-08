import { ROUTES } from '@/constants/routes'
import type { UserRole } from './types'

export const DASHBOARD_PATHS: Record<UserRole, string> = {
  customer: ROUTES.dashboard,
  business_owner: ROUTES.businessDashboard,
}
