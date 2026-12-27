import type { MyBusiness } from '@/features/my-business/api'
import { useOutletContext } from 'react-router'

export interface DashboardContext {
  business: MyBusiness | null
  ownerId: string
}

export const useDashboardContext = () => useOutletContext<DashboardContext>()
