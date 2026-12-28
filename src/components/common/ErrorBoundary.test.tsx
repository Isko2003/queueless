// @vitest-environment jsdom
import '@/test/component-setup'
import { render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'

function Broken(): never {
  throw new Error('boom')
}

it('shows a fallback instead of a blank page', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})
  render(
    <ErrorBoundary resetKey="/a">
      <Broken />
    </ErrorBoundary>,
  )
  expect(screen.getByText('Something went wrong on this page.')).toBeInTheDocument()
})

it('resets when the resetKey changes', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {})

  const { rerender } = render(
    <ErrorBoundary resetKey="/a">
      <Broken />
    </ErrorBoundary>,
  )

  expect(screen.getByText('Something went wrong on this page.')).toBeInTheDocument()

  rerender(
    <ErrorBoundary resetKey="/b">
      <p>Healthy page content</p>
    </ErrorBoundary>,
  )

  expect(screen.getByText('Healthy page content')).toBeInTheDocument()
})
