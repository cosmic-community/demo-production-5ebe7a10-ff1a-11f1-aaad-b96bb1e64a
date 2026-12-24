import Link from 'next/link'
import PostMeta from '@/components/PostMeta'
import { getImageUrl, getMetafieldValue } from '@/lib/cosmic'
import type { Post } from '@/types'

export default function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const image = getImageUrl(post.metadata?.featured_image)
  const excerpt = getMetafieldValue(post.metadata?.seo_description)
  const href = `/post/${post.slug}`

  return (
    <article className={featured ? 'grid items-center gap-6 lg:grid-cols-5 lg:gap-10' : 'flex flex-col'}>
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        className={`block overflow-hidden rounded-xl bg-stone-200 ${featured ? 'lg:col-span-3' : ''}`}
      >
        {image ? (
          <img
            src={`${image}?w=${featured ? 1600 : 800}&h=${featured ? 1000 : 500}&fit=crop&auto=format,compress`}
            alt=""
            width={800}
            height={500}
            loading={featured ? 'eager' : 'lazy'}
            className="aspect-[8/5] w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex aspect-[8/5] items-center justify-center text-4xl">✍️</div>
        )}
      </Link>
      <div className={featured ? 'lg:col-span-2' : 'mt-4'}>
        <h2 className={`break-words font-serif font-bold leading-snug ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
          <Link href={href} className="hover:text-amber-700">
            {post.title}
          </Link>
        </h2>
        {excerpt && <p className="mt-3 line-clamp-3 text-stone-600">{excerpt}</p>}
        <PostMeta post={post} className="mt-4" />
      </div>
    </article>
  )
}