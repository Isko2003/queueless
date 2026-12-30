import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { TodayBoard } from '@/pages/Home/components/TodayBoard'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="py-14 sm:py-20">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-12">
          <h1
            id="hero-heading"
            className="text-5xl leading-none font-extrabold text-balance sm:text-6xl lg:text-6xl"
          >
            <span className="block">Your Time Matters.</span>{' '}
            <span className="block">Book Smarter.</span>
          </h1>
          <div>
            <p className="text-lg text-muted">
              Discover services, find available time slots, and book your next appointment without
              making a single phone call.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to={ROUTES.explore} size="lg">
                Explore Businesses
              </ButtonLink>
              <ButtonLink to={ROUTES.registerAsBusinessOwner} variant="outline" size="lg">
                List Your Business
              </ButtonLink>
            </div>
          </div>
        </div>
        <TodayBoard />
      </Container>
    </section>
  )
}
