import { describe, expect, it } from 'vitest'
import { buildEmail } from './email.ts'

describe('buildEmail', () => {
  const item = {
    title: 'Booking confirmed',
    message: 'Your appointment has been confirmed.',
  }

  it('includes the notifications URL when appUrl is provided', () => {
    expect(buildEmail(item, 'https://queueless.com')).toEqual({
      subject: 'QueueLess: Booking confirmed',
      text: 'Your appointment has been confirmed.\n\nOpen QueueLess: https://queueless.com/notifications',
    })
  })

  it('does not duplicate the trailing slash', () => {
    expect(buildEmail(item, 'https://queueless.com/')).toEqual({
      subject: 'QueueLess: Booking confirmed',
      text: 'Your appointment has been confirmed.\n\nOpen QueueLess: https://queueless.com/notifications',
    })
  })

  it('omits the link when appUrl is empty', () => {
    expect(buildEmail(item, '')).toEqual({
      subject: 'QueueLess: Booking confirmed',
      text: 'Your appointment has been confirmed.',
    })
  })
})
