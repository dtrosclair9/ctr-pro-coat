import Breadcrumbs from '@/components/Breadcrumbs'
import Schema from '@/components/Schema'
import CtaBand from '@/components/CtaBand'
import GalleryClient from './GalleryClient'
import { site } from '@/config/site'
import { pageMeta } from '@/lib/meta'
import { photos, galleryPhotos } from '@/lib/images'

export const metadata = pageMeta({
  title: 'Coating & Detail Gallery in Lockport, LA',
  description: 'Photos of real CTR Pro Coat work in Lockport, LA: ceramic coated trucks and cars under our hexagon lights, coated boats, detailed interiors and polished semis.',
  path: '/gallery',
})

export default function GalleryPage() {
  const items = galleryPhotos.map((k) => ({ key: k, ...photos[k] }))
  return (
    <>
      <Schema
        data={{
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: 'CTR Pro Coat work gallery',
          url: `${site.url}/gallery`,
          image: items.map((p) => ({ '@type': 'ImageObject', contentUrl: `${site.url}${p.src}`, description: p.alt })),
        }}
      />
      <section className="bg-paper">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/gallery', label: 'Gallery' }]} />
          <h1 className="h1 mt-8">Ceramic Coating &amp; Detailing Work in Lockport, LA</h1>
          <p className="mt-5 max-w-2xl text-lg">Every photo here is a real vehicle or boat from our shop on LA-1. The honeycomb pattern in the paint is our hexagon light ceiling reflecting in the finish.</p>
        </div>
      </section>
      <GalleryClient items={items} />
      <CtaBand heading="Want yours to look like this?" body="Call the shop or use the quote form, and we will price your vehicle or boat." />
    </>
  )
}
