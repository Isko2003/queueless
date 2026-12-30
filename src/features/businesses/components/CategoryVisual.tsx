import { getBusinessImageUrl } from '@/features/businesses/api'
import type { CategorySlug } from '@/features/businesses/categories'
import { CATEGORY_ICONS } from '@/features/businesses/category-icons'
import { getMonogram, getToneIndex } from '@/features/businesses/monogram'
import { cn } from '@/lib/cn'

const TONES = [
  'bg-mint text-primary',
  'bg-tone-clay text-tone-clay-ink',
  'bg-tone-iris text-tone-iris-ink',
  'bg-tone-sand text-tone-sand-ink',
]

interface CategoryVisualProps {
  name: string
  slug: string
  categorySlug: CategorySlug
  coverPath: string | null
  logoPath: string | null
  eager?: boolean
  className?: string
}

export function CategoryVisual(props: CategoryVisualProps) {
  const Icon = CATEGORY_ICONS[props.categorySlug]
  const coverUrl = getBusinessImageUrl(props.coverPath)
  const logoUrl = getBusinessImageUrl(props.logoPath)

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        TONES[getToneIndex(props.slug, TONES.length)],
        props.className,
      )}
    >
      {coverUrl && (
        <img
          src={coverUrl}
          alt=""
          loading={props.eager ? 'eager' : 'lazy'}
          className="absolute inset-0 size-full object-cover"
        />
      )}
      {logoUrl ? (
        <img
          src={logoUrl}
          alt=""
          className="absolute bottom-3 left-4 size-16 rounded-xl border border-border bg-surface object-cover"
        />
      ) : (
        !coverUrl && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 left-5 font-display text-6xl leading-none font-extrabold"
          >
            {getMonogram(props.name)}
          </span>
        )
      )}
      <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-lg bg-surface text-foreground">
        <Icon size={18} aria-hidden="true" />
      </span>
    </div>
  )
}
