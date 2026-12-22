export function BusinessDetailsSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="h-48 rounded-2xl bg-border sm:h-56" />
      <div className="mt-6 h-5 w-28 rounded-full bg-border" />
      <div className="mt-3 h-9 w-2/3 rounded bg-border" />
      <div className="mt-4 h-4 w-full max-w-3xl rounded bg-border" />
      <div className="mt-2 h-4 w-1/2 rounded bg-border" />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="h-64 rounded-xl bg-border" />
        <div className="h-64 rounded-xl bg-border" />
      </div>
    </div>
  )
}
