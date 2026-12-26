import type { Profile } from '@/features/auth/types'
import { useId, useState, type ChangeEvent } from 'react'
import { useRemoveAvatar, useReplaceAvatar } from '../use-profile-mutations'
import { getAvatarUrl } from '../api'
import { validateAvatarFile } from '../avatar'
import { cn } from '@/lib/cn'
import { buttonStyles } from '@/components/ui/button-styles'
import { Button } from '@/components/ui/Button'

export function AvatarField({ profile }: { profile: Profile }) {
  const inputId = useId()
  const [fileError, setFileError] = useState<string | null>(null)
  const replace = useReplaceAvatar()
  const remove = useRemoveAvatar()
  const url = getAvatarUrl(profile.avatar_url)
  const isBusy = replace.isPending || remove.isPending
  const initial = (profile.full_name || profile.email || '?').charAt(0).toUpperCase()

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    const problem = validateAvatarFile(file)
    setFileError(problem)
    remove.reset()
    if (!problem) replace.mutate({ userId: profile.id, file, previousPath: profile.avatar_url })
  }

  const error =
    fileError ??
    (replace.isError || remove.isError ? 'We could not update your photo. Please try again.' : null)

  return (
    <div className="flex flex-wrap items-center gap-4">
      {url ? (
        <img
          src={url}
          alt="Your profile photo"
          width={80}
          height={80}
          className="size-20 rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary"
        >
          {initial}
        </span>
      )}
      <div className="flex flex-wrap gap-2">
        <input
          id={inputId}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="peer sr-only"
          disabled={isBusy}
          onChange={handleChange}
        />
        <label
          htmlFor={inputId}
          className={cn(
            buttonStyles({ variant: 'outline', size: 'sm' }),
            'cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-primary',
            isBusy && 'pointer-events-none opacity-50',
          )}
        >
          {replace.isPending ? 'Uploading...' : 'Upload photo'}
        </label>
        {profile.avatar_url && (
          <Button
            variant="ghost"
            size="sm"
            disabled={isBusy}
            onClick={() => {
              setFileError(null)
              replace.reset()
              if (profile.avatar_url)
                remove.mutate({ userId: profile.id, path: profile.avatar_url })
            }}
          >
            Remove
          </Button>
        )}
      </div>
      {error && (
        <p role="alert" className="w-full text-sm text-error-strong">
          {error}
        </p>
      )}
    </div>
  )
}
