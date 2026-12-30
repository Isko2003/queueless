// @vitest-environment jsdom

import '@/test/component-setup'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Textarea } from './Textarea'

describe('Textarea', () => {
  it('associates the label with the textarea', () => {
    render(<Textarea label="Message" name="message" />)

    expect(screen.getByLabelText('Message')).toBeInTheDocument()
  })

  it('exposes the error as an accessible description', () => {
    render(<Textarea label="Message" name="message" error="Message is required." />)

    const textarea = screen.getByLabelText('Message')

    expect(textarea).toHaveAttribute('aria-invalid', 'true')
    expect(textarea).toHaveAccessibleDescription('Message is required.')
  })

  it('links the label without an id or a name', () => {
    render(<Textarea label="Notes" />)

    expect(screen.getByLabelText('Notes')).toBeInTheDocument()
  })
})
