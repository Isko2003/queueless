import { Mail, MapPin, Phone } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { isoWeekday, todayInTimeZone } from '@/features/bookings/dates'
import { getCategoryName } from '@/features/businesses/categories'
import { CategoryVisual } from '@/features/businesses/components/CategoryVisual'
import { getTodayHours } from '@/features/businesses/today-hours'
import type { BusinessDetails } from '@/features/businesses/types'

export function BusinessHero({ business }: { business: BusinessDetails }) {
  const location = [business.address, business.city].filter(Boolean).join(', ')
  const telDigits = business.phone?.replace(/[^\d+]/g, '') ?? ''
  const weekday = isoWeekday(todayInTimeZone(business.timezone))

  return (
    <header className="overflow-hidden rounded-xl border border-border bg-surface">
      <CategoryVisual
        name={business.name}
        slug={business.slug}
        categorySlug={business.categorySlug}
        coverPath={business.coverImageUrl}
        logoPath={business.logoUrl}
        eager
        className="h-44 sm:h-60"
      />
      <div className="p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{getCategoryName(business.categorySlug)}</Badge>
          {business.isDemo && <Badge variant="warning">Demo</Badge>}
          {business.hasWorkingHours && (
            <span className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-primary">
              {getTodayHours(business.week, weekday)}
            </span>
          )}
        </div>
        <h1 className="mt-4 text-4xl font-extrabold text-balance sm:text-5xl">{business.name}</h1>
        {business.description && (
          <p className="mt-3 max-w-2xl text-muted">{business.description}</p>
        )}
        <ul className="mt-6 flex flex-col gap-2 border-t border-border pt-4 text-sm sm:flex-row sm:flex-wrap sm:gap-x-8">
          {location && (
            <li className="flex items-center gap-2">
              <MapPin size={16} aria-hidden="true" />
              {location}
            </li>
          )}
          {business.phone && (
            <li className="flex items-center gap-2">
              <Phone size={16} aria-hidden="true" />
              <a href={`tel:${telDigits}`} className="hover:text-primary hover:underline">
                {business.phone}
              </a>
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
          <p className="mt-3 text-sm text-muted">
            This is a fictional business used for demonstration.
          </p>
        )}
      </div>
    </header>
  )
}
