import { describe, expect, it } from 'vitest'
import { BUSINESS_OWNER_QUERY_VALUE } from '@/constants/routes'
import { parseRoleParam } from './role-param'

describe('parseRoleParam', () => {
  it.each([
    [BUSINESS_OWNER_QUERY_VALUE, 'business_owner'],
    [null, 'customer'],
    ['', 'customer'],
    ['customer', 'customer'],
    ['admin', 'customer'],
    ['Business-Owner', 'customer'],
  ])('parseRoleParam(%j) returns %s', (value, expected) => {
    expect(parseRoleParam(value)).toBe(expected)
  })
})
