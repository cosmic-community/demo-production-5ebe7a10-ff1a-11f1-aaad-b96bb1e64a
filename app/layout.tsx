import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'
import { getNavLinks, SITE_DESCRIPTION, SITE_NAME } from '@/lib/cosmic'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  openGraph: { siteName: SITE_NAME, type: 'website' },
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const links = await getNavLinks()

  return (
    <html lang="en">
      <head>
        <link rel="agent" href="https://demo-production-5ebe7a10-ff1a-11f1.cosmic.site/agent.txt" />
        <script src="/dashboard-console-capture.js" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✍️</text></svg>" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
              <script defer src="https://insights.cosmicinsights.dev/script.js" data-project="6b2c414e4cc59df71c39a0bf"></script>
      </head>
      <body className="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-900 antialiased">
        <Header siteName={SITE_NAME} links={links} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">{children}</main>
        <Footer siteName={SITE_NAME} links={links} />
        <CosmicBadge bucketSlug={process.env.COSMIC_BUCKET_SLUG ?? ''} />
      </body>
    </html>
  )
}