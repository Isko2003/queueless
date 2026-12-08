import { Container } from '@/components/layout/Container'
import { Card } from '@/components/ui/Card'
import { ROUTES } from '@/constants/routes'
import { LoginForm } from '@/features/auth/components/LoginForm'
import { Link } from 'react-router'

export default function LoginPage() {
  return (
    <Container className="py-12 sm:py-16">
      <title>Log in – QueueLess</title>
      <Card className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="mt-2 text-sm text-foreground/70">Log in to manage your appointments.</p>
        <div className="mt-6">
          <LoginForm />
        </div>
        <p className="mt-6 text-sm text-foreground/70">
          New to QueueLess?{' '}
          <Link to={ROUTES.register} className="font-medium text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </Card>
    </Container>
  )
}
