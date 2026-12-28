// @vitest-environment jsdom
import '@/test/component-setup'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it, vi } from 'vitest'
import { SlotPicker } from '@/features/bookings/components/SlotPicker'

it('shows business-local times and reports the chosen instant', async () => {
  const onSelect = vi.fn()
  const slots = [{ startsAt: '2026-12-28T05:00:00Z', endsAt: '2026-12-28T05:30:00Z' }]
  render(<SlotPicker slots={slots} timezone="Asia/Baku" selectedStart={null} onSelect={onSelect} />)

  await userEvent.setup().click(screen.getByRole('radio', { name: '09:00' }))

  expect(onSelect).toHaveBeenCalledWith('2026-12-28T05:00:00Z')
})
