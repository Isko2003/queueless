import { Container } from '@/components/layout/Container'

export default function DashboardPage() {
  return (
    <Container className="py-12">
      <title>Dashboard – QueueLess</title>
      <h1 className="text-2xl font-bold tracking-tight">Your dashboard</h1>
      <p className="mt-2 text-foreground/70">
        Your appointments will appear here. The customer dashboard is planned and not available yet.
      </p>
    </Container>
  )
}
