export const MAX_IMAGE_BYTES = 2 * 1024 * 1024

export const IMAGE_EXTENSIONS = new Map([
  ['image/jpeg', 'jpg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
])

export function validateImageFile(file: { type: string; size: number }): string | null {
  if (file.size === 0) {
    return 'The file is empty.'
  }

  if (!IMAGE_EXTENSIONS.has(file.type)) {
    return 'Use a JPG, PNG or WebP image.'
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return 'The image must be 2 MB or smaller.'
  }

  return null
}
