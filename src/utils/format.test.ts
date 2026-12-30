import { describe, expect, it } from 'vitest'
import {
  formatDuration,
  formatMoney,
  formatPercent,
  formatPrice,
  formatRating,
  formatReviewCount,
  formatTime,
} from './format'

describe('formatPrice', () => {
  it.each([
    [15, '15.00 AZN'],
    [22.5, '22.50 AZN'],
    [1234.5, '1,234.50 AZN'],
    [0, 'Free'],
    [0.5, '0.50 AZN'],
  ])('formats %s as %s', (amount, expected) => {
    expect(formatPrice(amount)).toBe(expected)
  })
})

describe('formatDuration', () => {
  it.each([
    [5, '5 min'],
    [30, '30 min'],
    [59, '59 min'],
    [60, '1 h'],
    [90, '1 h 30 min'],
    [120, '2 h'],
    [125, '2 h 5 min'],
    [480, '8 h'],
  ])('formats %s minutes as %s', (minutes, expected) => {
    expect(formatDuration(minutes)).toBe(expected)
  })
})

describe('formatTime', () => {
  it.each([
    ['09:00:00', '09:00'],
    ['09:00', '09:00'],
    ['23:59:59', '23:59'],
  ])('formats %s as %s', (value, expected) => {
    expect(formatTime(value)).toBe(expected)
  })
})

it('formats zero money as 0.00 AZN instead of Free', () => {
  expect(formatMoney(0)).toBe('0.00 AZN')
})

describe('formatPercent', () => {
  it.each([
    [0, '0%'],
    [12.5, '12.5%'],
    [33.333, '33.3%'],
  ])('formats %s as %s', (value, expected) => {
    expect(formatPercent(value)).toBe(expected)
  })
})

describe('formatRating', () => {
  it.each([
    [4, '4.0'],
    [4.5, '4.5'],
    [3.75, '3.8'],
  ])('formats %s as %s', (value, expected) => {
    expect(formatRating(value)).toBe(expected)
  })
})

describe('formatReviewCount', () => {
  it.each([
    [1, '1 review'],
    [3, '3 reviews'],
    [0, '0 reviews'],
  ])('formats %s as %s', (count, expected) => {
    expect(formatReviewCount(count)).toBe(expected)
  })
})
