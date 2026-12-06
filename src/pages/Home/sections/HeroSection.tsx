import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { BookingPreview } from '@/pages/Home/components/BookingPreview'

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-linear-to-b from-primary/10 to-background"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-secondary/20 blur-3xl"
      />
      <Container className="relative grid items-center gap-12 pt-12 pb-10 sm:pt-20 sm:pb-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-24 lg:pb-14">
        <div className="text-center lg:text-left">
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Your Time Matters. <span className="block text-primary">Book Smarter.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-balance text-foreground/70 lg:mx-0">
            Discover services, find available time slots, and book your next appointment without
            making a single phone call.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <ButtonLink to={ROUTES.explore} size="lg">
              Explore Businesses
            </ButtonLink>
            <ButtonLink to={ROUTES.registerAsBusinessOwner} variant="outline" size="lg">
              List Your Business
            </ButtonLink>
          </div>
        </div>
        <BookingPreview />
      </Container>
    </section>
  )
}
