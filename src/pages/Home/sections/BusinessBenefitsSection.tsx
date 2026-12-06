import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { CircleCheck } from 'lucide-react'
import { useId } from 'react'

const BENEFITS = [
  {
    title: 'One dashboard for every booking',
    description: 'Review requests, confirm or reject them and keep your calendar in order.',
  },
  {
    title: 'Services and hours under your control',
    description: 'Set prices, durations, working hours, breaks and days off.',
  },
  {
    title: 'Fewer empty slots',
    description: 'When a customer cancels, people on your waiting list can be offered the opening.',
  },
  {
    title: 'Insight into your business',
    description: 'Follow appointment trends and revenue from completed appointments.',
  },
]

export function BusinessBenefitsSection() {
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className="border-y border-border bg-surface py-12 sm:py-16"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2 id={headingId} className="text-3xl font-bold tracking-tight text-balance">
            Grow your business with QueueLess
          </h2>
          <p className="mt-4 text-foreground/70">
            Replace phone calls, messages and paper notebooks with one organised booking system.
          </p>
          <ButtonLink to={ROUTES.registerAsBusinessOwner} size="lg" className="mt-8">
            List Your Business
          </ButtonLink>
        </div>
        <ul className="space-y-6">
          {BENEFITS.map((benefit) => (
            <li key={benefit.title} className="flex gap-3">
              <CircleCheck size={24} className="mt-0.5 shrink-0 text-primary" />
              <div>
                <h3 className="font-semibold">{benefit.title}</h3>
                <p className="mt-1 text-sm text-foreground/70">{benefit.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
