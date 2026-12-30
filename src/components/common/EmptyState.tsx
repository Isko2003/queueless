import type { ReactNode } from 'react'

export function EmptyState({ message, children }: { message: string; children?: ReactNode }) {
  return (
    <div className="mt-6 rounded-xl border border-dashed border-border-strong px-6 py-12 text-center">
      <p className="text-muted">{message}</p>
      {children && <div className="mt-5">{children}</div>}
    </div>
  )
}
