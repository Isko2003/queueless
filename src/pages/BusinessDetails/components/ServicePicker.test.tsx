// @vitest-environment jsdom
import '@/test/component-setup'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { ServicePicker } from '@/pages/BusinessDetails/components/ServicePicker'

const services = [
  {
    id: 's1',
    name: 'Haircut',
    description: null,
    price: 15,
    durationMinutes: 30,
  },
]

function setup(list = services) {
  render(
    <MemoryRouter>
      <ServicePicker businessSlug="cedar" services={list} />
    </MemoryRouter>,
  )
}

describe('ServicePicker', () => {
  it('disables booking until a service is chosen', () => {
    setup()
    expect(screen.getByRole('button', { name: 'Book appointment' })).toBeDisabled()
  })

  it('links to the booking page after a choice', async () => {
    setup()
    await userEvent.setup().click(screen.getByRole('radio', { name: /Haircut/ }))
    expect(screen.getByRole('link', { name: 'Book appointment' })).toHaveAttribute(
      'href',
      '/business/cedar/book?service=s1',
    )
  })

  it('shows a message when no services are available', () => {
    setup([])

    expect(screen.getByText(/not added any services/i)).toBeInTheDocument()
  })
})
