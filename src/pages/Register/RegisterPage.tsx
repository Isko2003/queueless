import { Container } from '@/components/layout/Container'
import { Card } from '@/components/ui/Card'
import { ROLE_QUERY_PARAM, ROUTES } from '@/constants/routes'
import { RegisterForm } from '@/features/auth/components/RegisterForm'
import { parseRoleParam } from '@/features/auth/role-param'
import { Link, useSearchParams } from 'react-router'

export default function RegisterPage() {
  const [searchParams] = useSearchParams()
  const role = parseRoleParam(searchParams.get(ROLE_QUERY_PARAM))
  const isBusinessOwner = role === 'business_owner'

  return (
    <Container className="py-12 sm:py-16">
      <title>Create an account – QueueLess</title>
      <Card className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold tracking-tight">
          {isBusinessOwner ? 'Register your business' : 'Create your account'}
        </h1>
        <p className="mt-2 text-sm text-foreground/70">
          {isBusinessOwner
            ? 'Create a business owner account to list your business and manage bookings.'
            : 'Create a customer account to book appointments.'}
        </p>
        <div className="mt-6">
          <RegisterForm role={role} />
        </div>
        <p className="mt-6 text-sm text-foreground/70">
          {isBusinessOwner ? 'Looking to book instead?' : 'Own a business?'}{' '}
          <Link
            to={isBusinessOwner ? ROUTES.register : ROUTES.registerAsBusinessOwner}
            className="font-medium text-primary hover:underline"
          >
            {isBusinessOwner ? 'Create a customer account' : 'Register as a business owner'}
          </Link>
        </p>
        <p className="mt-2 text-sm text-foreground/70">
          Already have an account?{' '}
          <Link to={ROUTES.login} className="font-medium text-primary hover:underline">
            Log in
          </Link>
        </p>
      </Card>
    </Container>
  )
}
