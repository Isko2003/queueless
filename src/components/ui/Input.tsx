import { useId, type ComponentPropsWithRef } from 'react'
import { cn } from '@/lib/cn'

interface InputProps extends ComponentPropsWithRef<'input'> {
  label?: string
  error?: string
}

export function Input({ label, error, id, className, ref, ...props }: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}

      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          'h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground',
          'placeholder:text-muted',
          'focus-visible:outline-2 focus-visible:outline-primary',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-error focus-visible:outline-error',
          className,
        )}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  )
}
