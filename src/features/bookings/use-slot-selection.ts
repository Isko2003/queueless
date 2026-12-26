import { useSearchParams } from 'react-router'
import type { BusinessDetails } from '../businesses/types'
import { useState } from 'react'
import {
  addDays,
  BOOKING_HORIZON_DAYS,
  isoWeekday,
  parseDateParam,
  STRIP_DAYS,
  todayInTimeZone,
} from './dates'
import { useAvailableSlots } from './use-available-slots'

export function useSlotSelection(
  business: BusinessDetails,
  serviceId: string,
  excludeAppointmentId?: string,
) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedStart, setSelectedStart] = useState<string | null>(null)

  const min = todayInTimeZone(business.timezone)
  const max = addDays(min, BOOKING_HORIZON_DAYS)
  const days = Array.from({ length: STRIP_DAYS }, (_, index) => addDays(min, index))
  const openWeekdays = new Set(business.week.filter((d) => d.isOpen).map((d) => d.dayOfWeek))
  const date =
    parseDateParam(searchParams.get('date'), min, max) ??
    days.find((day) => openWeekdays.has(isoWeekday(day))) ??
    min

  const slots = useAvailableSlots(serviceId, date, excludeAppointmentId)
  const selected = slots.data?.find((slot) => slot.startsAt === selectedStart)

  function setDate(next: string) {
    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous)
        params.set('date', next)
        return params
      },
      { replace: true },
    )
  }

  return {
    date,
    days,
    min,
    max,
    openWeekdays,
    setDate,
    slots,
    selected,
    selectedStart,
    setSelectedStart,
  }
}

export type SlotSelection = ReturnType<typeof useSlotSelection>
