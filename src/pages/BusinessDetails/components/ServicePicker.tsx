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
    return (
      <p className="text-sm text-foreground/70">This business has not added any services yet.</p>
    )
  }

  return (
    <div>
      <fieldset className="min-w-0">
        <legend className="sr-only">Choose a service</legend>
        <ul className="flex flex-col gap-3">
          {services.map((service) => (
            <li key={service.id}>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/60 has-checked:border-primary has-checked:bg-primary/5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary">
                <input
                  type="radio"
                  name={groupName}
                  value={service.id}
                  checked={selectedId === service.id}
                  onChange={() => setSelectedId(service.id)}
                  className="mt-1 size-4 accent-primary"
                />
                <span className="flex-1">
                  <span className="block font-medium">{service.name}</span>
                  {service.description && (
                    <span className="mt-0.5 block text-sm text-foreground/70">
                      {service.description}
                    </span>
                  )}
                </span>
                <span className="text-right text-sm">
                  <span className="block font-semibold">{formatPrice(service.price)}</span>
                  <span className="block text-foreground/70">
                    {formatDuration(service.durationMinutes)}
                  </span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>

      <div className="mt-6 rounded-xl border border-border bg-background p-4">
        <p aria-live="polite" className="text-sm">
          {selected
            ? `Selected: ${selected.name}, ${formatPrice(selected.price)}, ${formatDuration(selected.durationMinutes)}`
            : 'Select a service to continue.'}
        </p>
        {selected ? (
          <ButtonLink to={ROUTES.book(businessSlug, selected.id)} className="mt-3 w-full sm:w-auto">
            Book appointment
          </ButtonLink>
        ) : (
          <Button disabled className="mt-3 w-full sm:w-auto">
            Book appointment
          </Button>
        )}
      </div>
    </div>
  )
}
