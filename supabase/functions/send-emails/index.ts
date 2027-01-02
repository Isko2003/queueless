import nodemailer from 'npm:nodemailer@11.4.1'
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

  const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: env('SMTP_USER'), pass: env('SMTP_PASSWORD') },
  })

  for (const item of items) {
    try {
      await transport.sendMail({
        from: env('EMAIL_FROM'),
        to: item.email,
        ...buildEmail(item, env('APP_URL')),
      })
      const marked = await supabase.rpc('mark_email_sent', { p_id: item.id })
      if (marked.error) console.error(marked.error.message)
      else sent += 1
    } catch (sendError) {
      // SMTP messages can contain addresses, so only the error type is logged.
      console.error(
        `Email ${item.id} failed: ${sendError instanceof Error ? sendError.name : 'unknown'}`,
      )
    }
  }

  return Response.json({ claimed: items.length, sent })
})
