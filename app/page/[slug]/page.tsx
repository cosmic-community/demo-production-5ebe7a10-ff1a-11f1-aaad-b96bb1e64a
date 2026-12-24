// app/page/[slug]/page.tsx
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import MarkdownContent from '@/components/MarkdownContent'
import { getImageUrl, getMetafieldValue, getPage } from '@/lib/cosmic'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) return { title: 'Page not found' }

  const description = getMetafieldValue(page.metadata?.seo_description) || undefined
  const image = getImageUrl(page.metadata?.featured_image)

  return {
    title: page.title,
    description,
    openGraph: {
      title: page.title,
      description,
      images: image ? [`${image}?w=1200&h=630&fit=crop&auto=format,compress`] : undefined,
    },
  }
}

export default async function StaticPage({ params }: Props) {
  const { slug } = await params
  const page = await getPage(slug)
  if (!page) notFound()

  const image = getImageUrl(page.metadata?.featured_image)

  return (
    <article className="mx-auto max-w-3xl">
      <meta name="cosmic-context" content={JSON.stringify({ object_id: page.id, object_type: page.type })} />
      <h1 className="break-words font-serif text-4xl font-bold sm:text-5xl">{page.title}</h1>
      {image && (
        <img
          src={`${image}?w=1600&h=900&fit=crop&auto=format,compress`}
          alt={page.title}
          width={800}
          height={450}
          className="mt-8 aspect-video w-full rounded-xl object-cover"
        />
      )}
      <MarkdownContent content={getMetafieldValue(page.metadata?.content)} />
    </article>
  )
}