// @vitest-environment jsdom
import '@/test/component-setup'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { Pagination } from '@/components/ui/Pagination'
import userEvent from '@testing-library/user-event'

function setup(currentPage: number) {
  const onNavigate = vi.fn()
  render(
    <MemoryRouter>
      <Pagination
        currentPage={currentPage}
        totalPages={3}
        getPageHref={(page) => `/explore?page=${page}`}
        onNavigate={onNavigate}
      />
    </MemoryRouter>,
  )
  return onNavigate
}

describe('Pagination', () => {
  it('marks the current page', () => {
    setup(2)
    expect(screen.getByRole('link', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page')
  })

  it('has no previous link on the first page', () => {
    setup(1)
    expect(screen.queryByRole('link', { name: 'Previous page' })).not.toBeInTheDocument()
  })

  it('calls onNavigate once on a plain click', async () => {
    const onNavigate = setup(1)

    await userEvent.setup().click(screen.getByRole('link', { name: 'Page 2' }))

    expect(onNavigate).toHaveBeenCalledTimes(1)
  })

  it('does not call onNavigate on Ctrl+click', async () => {
    const onNavigate = setup(1)
    const user = userEvent.setup()

    await user.keyboard('{Control>}')
    await user.click(screen.getByRole('link', { name: 'Page 2' }))
    await user.keyboard('{/Control}')

    expect(onNavigate).not.toHaveBeenCalled()
  })
})
