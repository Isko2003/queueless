import { Link, type To } from 'react-router'
import { cn } from '@/lib/cn'

export interface LinkTab {
  to: To
  label: string
  active: boolean
}

export function LinkTabs({ label, tabs }: { label: string; tabs: LinkTab[] }) {
  return (
    <nav
      aria-label={label}
      className="flex gap-1 overflow-x-auto rounded-xl border border-border bg-surface p-1"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.label}
          to={tab.to}
          aria-current={tab.active ? 'page' : undefined}
          className={cn(
            'flex-1 rounded-lg px-3 py-2 text-center text-sm font-semibold whitespace-nowrap',
            tab.active ? 'bg-primary text-primary-foreground' : 'text-muted hover:bg-mint',
          )}
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  )
}
