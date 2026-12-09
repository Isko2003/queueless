import { BUSINESS_OWNER_QUERY_VALUE } from '@/constants/routes'
import type { UserRole } from './types'

export function parseRoleParam(value: string | null): UserRole {
  return value === BUSINESS_OWNER_QUERY_VALUE ? 'business_owner' : 'customer'
}
