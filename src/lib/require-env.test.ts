import { describe, expect, it } from 'vitest'
import { requireEnv } from './require-env'

describe('requireEnv', () => {
  it('returns the value when it is provided', () => {
    expect(requireEnv('VITE_X', 'some-value')).toBe('some-value')
  })

  it.each([undefined, '', '   '])(
    'throws an error naming the variable when the value is %j',
    (value) => {
      expect(() => requireEnv('VITE_X', value)).toThrow('VITE_X')
    },
  )
})
