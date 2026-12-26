import type { Profile } from '@/features/auth/types'
import { useUpdateProfile } from '../use-profile-mutations'
import { useForm } from 'react-hook-form'
import { profileSchema, type ProfileValues } from '../schemas'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export function ProfileForm({ profile }: { profile: Profile }) {
  const update = useUpdateProfile()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { fullName: profile.full_name ?? '', phone: profile.phone ?? '' },
  })

  return (
    <form
      noValidate
      className="flex flex-col gap-4"
      onSubmit={handleSubmit((values) =>
        update.mutate({ userId: profile.id, values }, { onSuccess: () => reset(values) }),
      )}
    >
      <Input
        label="Full name"
        autoComplete="name"
        error={errors.fullName?.message}
        {...register('fullName')}
      />
      <Input
        label="Phone (optional)"
        type="tel"
        autoComplete="tel"
        error={errors.phone?.message}
        {...register('phone')}
      />
      <Input label="Email" value={profile.email ?? ''} disabled readOnly />

      {update.isError && (
        <p role="alert" className="text-sm text-error-strong">
          We could not save your profile. Please try again.
        </p>
      )}
      <p role="status" className="text-sm text-foreground/70">
        {update.isSuccess && !isDirty ? 'Profile saved.' : ''}
      </p>
      <Button type="submit" className="self-start" disabled={!isDirty || update.isPending}>
        {update.isPending ? 'Saving…' : 'Save changes'}
      </Button>
    </form>
  )
}
