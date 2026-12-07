import { cn } from '@/lib/cn'
import { useId, type ComponentPropsWithoutRef } from 'react'
import { Container } from './Container'
import { Reveal } from '../ui/Reveal'

interface SectionProps extends ComponentPropsWithoutRef<'section'> {
  heading: string
  description?: string
}

export function Section({ heading, description, className, children, ...props }: SectionProps) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className={cn('py-12 sm:py-16', className)} {...props}>
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 id={headingId} className="text-3xl font-bold tracking-tight text-balance">
            {heading}
          </h2>
          {description && <p className="mt-4 text-balance text-foreground/70">{description}</p>}
        </Reveal>
        <div className="mt-10">{children}</div>
      </Container>
    </section>
  )
}
