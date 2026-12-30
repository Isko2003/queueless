import { useId, type ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/cn'

interface TextareaProps extends ComponentPropsWithRef<'textarea'> {
  label: string
  error?: string
}

export function Textarea({
  label,
  error,
  id,
  className,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: TextareaProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const errorId = error ? `${textareaId}-error` : undefined

  const describedBy = [ariaDescribedBy, errorId].filter(Boolean).join(' ') || undefined

  return (
    <div className="space-y-1.5">
      <label htmlFor={textareaId} className="block text-sm font-medium">
        {label}
      </label>

      <textarea
        {...props}
        id={textareaId}
        aria-invalid={error ? true : ariaInvalid}
        aria-describedby={describedBy}
        className={cn(
          'w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground',
          'placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-error',
          className,
        )}
      />

      {error && (
        <p id={errorId} className="text-sm text-error-strong">
          {error}
        </p>
      )}
    </div>
  )
}
