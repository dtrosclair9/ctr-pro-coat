import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ServicePageView from '@/components/ServicePageView'
import { servicePages, getServicePage } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const dynamicParams = false

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const c = getServicePage(slug)
  if (!c) return {}
  return pageMeta({ title: c.metaTitle, description: c.metaDescription, path: `/services/${c.slug}`, absolute: c.absoluteTitle })
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = getServicePage(slug)
  if (!c) notFound()
  return <ServicePageView c={c} />
}
