import { useId } from 'react'
import { getSaveErrorMessage, type MyBusiness } from '../api'
import { useSaveBusiness } from '../hooks'
import { useForm, useWatch } from 'react-hook-form'
import {
  businessSchema,
  EMPTY_BUSINESS,
  newBusinessSchema,
  SLOT_INTERVALS,
  type BusinessValues,
} from '../schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { slugify } from '../slug'
import { Button } from '@/components/ui/Button'

const TIMEZONES = Intl.supportedValuesOf('timeZone')

interface BusinessFormProps {
  ownerId: string
  business: MyBusiness | null
  categories: { id: string; name: string }[]
}

export function BusinessForm({ ownerId, business, categories }: BusinessFormProps) {
  const descriptionId = useId()
  const save = useSaveBusiness()
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isDirty },
  } = useForm<BusinessValues>({
    resolver: zodResolver(business ? businessSchema : newBusinessSchema),
    defaultValues: business?.values ?? EMPTY_BUSINESS,
  })
  const [name, slug] = useWatch({ control, name: ['name', 'slug'] })

  return (
    <form
      noValidate
      className="mt-6 grid gap-4 sm:grid-cols-2"
      onSubmit={handleSubmit((values) =>
        save.mutate({ ownerId, id: business?.id, values }, { onSuccess: () => reset(values) }),
      )}
    >
      <Input label="Business name" error={errors.name?.message} {...register('name')} />
      <Select label="Category" error={errors.categoryId?.message} {...register('categoryId')}>
        <option value="">Choose a category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </Select>
      {!business && (
        <div className="sm:col-span-2">
          <Input
            label="Web address (optional)"
            error={errors.slug?.message}
            {...register('slug')}
          />
          <p className="mt-1 text-sm text-foreground/70">
            Your page: /business/{slug || slugify(name)}
          </p>
        </div>
      )}
      <div className="sm:col-span-2">
        <label htmlFor={descriptionId} className="text-sm font-medium">
          Description
        </label>
        <textarea
          id={descriptionId}
          rows={4}
          maxLength={2000}
          className="mt-1.5 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm"
          {...register('description')}
        />
      </div>
      <Input label="City" error={errors.city?.message} {...register('city')} />
      <Input label="Address" error={errors.address?.message} {...register('address')} />
      <Input label="Phone" type="tel" error={errors.phone?.message} {...register('phone')} />
      <Input
        label="Public email"
        type="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <Select label="Time zone" {...register('timezone')}>
        {TIMEZONES.map((zone) => (
          <option key={zone} value={zone}>
            {zone}
          </option>
        ))}
      </Select>
      <Select
        label="Time slot interval"
        error={errors.slotIntervalMinutes?.message}
        {...register('slotIntervalMinutes', { valueAsNumber: true })}
      >
        {SLOT_INTERVALS.map((minutes) => (
          <option key={minutes} value={minutes}>
            {minutes} min
          </option>
        ))}
      </Select>
      <Input
        label="Buffer after each booking (min)"
        type="number"
        error={errors.bufferMinutes?.message}
        {...register('bufferMinutes', { valueAsNumber: true })}
      />
      <Input
        label="Cancellation notice (hours)"
        type="number"
        error={errors.cancellationNoticeHours?.message}
        {...register('cancellationNoticeHours', { valueAsNumber: true })}
      />
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <input type="checkbox" className="size-4 accent-primary" {...register('autoConfirm')} />
        Confirm bookings automatically
      </label>
      <label className="flex items-center gap-2 text-sm sm:col-span-2">
        <input type="checkbox" className="size-4 accent-primary" {...register('isActive')} />
        Show my business publicly
      </label>
      {save.isError && (
        <p role="alert" className="text-sm text-error-strong sm:col-span-2">
          {getSaveErrorMessage(save.error)}
        </p>
      )}
      <p role="status" className="text-sm text-foreground/70 sm:col-span-2">
        {save.isSuccess && !isDirty ? 'Business saved.' : ''}
      </p>
      <Button
        type="submit"
        className="justify-self-start"
        disabled={save.isPending || (!!business && !isDirty)}
      >
        {save.isPending ? 'Saving…' : business ? 'Save changes' : 'Create business'}
      </Button>
    </form>
  )
}
