import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { ROUTES } from '@/constants/routes'
import { CATEGORIES } from '@/features/businesses/categories'
import { parseExploreSearch } from '@/features/businesses/explore-params'
import {
  buildExploreSearch,
  hasActiveFilters,
  type ExploreFilters,
} from '@/features/businesses/explore-search'
import type { BusinessSort } from '@/features/businesses/types'
import { useState } from 'react'
import { useNavigate } from 'react-router'

const SORT_OPTIONS: { value: BusinessSort; label: string }[] = [
  { value: 'name', label: 'Name (A–Z)' },
  { value: 'newest', label: 'Newest first' },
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
    })

    const filterFromForm = parseExploreSearch(params)
    navigate({ pathname: ROUTES.explore, search: buildExploreSearch(filterFromForm) }, options)
  }

  return (
    <div className="mt-6">
      <form
        role="search"
        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto] lg:items-end"
        onSubmit={(e) => {
          e.preventDefault()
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
          onChange={(e) => setQuery(e.target.value)}
        />
        <Input
          label="Location"
          name="location"
          maxLength={100}
          placeholder="City or address..."
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <Select
          label="Category"
          name="category"
          value={current.category}
          onChange={(e) => apply({ ...current, category: e.target.value }, { replace: true })}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </Select>
        <Select
          label="Sort by"
          name="sort"
          value={current.sort}
          onChange={(e) => apply({ ...current, sort: e.target.value }, { replace: true })}
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <Button type="submit">Search</Button>
      </form>
      <div className="mt-3 min-h-9">
        {hasActiveFilters(filters) && (
          <ButtonLink to={ROUTES.explore} variant="ghost" size="sm">
            Clear Filters
          </ButtonLink>
        )}
      </div>
    </div>
  )
}
