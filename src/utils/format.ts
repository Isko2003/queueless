const priceFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatPrice(amount: number): string {
  return amount === 0 ? 'Free' : `${priceFormatter.format(amount)} AZN`
}

export function formatMoney(amount: number): string {
  return `${priceFormatter.format(amount)} AZN`
}

export function formatTime(value: string): string {
  return value.slice(0, 5)
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} min`
  }

  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  if (remainingMinutes === 0) {
    return `${hours} h`
  }

  return `${hours} h ${remainingMinutes} min`
}

export function formatPercent(value: number): string {
  return `${Number(value.toFixed(1))}%`
}

export function formatRating(value: number): string {
  return value.toFixed(1)
}

export function formatReviewCount(count: number): string {
  return `${count} ${count === 1 ? 'review' : 'reviews'}`
}
