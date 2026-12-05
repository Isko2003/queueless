import { Card } from '@/components/ui/Card'
import { CATEGORY_ICONS } from '../category-icons'
import type { BusinessSummary } from '../types'
import { Badge } from '@/components/ui/Badge'
import { getCategoryName } from '../categories'
import { Link } from 'react-router'
import { ROUTES } from '@/constants/routes'
import { ArrowRight, MapPin } from 'lucide-react'

interface BusinessCardProps {
  business: BusinessSummary
}

export function BusinessCard({ business }: BusinessCardProps) {
  const Icon = CATEGORY_ICONS[business.categorySlug]

  return (
    <Card className="group relative flex h-full flex-col overflow-hidden p-0 transition duration-200 ease-out hover:shadow-md has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary motion-safe:hover:-translate-y-0.5">
      <div className="flex h-36 items-center justify-center bg-linear-to-br from-primary/15 to-secondary/10">
        <Icon size={44} className="text-primary" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Badge className="self-start">{getCategoryName(business.categorySlug)}</Badge>
        <h3 className="text-lg font-semibold">
          <Link
            to={ROUTES.business(business.slug)}
            className="after:absolute after:inset-0 focus-visible:outline-hidden"
          >
            {business.name}
          </Link>
        </h3>
        <p className="flex items-center gap-1.5 text-sm text-foreground/70">
          <MapPin size={16} />
          {business.city}
        </p>
        <p className="line-clamp-2 text-sm text-foreground/70">{business.description}</p>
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
