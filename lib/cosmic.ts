import { createBucketClient } from '@cosmicjs/sdk'
import { cache } from 'react'
import { getCosmic } from '@/lib/cosmic-preview'
import type { ContentObject, NavLink, Page, Post } from '@/types'

export const SITE_NAME = 'demo-production-5ebe7a10-ff1a-11f1-aaad-b96bb1e64a09-app-lod1'
export const SITE_DESCRIPTION = 'Stories, ideas and creative work.'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

const BASE_PROPS = ['id', 'slug', 'title', 'type', 'created_at', 'modified_at', 'published_at']

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && 'value' in field) return String(field.value)
  if (typeof field === 'object' && 'key' in field) return String(field.key)
  return ''
}

export function getAuthorName(author: unknown): string {
  if (typeof author === 'object' && author !== null && 'title' in author) {
    return String(author.title)
  }
  return getMetafieldValue(author)
}

export function getImageUrl(image: unknown): string {
  if (typeof image === 'object' && image !== null && 'imgix_url' in image) {
    return String(image.imgix_url)
  }
  return typeof image === 'string' && image.startsWith('http') ? image : ''
}

export function getPublishedDate(item: ContentObject): string {
  return getMetafieldValue(item.metadata?.published_at) || item.published_at || item.created_at || ''
}

export function getDateValue(item: {
  published_at?: string | null
  modified_at?: string | null
  created_at?: string | null
}): number {
  const raw = item.published_at || item.modified_at || item.created_at
  const time = raw ? Date.parse(raw) : NaN
  return Number.isNaN(time) ? 0 : time
}

export function formatDate(value: string): string {
  const time = Date.parse(value)
  if (Number.isNaN(time)) return ''
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(time)
}

export async function getPosts(): Promise<Post[]> {
  const { cosmic, previewToken } = await getCosmic()
  try {
    const query = cosmic.objects
      .find({ type: 'post' })
      .props([
        ...BASE_PROPS,
        'metadata.seo_description',
        'metadata.featured_image',
        'metadata.published_at',
        'metadata.author',
      ])
      .depth(1)
      .limit(1000)
    const response = previewToken ? await query.status('any') : await query
    const posts = response.objects as Post[]
    const sortValue = (post: Post) => getDateValue({ ...post, published_at: getPublishedDate(post) })
    return posts.sort((a, b) => sortValue(b) - sortValue(a))
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch posts')
  }
}

async function findBySlug<T extends ContentObject>(type: 'post' | 'page', slug: string): Promise<T | null> {
  const { cosmic, previewToken } = await getCosmic()
  try {
    const query = cosmic.objects
      .findOne({ type, slug })
      .props([...BASE_PROPS, 'metadata'])
      .depth(1)
    const response = previewToken ? await query.status('any') : await query
    return (response.object as T) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error(`Failed to fetch ${type}`)
  }
}

export const getPost = cache((slug: string) => findBySlug<Post>('post', slug))
export const getPage = cache((slug: string) => findBySlug<Page>('page', slug))

const NAV_ORDER = ['about', 'contribute', 'contact']

export const getNavLinks = cache(async (): Promise<NavLink[]> => {
  const { cosmic, previewToken } = await getCosmic()
  try {
    const query = cosmic.objects.find({ type: 'page' }).props(['slug', 'title']).limit(20)
    const response = previewToken ? await query.status('any') : await query
    const rank = (slug: string) => {
      const index = NAV_ORDER.indexOf(slug)
      return index === -1 ? NAV_ORDER.length : index
    }
    return (response.objects as NavLink[]).sort((a, b) => rank(a.slug) - rank(b.slug))
  } catch (error) {
    // Navigation is non-essential, so the rest of the site still renders.
    if (!hasStatus(error) || error.status !== 404) console.error('Failed to fetch navigation', error)
    return []
  }
})