import { Section } from '@/components/layout/Section'
import { CalendarCheck, CircleCheck, Search, type LucideIcon } from 'lucide-react'

interface HowItWorksStep {
  title: string
  description: string
  icon: LucideIcon
}

const STEPS: HowItWorksStep[] = [
  {
    title: 'Find a business',
    description: 'Search by service or location and browse local businesses.',
    icon: Search,
  },
  {
    title: 'Choose a time',
    description: 'Pick a service and see which time slots are available.',
    icon: CalendarCheck,
  },
  {
    title: 'Book online',
    description: 'Reserve your appointment in a few clicks and keep track of it from your account.',
    icon: CircleCheck,
  },
]

export function HowItWorksSection() {
  return (
    <Section
      heading="How It Works"
      description="Booking an appointment takes three simple steps."
      className="border-y border-border bg-surface"
    >
      <ol className="grid gap-8 md:grid-cols-3">
        {STEPS.map((step, index) => {
          const Icon = step.icon
          return (
            <li key={step.title} className="flex flex-col items-center text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon size={28} />
              </span>
              <p className="mt-4 text-sm font-semibold text-primary">Step {index + 1}</p>
              <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-foreground/70">{step.description}</p>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
