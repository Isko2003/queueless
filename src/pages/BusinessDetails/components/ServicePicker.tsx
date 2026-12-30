import { useId, useState } from 'react'
import { Button } from '@/components/ui/Button'
import type { BusinessService } from '@/features/businesses/types'
import { formatDuration, formatPrice } from '@/utils/format'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ROUTES } from '@/constants/routes'

interface ServicePickerProps {
  services: BusinessService[]
  businessSlug: string
}

export function ServicePicker({ services, businessSlug }: ServicePickerProps) {
  const groupName = useId()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = services.find((service) => service.id === selectedId)

  if (services.length === 0) {
    return <p className="text-sm text-muted">This business has not added any services yet.</p>
  }

  return (
    <div>
      <fieldset className="min-w-0">
        <legend className="sr-only">Choose a service</legend>
        <ul className="flex flex-col gap-2">
          {services.map((service) => (
            <li key={service.id}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-4 hover:border-primary has-checked:border-primary has-checked:bg-mint has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary">
                <input
                  type="radio"
                  name={groupName}
                  value={service.id}
                  checked={selectedId === service.id}
                  onChange={() => setSelectedId(service.id)}
                  className="mt-1 size-4 scroll-mb-48 accent-primary"
                />
                <span className="flex-1">
                  <span className="block font-semibold">{service.name}</span>
                  {service.description && (
                    <span className="mt-0.5 block text-sm text-muted">{service.description}</span>
                  )}
                </span>
                <span className="text-right">
                  <span className="block font-display text-lg font-bold">
                    {formatPrice(service.price)}
                  </span>
                  <span className="block text-sm text-muted">
                    {formatDuration(service.durationMinutes)}
                  </span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <div className="sticky bottom-3 z-10 mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border-strong bg-surface p-4 shadow-lg">
        <p aria-live="polite" className="text-sm font-semibold">
          {selected
            ? `Selected: ${selected.name}, ${formatPrice(selected.price)}`
            : 'Select a service to continue.'}
        </p>
        {selected ? (
          <ButtonLink to={ROUTES.book(businessSlug, selected.id)}>Book appointment</ButtonLink>
        ) : (
          <Button disabled>Book appointment</Button>
        )}
      </div>
    </div>
  )
}
