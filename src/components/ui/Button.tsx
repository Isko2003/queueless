import type { ComponentPropsWithoutRef } from 'react'
import { buttonStyles, type ButtonSize, type ButtonVariant } from '@/components/ui/button-styles'

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant,
  size,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </button>
  )
}
