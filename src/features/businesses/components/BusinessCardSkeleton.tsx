import { Card } from '@/components/ui/Card'

export function BusinessCardSkeleton() {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <div className="h-36 bg-border" />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="h-5 w-24 rounded-full bg-border" />
        <div className="h-6 w-3/4 rounded bg-border" />
        <div className="h-4 w-1/3 rounded bg-border" />

        <div className="h-4 w-full rounded bg-border" />
        <div className="h-4 w-2/3 rounded bg-border" />

        <div className="mt-auto h-4 w-24 rounded bg-border" />
      </div>
    </Card>
  )
}
