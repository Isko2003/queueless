import type { ReactNode } from 'react'

export function Ticket({ stub, children }: { stub: ReactNode; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface sm:flex">
      <div className="flex flex-col justify-center bg-ink p-5 text-white sm:w-44">{stub}</div>
      <div className="flex-1 border-t-2 border-dashed border-border-strong p-5 sm:border-t-0 sm:border-l-2">
        {children}
      </div>
    </div>
  )
}
