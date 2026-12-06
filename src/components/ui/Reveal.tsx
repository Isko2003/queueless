import { useReveal } from '@/hooks/use-reveal'
import { cn } from '@/lib/cn'
import type { ComponentPropsWithoutRef } from 'react'

interface RevealProps extends ComponentPropsWithoutRef<'div'> {
  delay?: number
}

export function Reveal({ delay = 0, className, style, ...props }: RevealProps) {
  const { ref, isVisible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: isVisible ? `${delay}ms` : undefined, ...style }}
      className={cn(
        'motion-safe:transition-[opacity,transform] motion-safe:duration-500 motion-safe:ease-out',
        !isVisible && 'motion-safe:translate-y-4 motion-safe:opacity-0',
        className,
      )}
      {...props}
    />
  )
}
