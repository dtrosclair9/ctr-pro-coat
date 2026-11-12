import type { Metadata } from 'next'
import { site } from '@/config/site'
import { ogImage } from '@/lib/schema'

/** Per-page metadata. Always spreads ogImage (per-page openGraph drops the layout image otherwise). */
export function pageMeta(opts: { title: string; description: string; path: string; absolute?: boolean }): Metadata {
  const url = `${site.url}${opts.path === '/' ? '' : opts.path}`
  const fullTitle = opts.absolute ? opts.title : `${opts.title} | ${site.name}`
  return {
    title: opts.absolute ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: opts.description,
      url,
      siteName: site.name,
      locale: 'en_US',
      type: 'website',
      images: [ogImage],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: opts.description, images: [ogImage.url] },
  }
}
