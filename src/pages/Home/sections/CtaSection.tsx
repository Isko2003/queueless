import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { useId } from 'react'

export function CtaSection() {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="pb-12 sm:pb-16">
      <Container>
        <div className="rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12 sm:py-16">
          <h2
            id={headingId}
            className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-4xl"
          >
            Ready to spend less time waiting?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-balance text-primary-foreground/80">
            Find a business and book your next appointment, or bring your own business to QueueLess.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink to={ROUTES.explore} variant="outline" size="lg">
              Explore Businesses
            </ButtonLink>
            <ButtonLink
              to={ROUTES.registerAsBusinessOwner}
              variant="ghost"
              size="lg"
              className="border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
            >
              List Your Business
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
