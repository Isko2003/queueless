import { Section } from '@/components/layout/Section'
import { Reveal } from '@/components/ui/Reveal'
import { STAGGER_MS } from '@/constants/motion'
import {
  Bell,
  CalendarCheck,
  Clock,
  ListChecks,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from 'lucide-react'

interface Feature {
  title: string
  description: string
  icon: LucideIcon
}

const FEATURES: Feature[] = [
  {
    title: 'See real availability',
    description: 'Check open time slots for a service before you book. No calls, no waiting.',
    icon: CalendarCheck,
  },
  {
    title: 'No double bookings',
    description: 'A time slot can be booked by one customer only, checked at the database level.',
    icon: ShieldCheck,
  },
  {
    title: 'Book on your schedule',
    description: 'Reserve an appointment from your phone or computer, whenever it suits you.',
    icon: Smartphone,
  },
  {
    title: 'Never miss an opening',
    description: 'Join a waiting list when your preferred time is taken and get notified.',
    icon: ListChecks,
  },
  {
    title: 'Stay informed',
    description: 'Get notifications about confirmations, changes and appointment reminders.',
    icon: Bell,
  },
  {
    title: 'Save time',
    description: 'Skip the back-and-forth messages and book in a few clicks.',
    icon: Clock,
  },
]

export function WhyQueueLessSection() {
  return (
    <Section
      heading="Why QueueLess?"
      description="Built to make booking simple for customers and reliable for businesses."
    >
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, index) => {
          const Icon = feature.icon
          return (
            <li key={feature.title}>
              <Reveal delay={index * STAGGER_MS} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon size={22} />
                </span>
                <div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-1 text-sm text-foreground/70">{feature.description}</p>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
