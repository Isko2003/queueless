import { describe, expect, it } from 'vitest'
import { MAX_AVATAR_BYTES, validateAvatarFile } from './avatar'

describe('validateAvatarFile', () => {
  it('accepts a JPEG image', () => {
    expect(validateAvatarFile({ type: 'image/jpeg', size: 1024 })).toBe(null)
  })

  it('accepts a PNG image at exactly 2 MB', () => {
    expect(validateAvatarFile({ type: 'image/png', size: MAX_AVATAR_BYTES })).toBe(null)
  })

  it('accepts a WebP image', () => {
    expect(validateAvatarFile({ type: 'image/webp', size: 1024 })).toBe(null)
  })

  it('rejects a GIF image', () => {
    expect(validateAvatarFile({ type: 'image/gif', size: 1024 })).toBe(
      'Use a JPG, PNG or WebP image.',
    )
  })

  it('rejects an image larger than 2 MB by one byte', () => {
    expect(validateAvatarFile({ type: 'image/png', size: MAX_AVATAR_BYTES + 1 })).toBe(
      'The image must be 2 MB or smaller.',
    )
  })

  it('rejects an empty file', () => {
    expect(validateAvatarFile({ type: 'image/jpeg', size: 0 })).toBe('The file is empty.')
  })
})
