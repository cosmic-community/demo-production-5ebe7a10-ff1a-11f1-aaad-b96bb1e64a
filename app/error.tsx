'use client'

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="py-20 text-center">
      <h1 className="font-serif text-3xl font-bold">Something went wrong</h1>
      <p className="mt-3 text-stone-600">We could not load this content.</p>
      <button onClick={reset} className="mt-6 rounded-lg bg-stone-900 px-5 py-2.5 text-white hover:bg-stone-700">
        Try again
      </button>
    </div>
  )
}