import { MetadataRoute } from 'next'
import blogDataJSON from '@/data/blogData'
import { getAllLocationPageSlugs } from '@/lib/locationPages'
import { INDEXABLE_ROUTES, SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const blogSlugs =
    blogDataJSON.success && blogDataJSON.result?.blogs
      ? blogDataJSON.result.blogs
          .filter((b) => b.status === 'published' && b.slug)
          .map((b) => `/blog/${b.slug}`)
      : []

  const geoRoutes = getAllLocationPageSlugs().map((s) => `/${s}`)
  const routes = [...INDEXABLE_ROUTES, ...geoRoutes, ...blogSlugs]

  return routes.map((route) => ({
    url: route === '' ? SITE_URL : `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : route.startsWith('/blog/') ? 'monthly' : 'weekly',
    priority: route === '' ? 1 : route.startsWith('/blog/') ? 0.6 : 0.8,
  }))
}