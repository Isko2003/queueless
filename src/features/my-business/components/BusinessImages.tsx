import { useState } from 'react'
import { useSetBusinessImage } from '../hooks'
import { getBusinessImageUrl } from '@/features/businesses/api'
import { FileButton } from '@/components/ui/FileButton'
import { validateImageFile } from '@/utils/image-file'
import { Button } from '@/components/ui/Button'
import type { MyBusiness } from '../api'

interface FieldProps {
  ownerId: string
  businessId: string
  kind: 'logo' | 'cover'
  path: string | null
}

function ImageField({ ownerId, businessId, kind, path }: FieldProps) {
  const save = useSetBusinessImage()
  const [fileError, setFileError] = useState<string | null>(null)
  const url = getBusinessImageUrl(path)
  const submit = (file: File | null) =>
    save.mutate({ ownerId, businessId, kind, file, previousPath: path })
  const error = fileError ?? (save.isError ? 'We could not update the image.' : null)

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium capitalize">{kind}</p>
      {url ? (
        <img
          src={url}
          alt={`Current ${kind}`}
          className="h-24 w-full rounded-lg border border-border object-contain"
        />
      ) : (
        <p className="flex h-24 items-center justify-center rounded-lg border border-border text-sm text-foreground/70">
          No {kind} yet
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <FileButton
          label={save.isPending ? 'Saving…' : `Upload ${kind}`}
          accept="image/jpeg,image/png,image/webp"
          disabled={save.isPending}
          onSelect={(file) => {
            const problem = validateImageFile(file)
            setFileError(problem)
            if (!problem) submit(file)
          }}
        />
        {path && (
          <Button
            variant="ghost"
            size="sm"
            disabled={save.isPending}
            aria-label={`Remove ${kind}`}
            onClick={() => {
              setFileError(null)
              submit(null)
            }}
          >
            Remove
          </Button>
        )}
      </div>
      {error && (
        <p role="alert" className="text-sm text-error-strong">
          {error}
        </p>
      )}
    </div>
  )
}

export function BusinessImages({ ownerId, business }: { ownerId: string; business: MyBusiness }) {
  const shared = { ownerId, businessId: business.id }
  return (
    <section className="mt-6 grid gap-4 sm:grid-cols-2">
      <h2 className="sr-only">Images</h2>
      <ImageField {...shared} kind="logo" path={business.logoPath} />
      <ImageField {...shared} kind="cover" path={business.coverPath} />
    </section>
  )
}
