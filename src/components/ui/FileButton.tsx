import { cn } from '@/lib/cn'
import { useId } from 'react'
import { buttonStyles } from './button-styles'

interface FileButtonProps {
  label: string
  accept: string
  disabled?: boolean
  onSelect: (file: File) => void
}

export function FileButton({ label, accept, disabled, onSelect }: FileButtonProps) {
  const id = useId()
  return (
    <span>
      <input
        id={id}
        type="file"
        accept={accept}
        disabled={disabled}
        className="peer sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0]
          event.target.value = ''
          if (file) onSelect(file)
        }}
      />
      <label
        htmlFor={id}
        className={cn(
          buttonStyles({ variant: 'outline', size: 'sm' }),
          'cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-primary',
          disabled && 'pointer-events-none opacity-50',
        )}
      >
        {label}
      </label>
    </span>
  )
}
