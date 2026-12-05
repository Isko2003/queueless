import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { ROUTES } from '@/constants/routes'
import { buildExploreSearch } from '@/features/businesses/explore-search'
import { Search } from 'lucide-react'
import { useNavigate } from 'react-router'

function getText(formData: FormData, key: string): string {
  const value = formData.get(key)
  return typeof value === 'string' ? value : ''
}

export function SearchSection() {
  const navigate = useNavigate()

  return (
    <Section
      heading="Find the Right Service for You"
      description="Search for local businesses, browse their services, and find an appointment time that fits your schedule."
    >
      <Card className="mx-auto max-w-4xl">
        <form
          role="search"
          className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end"
          onSubmit={(event) => {
            event.preventDefault()
            const formData = new FormData(event.currentTarget)
            navigate({
              pathname: ROUTES.explore,
              search: buildExploreSearch({
                query: getText(formData, 'query'),
                location: getText(formData, 'location'),
              }),
            })
          }}
        >
          <Input
            name="query"
            label="What are you looking for?"
            placeholder="Search services or businesses..."
          />
          <Input name="location" label="Where?" placeholder="Enter city or location..." />
          <Button type="submit">
            <Search size={18} />
            Search
          </Button>
        </form>
      </Card>
    </Section>
  )
}
