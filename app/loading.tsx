export default function Loading() {
  return (
    <div className="animate-pulse space-y-4" role="status" aria-label="Loading">
      <div className="h-10 w-2/3 rounded bg-stone-200" />
      <div className="aspect-video w-full rounded-xl bg-stone-200" />
      <div className="h-4 w-1/2 rounded bg-stone-200" />
    </div>
  )
}