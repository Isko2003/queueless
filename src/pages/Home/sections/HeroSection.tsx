import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-linear-to-b from-primary/10 to-background"
    >
      <Container className="flex flex-col items-center py-16 text-center sm:py-24 lg:py-32">
        <h1
          id="hero-heading"
          className="max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Your Time Matters. Book Smarter.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-balance text-foreground/70">
          Discover services, find available time slots, and book your next appointment without
          making a single phone call.
        </p>
        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink to={ROUTES.explore} size="lg">
            Explore Businesses
          </ButtonLink>
          <ButtonLink to={`${ROUTES.register}?role=business-owner`} variant="outline" size="lg">
            List Your Business
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
