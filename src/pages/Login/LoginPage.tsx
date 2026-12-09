import { ROUTES } from '@/constants/routes'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { LoginForm } from '@/features/auth/components/LoginForm'
import { Link } from 'react-router'

export default function LoginPage() {
  return (
    <>
      <title>Log in – QueueLess</title>
      <AuthCard
        title="Welcome back"
        description="Log in to manage your appointments."
        footer={
          <>
            <p>
              <Link to={ROUTES.forgotPassword} className="font-medium text-primary hover:underline">
                Forgot your password?
              </Link>
            </p>
            <p>
              New to QueueLess?{' '}
              <Link to={ROUTES.register} className="font-medium text-primary hover:underline">
                Create an account
              </Link>
            </p>
          </>
        }
      >
        <LoginForm />
      </AuthCard>
    </>
  )
}
