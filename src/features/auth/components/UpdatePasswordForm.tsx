import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { updatePasswordSchema, type UpdatePasswordValues } from '@/features/auth/schemas'
import { zodResolver } from '@hookform/resolvers/zod'
import { supabase } from '@/lib/supabase'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'

export function UpdatePasswordForm() {
  const [isUpdated, setIsUpdated] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UpdatePasswordValues>({
    resolver: zodResolver(updatePasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  async function onSubmit(values: UpdatePasswordValues) {
    const { error } = await supabase.auth.updateUser({ password: values.password })
    if (error) {
      setError('root', { message: error.message })
      return
    }
    setIsUpdated(true)
  }
  if (isUpdated) {
    return (
      <div role="status">
        <h2 className="text-xl font-semibold">Password updated</h2>
        <p className="mt-2 text-sm text-foreground/70">
          You can now sign in with your new password.
        </p>
        <ButtonLink to={ROUTES.home} className="mt-4">
          Go to home page
        </ButtonLink>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password')}
      />
      <Input
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        error={errors?.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      {errors.root && (
        <p role="alert" className="text-sm text-error">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Updating...' : 'Update Password'}
      </Button>
    </form>
  )
}
