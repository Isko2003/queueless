export const MAX_AVATAR_BYTES = 2 * 1024 * 1024
export const AVATAR_EXTENSIONS = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
])

export function buildAvatarPath(userId: string, extension: string, fileId: string) {
  return `${userId}/${fileId}.${extension}`
}

export function validateAvatarFile(file: { type: string; size: number }): string | null {
  if (file.size === 0) {
    return 'The file is empty.'
  }

  if (!AVATAR_EXTENSIONS.has(file.type)) {
    return 'Use a JPG, PNG or WebP image.'
  }

  if (file.size > MAX_AVATAR_BYTES) {
    return 'The image must be 2 MB or smaller.'
  }

  return null
}
