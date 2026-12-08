import { Button } from '@/components/ui/Button'
import { useAuth } from '../use-auth'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'

export function AuthActions() {
  const { user, isLoading, signOut } = useAuth()

  async function handleSignOut() {
    try {
      await signOut()
    } catch (error) {
      console.error(error)
    }
  }

  if (isLoading) {
    return (
      <div
        aria-hidden="true"
        className="h-9 w-40 rounded-lg bg-border/60 motion-safe:animate-pulse"
      />
    )
  }

  if (user) {
    return (
      <Button variant="outline" size="sm" onClick={() => void handleSignOut()}>
        Sign out
      </Button>
    )
  }

  return (
    <>
      <ButtonLink to={ROUTES.login} variant="ghost" size="sm">
        Log in
      </ButtonLink>
      <ButtonLink to={ROUTES.register} size="sm">
        Sign up
      </ButtonLink>
    </>
  )
}
