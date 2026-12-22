import { cn } from '@/lib/cn'
import type { CategorySlug } from '../categories'
import { CATEGORY_ICONS } from '../category-icons'

interface CategoryVisualProps {
  categorySlug: CategorySlug
  className?: string
}

export function CategoryVisual({ categorySlug, className }: CategoryVisualProps) {
  const Icon = CATEGORY_ICONS[categorySlug]

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-linear-to-br from-primary/15 to-secondary/10',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(var(--color-primary)_1px,transparent_1px)] mask-[linear-gradient(to_bottom,black,transparent)] bg-size-[16px_16px] opacity-30"
      />
      <span className="relative flex size-16 items-center justify-center rounded-2xl bg-surface shadow-sm">
        <Icon size={32} className="text-primary" />
      </span>
    </div>
  )
}
