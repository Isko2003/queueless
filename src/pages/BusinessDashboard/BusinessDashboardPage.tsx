import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'

export default function BusinessDashboardPage() {
  return (
    <Container className="py-12">
      <title>Business Dashboard – QueueLess</title>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Business dashboard</h1>

        <ButtonLink to={ROUTES.profile} variant="outline">
          Profile
        </ButtonLink>

        <ButtonLink to={ROUTES.dashboard} variant="ghost" size="sm">
          My bookings
        </ButtonLink>
      </div>
      <p className="mt-2 text-foreground/70">planned and not available yet</p>
    </Container>
  )
}
