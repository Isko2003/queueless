import { Container } from '@/components/layout/Container'
import type { UserRole } from '../types'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { DASHBOARD_PATHS } from '../role-routes'

export function AccessDenied({ role }: { role: UserRole }) {
  return (
    <Container className="py-16 text-center">
      <title>Access denied – QueueLess</title>
      <h1 className="text-2xl font-bold tracking-tight">You do not have access to this page</h1>
      <p className="mt-2 text-foreground/70">This area is available to a different account type.</p>
      <ButtonLink to={DASHBOARD_PATHS[role]} className="mt-6">
        Go to your dashboard
      </ButtonLink>
    </Container>
  )
}
