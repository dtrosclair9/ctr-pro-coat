import type { MetadataRoute } from 'next'
import { site } from '@/config/site'
import { servicePages } from '@/lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2026-11-11')
  const u = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly') => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  })
  return [
    u('', 1, 'weekly'),
    u('/services', 0.9),
    ...servicePages.map((p) => u(`/services/${p.slug}`, p.kind === 'city' ? 0.8 : 0.9)),
    u('/louisiana-window-tint-law', 0.7),
    u('/gallery', 0.6),
    u('/about', 0.6),
    u('/contact', 0.7),
    u('/privacy', 0.3, 'yearly'),
    u('/accessibility', 0.3, 'yearly'),
  ]
}
