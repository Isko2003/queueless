import { describe, expect, it } from 'vitest'
import { getTicketParts } from './dates'

import {
  addDays,
  formatSlotTime,
  isoWeekday,
  parseDateParam,
  todayInTimeZone,
  formatDateTime,
} from './dates'

describe('todayInTimeZone', () => {
  it.each([
    ['Asia/Baku', '2026-12-29'],
    ['UTC', '2026-12-28'],
  ])('returns the correct date in %s', (timeZone, expected) => {
    expect(todayInTimeZone(timeZone, new Date('2026-12-28T21:00:00Z'))).toBe(expected)
  })
})

describe('addDays', () => {
  it.each([
    ['2026-12-31', 1, '2027-01-01'],
    ['2027-02-28', 1, '2027-03-01'],
    ['2028-02-28', 1, '2028-02-29'],
    ['2027-01-01', -1, '2026-12-31'],
  ])('adds %i days to %s', (date, days, expected) => {
    expect(addDays(date, days)).toBe(expected)
  })
})

describe('isoWeekday', () => {
  it.each([
    ['2026-12-28', 1],
    ['2027-01-02', 6],
    ['2027-01-03', 7],
  ])('returns the ISO weekday for %s', (date, expected) => {
    expect(isoWeekday(date)).toBe(expected)
  })
})

describe('formatSlotTime', () => {
  it.each([
    ['2026-12-28T05:00:00Z', '09:00'],
    ['2026-12-28T20:00:00Z', '00:00'],
  ])('formats %s in Asia/Baku', (instant, expected) => {
    expect(formatSlotTime(instant, 'Asia/Baku')).toBe(expected)
  })
})

describe('parseDateParam', () => {
  const min = '2026-12-28'
  const max = '2027-03-28'

  it.each([
    ['2027-01-15', '2027-01-15'],
    [null, null],
    ['abc', null],
    ['2027-02-30', null],
    ['2027-13-01', null],
    ['2026-12-27', null],
    ['2027-03-29', null],
  ])('parses %s correctly', (value, expected) => {
    expect(parseDateParam(value, min, max)).toBe(expected)
  })
})

describe('formatDateTime', () => {
  it('formats an instant in the business time zone', () => {
    expect(formatDateTime('2026-12-28T05:00:00Z', 'Asia/Baku')).toMatch(/Mon.*28 Dec 2026, 09:00/)
  })
})

describe('getTicketParts', () => {
  it('formats the ticket date and time in the given time zone', () => {
    expect(getTicketParts('2026-12-28T05:00:00Z', 'Asia/Baku')).toEqual({
      weekday: 'Mon',
      day: '28',
      month: 'Dec',
      time: '09:00',
    })
  })

  it('moves to the next local day when the time zone requires it', () => {
    expect(getTicketParts('2026-12-28T21:00:00Z', 'Asia/Baku')).toEqual({
      weekday: 'Tue',
      day: '29',
      month: 'Dec',
      time: '01:00',
    })
  })
})
