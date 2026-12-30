import { Container } from '@/components/layout/Container'
import { parseExploreSearch } from '@/features/businesses/explore-params'
import { useSearchParams } from 'react-router'
import { ExploreSearchForm } from './components/ExploreSearchForm'
import { ExploreResults } from './components/ExploreResults'

export default function ExplorePage() {
  const [searchParams] = useSearchParams()
  const filters = parseExploreSearch(searchParams)

  return (
    <Container className="py-12">
      <title>Explore businesses – QueueLess</title>
      <h1 className="text-4xl font-extrabold sm:text-5xl">Explore businesses</h1>
      <ExploreSearchForm filters={filters} />
      <ExploreResults filters={filters} />
    </Container>
  )
}
