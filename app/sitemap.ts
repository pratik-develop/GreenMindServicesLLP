import { MetadataRoute } from 'next'
import { serviceOrder } from '@/lib/data/services'
import { blogArticles } from '@/lib/data/blog'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const fallbackModified = new Date('2025-03-12')

  const staticRoutes = [
    { url: `${SITE_URL}/`, priority: 1.0, changeFrequency: 'weekly' as const },
    { url: `${SITE_URL}/services/`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${SITE_URL}/about/`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${SITE_URL}/industries/`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${SITE_URL}/projects/`, priority: 0.8, changeFrequency: 'monthly' as const },
    { url: `${SITE_URL}/resources/`, priority: 0.8, changeFrequency: 'weekly' as const },
    { url: `${SITE_URL}/contact/`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${SITE_URL}/clients/`, priority: 0.7, changeFrequency: 'monthly' as const },
    { url: `${SITE_URL}/policies/privacy-policy/`, priority: 0.3, changeFrequency: 'yearly' as const },
    { url: `${SITE_URL}/policies/terms-conditions/`, priority: 0.3, changeFrequency: 'yearly' as const },
  ].map((r) => ({ ...r, lastModified: fallbackModified }))

  const serviceSlugRoutes = serviceOrder.map((slug) => ({
    url: `${SITE_URL}/services/${slug}/`,
    lastModified: fallbackModified,
    priority: 0.85,
    changeFrequency: 'monthly' as const,
  }))

  const resourceSlugRoutes = blogArticles.map((article) => ({
    url: `${SITE_URL}/resources/${article.slug}/`,
    lastModified: new Date(article.isoDate),
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  }))

  return [...staticRoutes, ...serviceSlugRoutes, ...resourceSlugRoutes]
}
