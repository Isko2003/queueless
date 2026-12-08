import { Button } from '@/components/ui/Button'
import { useAuth } from '../use-auth'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { useProfile } from '../use-profile'
import { ROUTES } from '@/constants/routes'
import { DASHBOARD_PATHS } from '../role-routes'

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
        {profile && (
          <ButtonLink to={DASHBOARD_PATHS[profile.role]} variant="ghost" size="sm">
            Dashboard
          </ButtonLink>
        )}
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
