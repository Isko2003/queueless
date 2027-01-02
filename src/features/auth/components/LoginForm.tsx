import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { supabase } from '@/lib/supabase'
import { getLoginErrorMessage } from '../login-errors'
import { loginSchema, type LoginValues } from '../schemas'

export function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const [unconfirmedEmail, setUnconfirmedEmail] = useState<string | null>(null)
  const [resendState, setResendState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  async function onSubmit(values: LoginValues) {
    setUnconfirmedEmail(null)
    setResendState('idle')

    const { error } = await supabase.auth.signInWithPassword(values)

    if (!error) return

    if (error.code === 'email_not_confirmed') {
      setUnconfirmedEmail(values.email)
    }

    setError('root', {
      message: getLoginErrorMessage(error.code),
    })
  }

  async function resend(email: string) {
    setResendState('sending')

    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
      options: { emailRedirectTo: window.location.origin },
    })

    setResendState(error ? 'failed' : 'sent')
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label="Password"
        type="password"
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />

      {errors.root && (
        <p role="alert" className="text-sm text-error">
          {errors.root.message}
        </p>
      )}

      {unconfirmedEmail && (
        <div className="text-sm">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={resendState === 'sending' || resendState === 'sent'}
            onClick={() => void resend(unconfirmedEmail)}
          >
            Resend confirmation email
          </Button>

          <p role="status" className="mt-2 text-muted">
            {resendState === 'sent'
              ? 'Sent. Check your inbox.'
              : resendState === 'failed'
                ? 'Could not send. Try again in a minute.'
                : ''}
          </p>
        </div>
      )}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in…' : 'Log in'}
      </Button>
    </form>
  )
}
