import { cn } from '@/lib/cn'
import type { CategorySlug } from '../categories'
import { CATEGORY_ICONS } from '../category-icons'
import { getBusinessImageUrl } from '../api'

interface CategoryVisualProps {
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
        'relative flex items-center justify-center overflow-hidden bg-linear-to-br from-primary/15 to-secondary/10',
        props.className,
      )}
    >
      {coverUrl ? (
        <img
          src={coverUrl}
          alt=""
          loading={props.eager ? 'eager' : 'lazy'}
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(var(--color-primary)_1px,transparent_1px)] mask-[linear-gradient(to_bottom,black,transparent)] bg-size-[16px_16px] opacity-30"
        />
      )}
      {(!coverUrl || logoUrl) && (
        <span className="relative flex size-16 items-center justify-center overflow-hidden rounded-2xl bg-surface shadow-sm">
          {logoUrl ? (
            <img src={logoUrl} alt="" className="size-full object-cover" />
          ) : (
            <Icon size={32} className="text-primary" />
          )}
        </span>
      )}
    </div>
  )
}
