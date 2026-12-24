'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import type { NavLink } from '@/types'

export default function Header({ siteName, links }: { siteName: string; links: NavLink[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const items = [
    { href: '/', label: 'Home' },
    ...links.map((link) => ({ href: `/page/${link.slug}`, label: link.title })),
  ]

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 py-4 sm:px-8">
        <Link href="/" title={siteName} className="min-w-0 flex-1 truncate font-serif text-lg font-bold">
          {siteName}
        </Link>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="main-nav"
          className="rounded-md border border-stone-300 px-3 py-1.5 text-sm font-medium md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav
          id="main-nav"
          aria-label="Main"
          className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-1 pt-3 md:flex md:w-auto md:flex-row md:gap-6 md:pt-0`}
        >
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={`py-2 text-sm font-medium hover:text-amber-700 md:py-0 ${
                pathname === item.href ? 'text-amber-700' : 'text-stone-600'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}