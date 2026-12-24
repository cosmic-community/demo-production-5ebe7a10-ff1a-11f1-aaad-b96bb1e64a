// app/post/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import MarkdownContent from '@/components/MarkdownContent'
import PostMeta from '@/components/PostMeta'
import { getImageUrl, getMetafieldValue, getPost, getPublishedDate } from '@/lib/cosmic'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return { title: 'Post not found' }

  const description = getMetafieldValue(post.metadata?.seo_description) || undefined
  const image = getImageUrl(post.metadata?.featured_image)
  const images = image ? [`${image}?w=1200&h=630&fit=crop&auto=format,compress`] : undefined

  return {
    title: post.title,
    description,
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      publishedTime: getPublishedDate(post) || undefined,
      images,
    },
    twitter: { card: images ? 'summary_large_image' : 'summary', title: post.title, description, images },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const description = getMetafieldValue(post.metadata?.seo_description)
  const image = getImageUrl(post.metadata?.featured_image)
  const source = getMetafieldValue(post.metadata?.source_url)

  return (
    <article className="mx-auto max-w-3xl">
      <meta name="cosmic-context" content={JSON.stringify({ object_id: post.id, object_type: post.type })} />
      <Link href="/" className="text-sm font-medium text-amber-700 hover:underline">
        ← All posts
      </Link>
      <h1 className="mt-6 break-words font-serif text-4xl font-bold leading-tight sm:text-5xl">{post.title}</h1>
      {description && <p className="mt-4 text-lg text-stone-600 sm:text-xl">{description}</p>}
      <PostMeta post={post} className="mt-5" />
      {image && (
        <img
          src={`${image}?w=1600&h=900&fit=crop&auto=format,compress`}
          alt={post.title}
          width={800}
          height={450}
          className="mt-8 aspect-video w-full rounded-xl object-cover"
        />
      )}
      <MarkdownContent content={getMetafieldValue(post.metadata?.content)} />
      {/^https?:\/\//i.test(source) && (
        <p className="mt-10 border-t border-stone-200 pt-6 text-sm text-stone-500">
          <a href={source} target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-900">
            View original source
          </a>
        </p>
      )}
    </article>
  )
}