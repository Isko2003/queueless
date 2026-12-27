import { describe, expect, it } from 'vitest'
import { getDayError, toWeekForm } from './schedule'

describe('getDayError', () => {
  it('returns null for a closed day', () => {
    expect(
      getDayError({
        dayOfWeek: 1,
        isOpen: false,
        opensAt: '',
        closesAt: '',
      }),
    ).toBeNull()
  })

  it('returns null for valid working hours', () => {
    expect(
      getDayError({
        dayOfWeek: 1,
        isOpen: true,
        opensAt: '09:00',
        closesAt: '18:00',
      }),
    ).toBeNull()
  })

  it('requires both times for an open day', () => {
    expect(
      getDayError({
        dayOfWeek: 1,
        isOpen: true,
        opensAt: '',
        closesAt: '18:00',
      }),
    ).toBe('Set both times.')
  })

  it('rejects equal opening and closing times', () => {
    expect(
      getDayError({
        dayOfWeek: 1,
        isOpen: true,
        opensAt: '09:00',
        closesAt: '09:00',
      }),
    ).toBe('Closing must be after opening.')
  })

  it('rejects closing time before opening time', () => {
    expect(
      getDayError({
        dayOfWeek: 1,
        isOpen: true,
        opensAt: '18:00',
        closesAt: '09:00',
      }),
    ).toBe('Closing must be after opening.')
  })
})

describe('toWeekForm', () => {
  it('fills seven closed days when nothing is saved', () => {
    expect(toWeekForm([]).map((day) => day.isOpen)).toEqual(Array(7).fill(false))
  })

  it('maps saved times to HH:MM', () => {
    const [monday] = toWeekForm([
      {
        day_of_week: 1,
        opening_time: '10:00:00',
        closing_time: '16:00:00',
        is_closed: false,
      },
    ])

    expect(monday).toEqual({
      dayOfWeek: 1,
      isOpen: true,
      opensAt: '10:00',
      closesAt: '16:00',
    })
  })
})
