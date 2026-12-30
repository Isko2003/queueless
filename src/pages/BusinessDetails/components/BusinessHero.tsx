import { Mail, MapPin, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { getCategoryName } from '@/features/businesses/categories'
import { CategoryVisual } from '@/features/businesses/components/CategoryVisual'
import type { BusinessDetails } from '@/features/businesses/types'

interface BusinessHeroProps {
  business: BusinessDetails
}

export function BusinessHero({ business }: BusinessHeroProps) {
  const location = [business.address, business.city].filter(Boolean).join(', ')
  const telDigits = business.phone?.replace(/[^\d+]/g, '') ?? ''

  return (
    <header>
      <CategoryVisual
        categorySlug={business.categorySlug}
        coverPath={business.coverImageUrl}
        logoPath={business.logoUrl}
        name={business.name}
        slug={business.slug}
        eager
        className="h-48 rounded-2xl sm:h-56"
      />

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <Badge>{getCategoryName(business.categorySlug)}</Badge>
        {business.isDemo && <Badge variant="warning">Demo</Badge>}
      </div>

      <h1 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {business.name}
      </h1>

      {business.description && <p className="mt-4 max-w-3xl text-muted">{business.description}</p>}

      <ul className="mt-5 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
        {location && (
          <li className="flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" />
            {location}
          </li>
        )}

        {business.phone && (
          <li className="flex items-center gap-2">
            <Phone size={16} aria-hidden="true" />
            {telDigits ? (
              <a href={`tel:${telDigits}`} className="hover:text-primary hover:underline">
                {business.phone}
              </a>
            ) : (
              business.phone
            )}
          </li>
        )}

        {business.email && (
          <li className="flex items-center gap-2">
            <Mail size={16} aria-hidden="true" />
            <a href={`mailto:${business.email}`} className="hover:text-primary hover:underline">
              {business.email}
            </a>
          </li>
        )}
      </ul>

      {business.isDemo && (
        <p className="mt-4 text-sm text-muted">
          This is a fictional business used for demonstration.
        </p>
      )}
    </header>
  )
}
