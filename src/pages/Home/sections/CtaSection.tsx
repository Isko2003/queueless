import { useId } from 'react'
import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'

export function CtaSection() {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="pb-12 sm:pb-16">
      <Container>
        <div className="grid gap-8 rounded-xl bg-ink p-8 text-white sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 id={headingId} className="text-3xl font-bold text-balance sm:text-4xl">
              Ready to spend less time waiting?
            </h2>
            <p className="mt-3 max-w-xl text-white/75">
              Find a business and book your next appointment, or bring your own business to
              QueueLess.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to={ROUTES.explore} size="lg">
              Explore Businesses
            </ButtonLink>
            <ButtonLink to={ROUTES.registerAsBusinessOwner} variant="outline" size="lg">
              List Your Business
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  )
}
