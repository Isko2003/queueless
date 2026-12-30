import type { ReactNode } from 'react'
import { Container } from '@/components/layout/Container'
import { cn } from '@/lib/cn'

const SLOTS = [
  ['09:00', 'taken'],
  ['09:30', 'free'],
  ['10:00', 'picked'],
  ['10:30', 'free'],
  ['11:00', 'free'],
  ['11:30', 'taken'],
  ['12:00', 'taken'],
  ['12:30', 'free'],
]
const TONES: Record<string, string> = {
  free: 'border border-white/40',
  taken: 'bg-white/10 text-white/70',
  picked: 'bg-white text-ink',
}

interface AuthCardProps {
  title: string
  description: string
  children: ReactNode
  footer?: ReactNode
}

export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <Container className="py-8 sm:py-14">
      <div className="mx-auto grid max-w-md overflow-hidden rounded-xl border border-border bg-surface lg:max-w-4xl lg:grid-cols-2">
        <div className="hidden flex-col justify-between gap-10 bg-ink p-10 text-white lg:flex">
          <p className="font-display text-4xl leading-tight font-extrabold">
            Less waiting. More living.
          </p>
          <div aria-hidden="true" className="grid grid-cols-4 gap-2">
            {SLOTS.map(([time, tone]) => (
              <span
                key={time}
                className={cn('rounded-md py-2 text-center text-xs font-semibold', TONES[tone])}
              >
                {time}
              </span>
            ))}
          </div>
          <p className="text-sm text-white/75">Pick a free time and arrive when it is yours.</p>
        </div>
        <div className="p-6 sm:p-10">
          <h1 className="text-3xl font-extrabold">{title}</h1>
          <p className="mt-2 text-sm text-muted">{description}</p>
          <div className="mt-6">{children}</div>
          {footer && <div className="mt-6 space-y-2 text-sm text-muted">{footer}</div>}
        </div>
      </div>
    </Container>
  )
}
