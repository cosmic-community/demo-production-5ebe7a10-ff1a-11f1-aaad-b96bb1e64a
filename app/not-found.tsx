import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="font-serif text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-stone-600">The page you are looking for does not exist.</p>
      <Link href="/" className="mt-6 inline-block font-medium text-amber-700 hover:underline">
        Back to home
      </Link>
    </div>
  )
}