import { describe, expect, it } from 'vitest'
import { getTodayHours } from './today-hours'
import type { WorkingDay } from './types'

const week: WorkingDay[] = [
  {
    dayOfWeek: 1,
    isOpen: true,
    opensAt: '09:00',
    closesAt: '19:00',
    breaks: [],
  },
  {
    dayOfWeek: 2,
    isOpen: false,
    opensAt: null,
    closesAt: null,
    breaks: [],
  },
]

describe('getTodayHours', () => {
  it('returns today opening hours when the day is open', () => {
    expect(getTodayHours(week, 1)).toBe('Today 09:00 – 19:00')
  })

  it('returns closed today when the day is closed', () => {
    expect(getTodayHours(week, 2)).toBe('Closed today')
  })

  it('returns closed today when the day is missing', () => {
    expect(getTodayHours(week, 3)).toBe('Closed today')
  })
})
