import { zodResolver } from '@hookform/resolvers/zod'
import type { UserRole } from '@/features/auth/types'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { registerSchema, type RegisterValues } from '../schemas'
import { supabase } from '@/lib/supabase'
import { ROUTES } from '@/constants/routes'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

interface RegisterFormProps {
  role: UserRole
}

export function RegisterForm({ role }: RegisterFormProps) {
  const navigate = useNavigate()
  const [isEmailSent, setIsEmailSent] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', email: '', password: '', confirmPassword: '' },
  })

  async function onSubmit(values: RegisterValues) {
    const { data, error } = await supabase.auth.signUp({
      email: values.email,
      password: values.password,
      options: {
        data: { full_name: values.fullName, role },
        emailRedirectTo: window.location.origin,
      },
    })

    if (error) {
      setError('root', { message: error.message })
      return
    }
    if (data.session) {
      navigate(ROUTES.home)
      return
    }
    setIsEmailSent(true)
  }

  if (isEmailSent) {
    return (
      <div role="status">
        <h2 className="text-lg font-semibold">Check your email</h2>
        <p className="mt-2 text-sm text-foreground/70">
          If this address can be registered, we have sent a confirmation link to it.
        </p>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Full name"
        autoComplete="name"
        error={errors?.fullName?.message}
        {...register('fullName')}
      />
      <Input
        label="Email"
        type="email"
        autoComplete="email"
        error={errors?.email?.message}
        {...register('email')}
      />
      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        error={errors?.password?.message}
        {...register('password')}
      />
      <Input
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        {...register('confirmPassword')}
      />
      {errors.root && (
        <p role="alert" className="text-sm text-error">
          {errors.root.message}
        </p>
      )}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account…' : 'Create account'}
      </Button>
    </form>
  )
}
