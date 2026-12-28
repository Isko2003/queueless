import { describe, expect, it } from 'vitest'
import { buildAvatarPath } from './avatar'

describe('buildAvatarPath', () => {
  it('builds the avatar storage path', () => {
    expect(buildAvatarPath('user-123', 'jpg', 'file-456')).toBe('user-123/file-456.jpg')
  })
})
