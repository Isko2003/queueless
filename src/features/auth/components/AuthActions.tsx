import { Button } from '@/components/ui/Button'
import { useAuth } from '../use-auth'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { useProfile } from '../use-profile'

export function AuthActions() {
  const { user, isLoading, signOut } = useAuth()
  const { data: profile } = useProfile()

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
      <>
        <span className="hidden max-w-40 truncate text-sm text-foreground/70 lg:inline">
          {profile ? (profile.full_name ?? profile.email) : ''}
        </span>
        <Button variant="outline" size="sm" onClick={() => void handleSignOut()}>
          Sign out
        </Button>
      </>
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
