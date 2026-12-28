interface EmailItem {
  title: string
  message: string
}

export function buildEmail(item: EmailItem, appUrl: string): { subject: string; text: string } {
  const baseUrl = appUrl.replace(/\/+$/, '')

  const text = baseUrl
    ? `${item.message}\n\nOpen QueueLess: ${baseUrl}/notifications`
    : item.message

  return {
    subject: `QueueLess: ${item.title}`,
    text,
  }
}
