import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { updatePasswordSchema, type UpdatePasswordValues } from '../schemas'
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
        <p className="mt-2 text-sm text-foreground/70">Your password has been updated.</p>
        <ButtonLink to={ROUTES.home}>Go to home page</ButtonLink>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Password"
        type="password"
        autoComplete="password"
        error={errors?.password?.message}
        {...register('password')}
      />
      {errors.root && (
        <p role="alert" className="text-sm text-error">
          {errors.root.message}
        </p>
      )}
      <Input
        label="Confirm Password"
        type="password"
        autoComplete="confirmPassword"
        error={errors?.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isUpdated ? 'Updating...' : 'Update Password'}
      </Button>
    </form>
  )
}
