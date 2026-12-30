import { Card } from '@/components/ui/Card'
import { CategoryVisual } from '@/features/businesses/components/CategoryVisual'
import type { BusinessListing } from '@/features/businesses/types'
import { Badge } from '@/components/ui/Badge'
import { getCategoryName } from '@/features/businesses/categories'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { formatRating, formatReviewCount } from '@/utils/format'

interface BusinessCardProps {
  business: BusinessListing
}

export function BusinessCard({ business }: BusinessCardProps) {
  return (
    <Card className="group relative flex h-full flex-col overflow-hidden p-0 transition-colors hover:border-primary has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary">
      <CategoryVisual
        name={business.name}
        slug={business.slug}
        categorySlug={business.categorySlug}
        coverPath={business.coverImageUrl}
        logoPath={business.logoUrl}
        className="h-32"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="line-clamp-2 font-display text-xl font-bold">
          <Link
            to={ROUTES.business(business.slug)}
            className="after:absolute after:inset-0 focus-visible:outline-hidden"
          >
            {business.name}
          </Link>
        </h3>
        <p className="text-sm text-muted">
          {[getCategoryName(business.categorySlug), business.city].filter(Boolean).join(', ')}
        </p>
        {business.description && (
          <p className="line-clamp-2 text-sm text-muted">{business.description}</p>
        )}
        {business.ratingAvg !== null && (
          <p className="text-sm font-semibold">
            {formatRating(business.ratingAvg)} out of 5, {formatReviewCount(business.ratingCount)}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="text-sm font-semibold text-primary">View details</span>
          {business.isDemo && <Badge variant="warning">Demo</Badge>}
        </div>
      </div>
    </Card>
  )
}
