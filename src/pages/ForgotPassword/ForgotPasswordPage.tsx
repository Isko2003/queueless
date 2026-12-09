import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { ForgotPasswordForm } from '@/features/auth/components/ForgotPasswordForm'

export default function ForgotPasswordPage() {
  return (
    <>
      <title>Reset your password</title>
      <AuthCard title="Reset your password" description="Reset your password with email quickly">
        <ForgotPasswordForm />
        
        <ButtonLink to={ROUTES.login} className='mt-5'>Back to log in</ButtonLink>
      </AuthCard>
    </>
  )
}
