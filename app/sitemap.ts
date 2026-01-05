import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const routes = [
    '',
    '/about',
    '/business',
    '/company',
    '/contact',
    '/what-we-do',
    '/how-we-work',
    '/terms',
    '/privacy',
  ]

  const now = new Date().toISOString()

  return routes.map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: path === '' ? 1 : 0.6,
  }))
}
