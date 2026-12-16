import { Container } from '@/components/layout/Container'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'
import { BusinessCard } from '@/features/businesses/components/BusinessCard'
import { parseExploreSearch, toSearchParams } from '@/features/businesses/explore-params'
import { buildExploreSearch } from '@/features/businesses/explore-search'
import { useBusinessSearch } from '@/features/businesses/use-business-search'
import { useSearchParams } from 'react-router'
import { BusinessCardSkeleton } from './components/BusinessCardSkeleton'
import { ErrorState } from '@/components/common/ErrorState'
import { cn } from '@/lib/cn'
import { ExploreSearchForm } from './components/ExploreSearchForm'
import { getResultsStatus } from './results-status'

const RESULTS_GRID = 'mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'

export default function ExplorePage() {
  const [searchParams] = useSearchParams()
  const filters = parseExploreSearch(searchParams)
  const { data, isPending, isError, isPlaceholderData, refetch } = useBusinessSearch(
    toSearchParams(filters),
  )

  const statusText = getResultsStatus({
    isPending,
    isError,
    isPlaceholderData,
    total: data?.total,
    itemCount: data?.items.length ?? 0,
    page: filters.page,
  })

  return (
    <Container className="py-12">
      <title>Explore businesses – QueueLess</title>

      <h1 className="text-3xl font-bold">Explore businesses</h1>

      <ExploreSearchForm filters={filters} />

      <p role="status" className="mt-3 text-sm text-foreground/70">
        {statusText}
      </p>

      {isError ? (
        <ErrorState
          message="We could not load businesses."
          onRetry={() => {
            void refetch()
          }}
        />
      ) : isPending ? (
        <ul aria-hidden="true" className={RESULTS_GRID}>
          {Array.from({ length: 6 }, (_, index) => (
            <li key={index}>
              <BusinessCardSkeleton />
            </li>
          ))}
        </ul>
      ) : data.items.length === 0 && filters.page > 1 ? (
        <div className="py-16 text-center">
          <h2 className="text-xl font-semibold">This page does not exist</h2>
          <p className="mt-2 text-sm text-foreground/70">
            There are no more businesses on this page.
          </p>
          <ButtonLink
            className="mt-5"
            to={{
              pathname: ROUTES.explore,
              search: buildExploreSearch({ ...filters, page: 1 }),
            }}
          >
            Go to first page
          </ButtonLink>
        </div>
      ) : data.items.length === 0 ? (
        <div className="py-16 text-center">
          <h2 className="text-xl font-semibold">No businesses match your search</h2>
          <p className="mt-2 text-sm text-foreground/70">
            Try changing your search or clearing your filters.
          </p>
          <ButtonLink className="mt-5" to={ROUTES.explore}>
            Clear filters
          </ButtonLink>
        </div>
      ) : (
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
      )}
    </Container>
  )
}
