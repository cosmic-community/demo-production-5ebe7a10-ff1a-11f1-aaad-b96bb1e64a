export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface ContentMetadata {
  seo_description?: string
  featured_image?: CosmicImage
  published_at?: string
  author?: string | { title: string }
  source_url?: string
  content?: string
}

export interface ContentObject {
  id: string
  slug: string
  title: string
  type: string
  created_at?: string
  modified_at?: string
  published_at?: string
  metadata?: ContentMetadata
}

export interface Post extends ContentObject {
  type: 'post'
}

export interface Page extends ContentObject {
  type: 'page'
}

export interface NavLink {
  slug: string
  title: string
}