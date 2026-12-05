import { cn } from '@/lib/cn'
import type { ComponentPropsWithoutRef } from 'react'

type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'error'

interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  variant?: BadgeVariant
}

const badgeVariants: Record<BadgeVariant, string> = {
  neutral: 'bg-border text-foreground',
  primary: 'bg-primary text-primary-foreground',
  success: 'bg-success/10 text-success-strong',
  warning: 'bg-warning/10 text-warning-strong',
  error: 'bg-error/10 text-error-strong',
}

export function Badge({ variant = 'neutral', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        badgeVariants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
