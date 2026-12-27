import { ErrorState } from '@/components/common/ErrorState'
import { PageLoader } from '@/components/common/Spinner'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ServiceForm } from '@/features/my-business/components/ServiceForm'
import { ServiceItem } from '@/features/my-business/components/ServiceItem'
import { useOwnServices } from '@/features/my-business/service-hooks'
import { useRef, useState, type ReactNode } from 'react'
import { useDashboardContext } from './use-dashboard-context'

function ServicesManager({ businessId }: { businessId: string }) {
  const { data, isPending, isError, refetch } = useOwnServices(businessId)
  const [editing, setEditing] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const headingRef = useRef<HTMLHeadingElement>(null)

  function finish(text: string) {
    setEditing(null)
    setMessage(text)
    headingRef.current?.focus()
  }

  function open(id: string) {
    setMessage('')
    setEditing(id)
  }

  let content: ReactNode
  if (isError) {
    content = (
      <ErrorState message="We could not load your services." onRetry={() => void refetch()} />
    )
  } else if (isPending) {
    content = <PageLoader />
  } else if (data.length === 0) {
    content = (
      <p className="py-8 text-foreground/70">Add your first service so customers can book you.</p>
    )
  } else {
    content = (
      <ul className="mt-4 space-y-3">
        {data.map((service) => (
          <li key={service.id}>
            {editing === service.id ? (
              <Card className="p-4">
                <ServiceForm
                  businessId={businessId}
                  service={service}
                  onSaved={() => finish('Service saved.')}
                  onCancel={() => finish('')}
                />
              </Card>
            ) : (
              <ServiceItem
                businessId={businessId}
                service={service}
                onEdit={() => open(service.id)}
                onDeleted={() => finish('Service deleted.')}
              />
            )}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <section className="mt-6">
      <div className="flex items-center justify-between gap-3">
        <h2 ref={headingRef} tabIndex={-1} className="text-xl font-semibold focus:outline-hidden">
          Services
        </h2>
        {editing !== 'new' && (
          <Button size="sm" onClick={() => open('new')}>
            Add service
          </Button>
        )}
      </div>
      <p role="status" className="mt-2 text-sm text-foreground/70">
        {message}
      </p>
      {editing === 'new' && (
        <Card className="mt-3 p-4">
          <ServiceForm
            businessId={businessId}
            onSaved={() => finish('Service saved.')}
            onCancel={() => finish('')}
          />
        </Card>
      )}
      {content}
    </section>
  )
}

export default function BusinessServicesPage() {
  const { business } = useDashboardContext()
  return business ? <ServicesManager businessId={business.id} /> : null
}
