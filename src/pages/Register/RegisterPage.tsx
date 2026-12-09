import { ROLE_QUERY_PARAM, ROUTES } from '@/constants/routes'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { RegisterForm } from '@/features/auth/components/RegisterForm'
import { parseRoleParam } from '@/features/auth/role-param'
import { Link, useSearchParams } from 'react-router'

export default function RegisterPage() {
  const [searchParams] = useSearchParams()
  const role = parseRoleParam(searchParams.get(ROLE_QUERY_PARAM))
  const isBusinessOwner = role === 'business_owner'

  return (
    <>
      <title>Create an account – QueueLess</title>
      <AuthCard
        title={isBusinessOwner ? 'Register your business' : 'Create your account'}
        description={
          isBusinessOwner
            ? 'Create a business owner account to list your business and manage bookings.'
            : 'Create a customer account to book appointments.'
        }
        footer={
          <>
            <p>
              {isBusinessOwner ? 'Looking to book instead?' : 'Own a business?'}{' '}
              <Link
                to={isBusinessOwner ? ROUTES.register : ROUTES.registerAsBusinessOwner}
                className="font-medium text-primary hover:underline"
              >
                {isBusinessOwner ? 'Create a customer account' : 'Register as a business owner'}
              </Link>
            </p>
            <p>
              Already have an account?{' '}
              <Link to={ROUTES.login} className="font-medium text-primary hover:underline">
                Log in
              </Link>
            </p>
          </>
        }
      >
        <RegisterForm role={role} />
      </AuthCard>
    </>
  )
}
