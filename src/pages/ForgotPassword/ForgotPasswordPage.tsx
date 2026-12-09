import { ROUTES } from '@/constants/routes'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm'
import { Link } from 'react-router'

export default function ForgotPasswordPage() {
  return (
    <>
      <title>Reset your password - QueueLess</title>
      <AuthCard
        title="Reset your password"
        description="Reset your password with email quickly"
        footer={
          <p>
            <Link to={ROUTES.login} className="font-medium text-primary hover:underline">
              Back to log in
            </Link>
          </p>
        }
      >
        <ForgotPasswordForm />
      </AuthCard>
    </>
  )
}
