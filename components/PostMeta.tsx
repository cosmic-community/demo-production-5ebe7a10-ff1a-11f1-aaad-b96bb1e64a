import { formatDate, getAuthorName, getPublishedDate } from '@/lib/cosmic'
import type { Post } from '@/types'

export default function PostMeta({ post, className = '' }: { post: Post; className?: string }) {
  const author = getAuthorName(post.metadata?.author)
  const rawDate = getPublishedDate(post)
  const date = formatDate(rawDate)

  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-sm text-stone-500 ${className}`}>
      {author && <span className="font-medium text-stone-800">{author}</span>}
      {author && date && <span aria-hidden="true">·</span>}
      {date && <time dateTime={rawDate}>{date}</time>}
    </p>
  )
}