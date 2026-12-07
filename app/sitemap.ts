import type { MetadataRoute } from 'next'
import { portfolioItems, services } from '@/lib/data'

export const dynamic = 'force-static'

const SITE_URL = 'https://myctechnologies.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'monthly', priority: 1 },
    ...services.map(s => ({
      url: `${SITE_URL}/services/${s.slug}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...portfolioItems.map(item => ({
      url: `${SITE_URL}/portfolio/${item.slug}/`,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/privacy/`, changeFrequency: 'yearly', priority: 0.2 },
  ]
}
