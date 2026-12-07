import { Section } from '@/components/layout/Section'
import { Reveal } from '@/components/ui/Reveal'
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
      <Reveal className="relative">
        <div
          aria-hidden="true"
          className="absolute top-7 right-[calc((100%-4rem)/6)] left-[calc((100%-4rem)/6)] hidden border-t-2 border-dashed border-primary/30 md:block"
        />
        <ol className="relative grid md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => {
            const Icon = step.icon
            return (
              <li
                key={step.title}
                className="relative flex gap-4 pb-10 last:pb-0 md:flex-col md:items-center md:pb-0 md:text-center"
              >
                {index < STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-14 bottom-0 left-7 w-px -translate-x-1/2 bg-primary/30 md:hidden"
                  />
                )}
                <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
                  <Icon size={26} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-primary">Step {index + 1}</p>
                  <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-foreground/70">{step.description}</p>
                </div>
              </li>
            )
          })}
        </ol>
      </Reveal>
    </Section>
  )
}
