import { AuthCard } from '@/features/auth/components/AuthCard'
import { UpdatePasswordForm } from '@/features/auth/components/UpdatePasswordForm'

export default function UpdatePasswordPage() {
  return (
    <>
      <title>Choose a new password - QueueLess</title>
      <AuthCard title="Choose a new password" description="Change your password.">
        <UpdatePasswordForm />
      </AuthCard>
    </>
  )
}
