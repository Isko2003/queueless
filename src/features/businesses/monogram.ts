export function getMonogram(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter((word) => /^[\p{L}\p{N}]/u.test(word))

  if (words.length === 0) {
    return '?'
  }

  return words
    .slice(0, 2)
    .map((word) => Array.from(word)[0].toLocaleUpperCase())
    .join('')
}

export function getToneIndex(seed: string, count: number): number {
  if (count <= 0) {
    return 0
  }

  let sum = 0

  for (const character of seed) {
    sum += character.codePointAt(0) ?? 0
  }

  return sum % count
}
