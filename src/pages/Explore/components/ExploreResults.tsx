import { useRef, type ReactNode } from 'react'
import { ErrorState } from '@/components/common/ErrorState'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Pagination } from '@/components/ui/Pagination'
import { ROUTES } from '@/constants/routes'
import { BusinessCard } from '@/features/businesses/components/BusinessCard'
import { EXPLORE_PAGE_SIZE, toSearchParams } from '@/features/businesses/explore-params'
import { buildExploreSearch, type ExploreFilters } from '@/features/businesses/explore-search'
import { useBusinessSearch } from '@/features/businesses/use-business-search'
import { cn } from '@/lib/cn'
import { BusinessCardSkeleton } from '@/features/businesses/components/BusinessCardSkeleton'
import { getResultsStatus } from '@/pages/Explore/results-status'

const RESULTS_GRID = 'mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'

interface ExploreResultsProps {
  filters: ExploreFilters
}

export function ExploreResults({ filters }: ExploreResultsProps) {
  const { data, isPending, isPaused, isError, isPlaceholderData, refetch } = useBusinessSearch(
    toSearchParams(filters),
  )

  const resultsHeadingRef = useRef<HTMLHeadingElement>(null)

  function handlePageNavigation() {
    window.scrollTo(0, 0)
    resultsHeadingRef.current?.focus({ preventScroll: true })
  }

  const statusText = getResultsStatus({
    isPending,
    isError,
    isPaused,
    isPlaceholderData,
    total: data?.total,
    itemCount: data?.items.length ?? 0,
    page: filters.page,
  })

  function getPageHref(page: number) {
    return { pathname: ROUTES.explore, search: buildExploreSearch({ ...filters, page }) }
  }

  let body: ReactNode
  if (isError) {
    body = <ErrorState message="We could not load businesses." onRetry={() => void refetch()} />
  } else if (isPending && isPaused) {
    body = (
      <div className="py-16 text-center">
        <h2 className="text-xl font-semibold">You are offline</h2>
        <p className="mt-2 text-sm text-foreground/70">
          Businesses will load automatically when your connection is back.
        </p>
      </div>
    )
  } else if (isPending) {
    body = (
      <ul aria-hidden="true" className={RESULTS_GRID}>
        {Array.from({ length: 6 }, (_, index) => (
          <li key={index}>
            <BusinessCardSkeleton />
          </li>
        ))}
      </ul>
    )
  } else if (data.items.length === 0) {
    body =
      filters.page > 1 ? (
        <div className="py-16 text-center">
          <h2 className="text-xl font-semibold">This page does not exist</h2>
          <p className="mt-2 text-sm text-foreground/70">
            There are no more businesses on this page.
          </p>
          <ButtonLink className="mt-5" to={getPageHref(1)}>
            Go to first page
          </ButtonLink>
        </div>
      ) : (
        <div className="py-16 text-center">
          <h2 className="text-xl font-semibold">No businesses match your search</h2>
          <p className="mt-2 text-sm text-foreground/70">
            Try changing your search or clearing your filters.
          </p>
          <ButtonLink className="mt-5" to={ROUTES.explore}>
            Clear filters
          </ButtonLink>
        </div>
      )
  } else {
    const totalPages = Math.ceil(data.total / EXPLORE_PAGE_SIZE)
    body = (
      <>
        <ul
          aria-busy={isPlaceholderData}
          className={cn(RESULTS_GRID, isPlaceholderData && 'opacity-60')}
        >
          {data.items.map((business) => (
            <li key={business.id}>
              <BusinessCard business={business} />
            </li>
          ))}
        </ul>
        {totalPages > 1 && (
          <Pagination
            currentPage={filters.page}
            totalPages={totalPages}
            getPageHref={getPageHref}
            onNavigate={handlePageNavigation}
          />
        )}
      </>
    )
  }

  return (
    <>
      <h2 ref={resultsHeadingRef} tabIndex={-1} className="sr-only focus:outline-hidden">
        Results
      </h2>
      <p role="status" className="mt-3 text-sm text-foreground/70">
        {statusText}
      </p>
      {body}
    </>
  )
}
