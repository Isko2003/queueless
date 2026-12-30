import { useId, type ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/cn'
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
          <div className="max-w-2xl">
            <h2 id={headingId} className="text-3xl font-bold text-balance sm:text-4xl">
              {heading}
            </h2>
            {description && <p className="mt-3 text-muted">{description}</p>}
          </div>
        </Reveal>

        <div className="mt-10">{children}</div>
      </Container>
    </section>
  )
}
