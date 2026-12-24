import Link from 'next/link'
import type { NavLink } from '@/types'

export default function Footer({ siteName, links }: { siteName: string; links: NavLink[] }) {
  return (
    <footer className="border-t border-stone-200 bg-white pb-24 pt-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-stone-600">
          <Link href="/" className="hover:text-amber-700">
            Home
          </Link>
          {links.map((link) => (
            <Link key={link.slug} href={`/page/${link.slug}`} className="hover:text-amber-700">
              {link.title}
            </Link>
          ))}
        </nav>
        <p className="mt-6 break-words text-sm text-stone-500">
          © {new Date().getFullYear()} {siteName}
        </p>
      </div>
    </footer>
  )
}