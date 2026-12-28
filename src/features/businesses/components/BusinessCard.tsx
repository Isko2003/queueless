import { Card } from '@/components/ui/Card'
import { CategoryVisual } from '@/features/businesses/components/CategoryVisual'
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
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden p-0 transition duration-200 ease-out hover:shadow-md has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary motion-safe:hover:-translate-y-0.5">
      <CategoryVisual
        categorySlug={business.categorySlug}
        coverPath={business.coverImageUrl}
        logoPath={business.logoUrl}
        eager
        className="h-36"
      />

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
