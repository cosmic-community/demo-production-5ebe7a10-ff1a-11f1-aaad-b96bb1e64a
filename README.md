# demo-production-5ebe7a10-ff1a-11f1-aaad-b96bb1e64a09-app-lod1
![App Preview](https://imgix.cosmicjs.com/6c7251e0-ff1a-11f1-8674-79a889a19eea-casper-list-layout-1.jpg?w=1200&h=630&fit=crop&auto=format,compress)

A responsive blog and publication website built with Next.js 16 and [Cosmic](https://www.cosmicjs.com).

## Features

- Blog posts listed newest first, with a featured lead story
- Article pages with Markdown and rich text support
- Static pages with automatic header and footer navigation
- SEO and Open Graph metadata
- Mobile-friendly layout

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b2c414e4cc59df71c39a0c1&clone_repository=6b2c8e34a12fc540c91afe0d)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> "Build a Next.js application for a creative portfolio called "demo-production-5ebe7a10-ff1a-11f1-aaad-b96bb1e64a09-app-lod1". The content is managed in Cosmic CMS with the following object types: post, page. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A clean, responsive blog and publication website using the existing Cosmic content types. Home page lists published Blog Posts (type "post") newest first with featured image, title, excerpt from seo_description, author and date. Individual post pages at /post/[slug] render the rich text markdown content. Static pages at /page/[slug] render the "page" type (about, contribute, contact), with header and footer navigation linking to them. Include SEO metadata from seo_description and a good mobile layout."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

Next.js 16, React 19, TypeScript, Tailwind CSS, react-markdown and the Cosmic SDK.

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket with `post` and `page` object types

### Installation
```bash
bun install
bun run dev
```

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in your environment.

To change the site name, edit `SITE_NAME` in `lib/cosmic.ts`.

## Cosmic SDK Examples

```typescript
const { objects } = await cosmic.objects
  .find({ type: 'post' })
  .props(['title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

Both types use the `seo_description`, `featured_image`, `published_at`, `author`, `source_url` and `content` metafields. See the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

Deploy to Vercel or Netlify. Add the three Cosmic environment variables in your hosting dashboard before building.
<!-- README_END -->