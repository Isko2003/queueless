import { createClient } from 'npm:@supabase/supabase-js@2'
import { buildEmail } from './email.ts'

interface PendingEmail {
  id: string
  email: string
  title: string
  message: string
}

const env = (name: string) => Deno.env.get(name) ?? ''

Deno.serve(async (request): Promise<Response> => {
  const secret = env('CRON_SECRET')
  if (!secret || request.headers.get('x-cron-secret') !== secret) {
    return new Response('Unauthorized', { status: 401 })
  }

  const keys = JSON.parse(env('SUPABASE_SECRET_KEYS') || '{}')
  const supabase = createClient(
    env('SUPABASE_URL'),
    keys.default ?? env('SUPABASE_SERVICE_ROLE_KEY'),
  )

  const { data, error } = await supabase.rpc('claim_pending_emails', {
    p_limit: 10,
  })

  if (error) {
    console.error(error.message)
    return new Response('Claim failed', { status: 500 })
  }

  const items: PendingEmail[] = data ?? []

  let sent = 0

  for (const item of items) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env('RESEND_API_KEY')}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `notification/${item.id}`,
      },
      body: JSON.stringify({
        from: env('EMAIL_FROM'),
        to: [item.email],
        ...buildEmail(item, env('APP_URL')),
      }),
    })

    if (response.ok) {
      const marked = await supabase.rpc('mark_email_sent', {
        p_id: item.id,
      })

      if (marked.error) {
        console.error(`Failed to mark email ${item.id} as sent: ${marked.error.message}`)
      } else {
        sent += 1
      }
    } else {
      const errorBody = await response.text()

      console.error(`Email ${item.id} failed with status ${response.status}: ${errorBody}`)
    }

    await new Promise((resolve) => setTimeout(resolve, 600))
  }

  return Response.json({ claimed: items.length, sent })
})
