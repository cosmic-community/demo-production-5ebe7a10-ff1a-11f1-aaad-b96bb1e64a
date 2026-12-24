import PostCard from '@/components/PostCard'
import { getPosts, SITE_DESCRIPTION } from '@/lib/cosmic'

export default async function HomePage() {
  const posts = await getPosts()
  const [lead, ...rest] = posts

  return (
    <>
      <header className="mb-10 border-b border-stone-200 pb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">The latest</p>
        <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">{SITE_DESCRIPTION}</h1>
      </header>

      {!lead ? (
        <p className="text-stone-600">No posts have been published yet. Check back soon.</p>
      ) : (
        <>
          <PostCard post={lead} featured />
          {rest.length > 0 && (
            <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}