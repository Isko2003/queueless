import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { ROUTES } from '@/constants/routes'
import { CATEGORIES, type CategorySlug } from '@/features/businesses/categories'
import { parseExploreSearch } from '@/features/businesses/explore-params'
import {
  buildExploreSearch,
  hasActiveFilters,
  type ExploreFilters,
} from '@/features/businesses/explore-search'
import type { BusinessSort } from '@/features/businesses/types'
import { cn } from '@/lib/cn'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

const SORT_OPTIONS: { value: BusinessSort; label: string }[] = [
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'newest', label: 'Newest first' },
  { value: 'rating', label: 'Top rated' },
]

interface FormValues {
  query: string
  location: string
  category: string
  sort: string
}

interface ExploreSearchFormProps {
  filters: ExploreFilters
}

export function ExploreSearchForm({ filters }: ExploreSearchFormProps) {
  const navigate = useNavigate()
  const [query, setQuery] = useState(filters.query ?? '')
  const [location, setLocation] = useState(filters.location ?? '')

  const committedText = `${filters.query ?? ''}\n${filters.location ?? ''}`
  const [syncedText, setSyncedText] = useState(committedText)

  const CHIPS: { slug?: CategorySlug; name: string }[] = [{ name: 'All' }, ...CATEGORIES]

  if (syncedText !== committedText) {
    setSyncedText(committedText)
    setQuery(filters.query ?? '')
    setLocation(filters.location ?? '')
  }

  const current: FormValues = {
    query,
    location,
    category: filters.category ?? '',
    sort: filters.sort,
  }

  function apply(values: FormValues, options?: { replace?: boolean }) {
    const params = new URLSearchParams({
      query: values.query,
      location: values.location,
      category: values.category,
      sort: values.sort,
      rating: filters.minRating ? '4' : '',
    })

    const filterFromForm = parseExploreSearch(params)
    navigate({ pathname: ROUTES.explore, search: buildExploreSearch(filterFromForm) }, options)
  }

  return (
    <div className="mt-6 space-y-3">
      <form
        role="search"
        className="grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] lg:items-end"
        onSubmit={(event) => {
          event.preventDefault()
          apply(current)
        }}
      >
        <Input
          label="Business or service"
          type="search"
          name="query"
          maxLength={100}
          placeholder="Search services or businesses..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <Input
          label="Location"
          name="location"
          maxLength={100}
          placeholder="City or address..."
          value={location}
          onChange={(event) => setLocation(event.target.value)}
        />
        <Select
          label="Sort by"
          name="sort"
          value={current.sort}
          onChange={(event) => apply({ ...current, sort: event.target.value }, { replace: true })}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Button type="submit">Search</Button>
      </form>

      <nav
        aria-label="Categories"
        className="flex scrollbar-none gap-2 overflow-x-auto p-1 lg:flex-wrap"
      >
        {CHIPS.map((chip) => {
          const active = filters.category === chip.slug
          return (
            <Link
              key={chip.name}
              to={{
                pathname: ROUTES.explore,
                search: buildExploreSearch({ ...filters, category: chip.slug, page: 1 }),
              }}
              replace
              aria-current={active ? 'page' : undefined}
              className={cn(
                'rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap',
                active
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-surface hover:border-primary',
              )}
            >
              {chip.name}
            </Link>
          )
        })}

        <Link
          to={{
            pathname: ROUTES.explore,
            search: buildExploreSearch({
              ...filters,
              minRating: filters.minRating ? undefined : 4,
              page: 1,
            }),
          }}
          replace
          aria-current={filters.minRating ? 'true' : undefined}
          className={cn(
            'rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap',
            filters.minRating
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-surface',
          )}
        >
          Rated 4+
        </Link>
      </nav>

      <div className="min-h-9">
        {hasActiveFilters(filters) && (
          <ButtonLink to={ROUTES.explore} variant="ghost" size="sm">
            Clear filters
          </ButtonLink>
        )}
      </div>
    </div>
  )
}
