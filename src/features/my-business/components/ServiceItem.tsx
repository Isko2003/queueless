import { useState } from 'react'
import type { OwnedService } from '../service-api'
import { useDeleteService, useSaveService } from '../service-hooks'
import { Card } from '@/components/ui/Card'
import { formatDuration, formatPrice } from '@/utils/format'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { getServiceErrorMessage } from '../service-errors'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'

interface ServiceItemProps {
  businessId: string
  service: OwnedService
  onEdit: () => void
  onDeleted: () => void
}

export function ServiceItem({ businessId, service, onEdit, onDeleted }: ServiceItemProps) {
  const [confirming, setConfirming] = useState(false)
  const save = useSaveService()
  const remove = useDeleteService()
  const { values } = service

  return (
    <Card className="p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold">{values.name}</h3>
          {!values.isActive && <Badge variant="neutral">Inactive</Badge>}
          <p className="text-sm">
            {formatPrice(values.price)} · {formatDuration(values.durationMinutes)}
          </p>
          {values.description && <p className="text-sm text-foreground/70">{values.description}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={onEdit}>
            Edit
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={save.isPending}
            onClick={() =>
              save.mutate({
                businessId,
                id: service.id,
                values: { ...values, isActive: !values.isActive },
              })
            }
          >
            {values.isActive ? 'Deactivate' : 'Activate'}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              remove.reset()
              setConfirming(true)
            }}
          >
            Delete
          </Button>
        </div>
      </div>
      {save.isError && (
        <p role="alert" className="mt-2 text-sm text-error-strong">
          {getServiceErrorMessage(save.error)}
        </p>
      )}
      <ConfirmDialog
        open={confirming}
        title="Delete this service?"
        description={values.name}
        confirmLabel="Yes, delete"
        pendingLabel="Deleting..."
        isPending={remove.isPending}
        errorMessage={remove.isError ? getServiceErrorMessage(remove.error) : undefined}
        onClose={() => setConfirming(false)}
        onConfirm={() =>
          remove.mutate(service.id, {
            onSuccess: () => {
              setConfirming(false)
              onDeleted()
            },
          })
        }
      />
    </Card>
  )
}
