import { describe, it, expect } from 'vitest'
import { getRedirectPath } from './redirect'
import { ROUTES } from '@/constants/routes'

describe('getRedirectPath', () => {
  it.each([
    [{ from: '/dashboard' }, '/dashboard'],
    [{ from: '/explore?query=barber' }, '/explore?query=barber'],
    [null, ROUTES.home],
    [undefined, ROUTES.home],
    [{}, ROUTES.home],
    [{ from: 123 }, ROUTES.home],
    [{ from: 'https://evil.com' }, ROUTES.home],
    [{ from: '//evil.com' }, ROUTES.home],
    [{ from: '/\\evil.com' }, ROUTES.home],
    [{ from: '' }, ROUTES.home],
  ])('state=%j -> %s', (input, expected) => {
    expect(getRedirectPath(input)).toBe(expected)
  })
})
