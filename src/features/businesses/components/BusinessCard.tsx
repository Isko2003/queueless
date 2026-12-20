import { Card } from '@/components/ui/Card'
import { CATEGORY_ICONS } from '@/features/businesses/category-icons'
import type { BusinessListing } from '@/features/businesses/types'
import { Badge } from '@/components/ui/Badge'
import { getCategoryName } from '@/features/businesses/categories'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { ArrowRight, MapPin } from 'lucide-react'

interface BusinessCardProps {
  business: BusinessListing
}

export function BusinessCard({ business }: BusinessCardProps) {
  const Icon = CATEGORY_ICONS[business.categorySlug]

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden p-0 transition duration-200 ease-out hover:shadow-md has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary motion-safe:hover:-translate-y-0.5">
      <div className="relative flex h-36 items-center justify-center overflow-hidden bg-linear-to-br from-primary/15 to-secondary/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(var(--color-primary)_1px,transparent_1px)] mask-[linear-gradient(to_bottom,black,transparent)] bg-size-[16px_16px] opacity-30"
        />
        <span className="relative flex size-16 items-center justify-center rounded-2xl bg-surface shadow-sm">
          <Icon size={32} className="text-primary" />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2 self-start">
          <Badge>{getCategoryName(business.categorySlug)}</Badge>
          {business.isDemo && <Badge variant="warning">Demo</Badge>}
        </div>

        <h3 className="line-clamp-2 text-lg font-semibold">
          <Link
            to={ROUTES.business(business.slug)}
            className="after:absolute after:inset-0 focus-visible:outline-hidden"
          >
            {business.name}
          </Link>
        </h3>

        {business.city && (
          <p className="flex items-center gap-1.5 text-sm text-foreground/70">
            <MapPin size={16} />
            {business.city}
          </p>
        )}

        {business.description && (
          <p className="line-clamp-2 text-sm text-foreground/70">{business.description}</p>
        )}

        <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary">
          View details
          <ArrowRight
            size={16}
            className="transition-transform motion-safe:group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Card>
  )
}
