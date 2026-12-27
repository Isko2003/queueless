import { useEffect, useId } from 'react'
import type { OwnedService } from '../service-api'
import { serviceSchema, type ServiceValues } from '../service-schema'
import { useSaveService } from '../service-hooks'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/components/ui/Input'
import { getServiceErrorMessage } from '../service-errors'
import { Button } from '@/components/ui/Button'

const NEW_SERVICE: ServiceValues = {
  name: '',
  description: '',
  price: 0,
  durationMinutes: 30,
  isActive: true,
}

interface ServiceFormProps {
  businessId: string
  service?: OwnedService
  onSaved: () => void
  onCancel: () => void
}

export function ServiceForm({ businessId, service, onSaved, onCancel }: ServiceFormProps) {
  const descriptionId = useId()
  const save = useSaveService()
  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<ServiceValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: service?.values ?? NEW_SERVICE,
  })

  useEffect(() => {
    setFocus('name')
  }, [setFocus])

  return (
    <form
      noValidate
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={handleSubmit((values) =>
        save.mutate({ businessId, id: service?.id, values }, { onSuccess: onSaved }),
      )}
    >
      <div className="sm:col-span-2">
        <Input label="Service name" error={errors.name?.message} {...register('name')} />
      </div>
      <Input
        label="Price (AZN)"
        type="number"
        step="0.01"
        inputMode="decimal"
        error={errors.price?.message}
        {...register('price', { valueAsNumber: true })}
      />
      <Input
        label="Duration (min)"
        type="number"
        error={errors.durationMinutes?.message}
        {...register('durationMinutes', { valueAsNumber: true })}
      />
      <div className="sm:col-span-2">
        <label htmlFor={descriptionId} className="text-sm font-medium">
          Description (optional)
        </label>
        <textarea
          id={descriptionId}
          rows={3}
          maxLength={1000}
          className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm"
          {...register('description')}
        />
      </div>
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <input type="checkbox" className="size-4 accent-primary" {...register('isActive')} />
        Customers can book this service
      </label>
      {save.isError && (
        <p role="alert" className="text-sm text-error-strong sm:col-span-2">
          {getServiceErrorMessage(save.error)}
        </p>
      )}
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit" disabled={save.isPending}>
          {save.isPending ? 'Saving…' : 'Save service'}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
