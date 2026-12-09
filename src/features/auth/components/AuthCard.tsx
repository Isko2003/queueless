import { Container } from '@/components/layout/Container'
import { Card } from '@/components/ui/Card'
import type { ReactNode } from 'react'

interface AuthCardProps {
  title: string
  description: string
  children: ReactNode
  footer?: ReactNode
}

export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <Container className="py-12 sm:py-16">
      <Card className="mx-auto max-w-md">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-foreground/70">{description}</p>
        <div className="mt-6">{children}</div>
        {footer && <div className="mt-6 space-y-2 text-sm text-foreground/70">{footer}</div>}
      </Card>
    </Container>
  )
}
