import ContactForm from '@/components/ContactForm'
import Breadcrumbs from '@/components/Breadcrumbs'
import Schema from '@/components/Schema'
import { site } from '@/config/site'
import { pageMeta } from '@/lib/meta'
import { ids } from '@/lib/schema'

export const metadata = pageMeta({
  title: 'Contact & Book Our Shop in Lockport, LA',
  description: 'Call (985) 258-1414 or send a quote request for ceramic coating, window tinting, detailing or overspray removal at CTR Pro Coat, 5609 LA-1 in Lockport, LA.',
  path: '/contact',
})

const mapsDir = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('CTR Pro Coat, 5609 LA-1, Lockport, LA 70374')}`

export default function ContactPage() {
  return (
    <>
      <Schema data={{ '@context': 'https://schema.org', '@type': 'ContactPage', url: `${site.url}/contact`, name: 'Contact CTR Pro Coat', about: { '@id': ids.business } }} />
      <section className="bg-paper">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/contact', label: 'Contact' }]} />
          <h1 className="h1 mt-8">Contact CTR Pro Coat in Lockport, LA</h1>
          <p className="mt-5 max-w-2xl text-lg">Call (985) 258-1414, book online or send a quote request below.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={site.phoneHref} className="btn-red">Call {site.phone}</a>
            <a href={site.booking} className="btn-ghost-light" target="_blank" rel="noopener">Book Online</a>
          </div>
        </div>
      </section>
      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
          <div>
            <h2 className="h2">Request a quote</h2>
            <div className="mt-8"><ContactForm /></div>
          </div>
          <aside className="space-y-8 self-start">
            <div className="border-t-2 border-coal pt-5">
              <h2 className="h3">Book online</h2>
              <p className="mt-2">Pick a time through our online booking page.</p>
              <p className="mt-3"><a href={site.booking} className="btn-red" target="_blank" rel="noopener">Book Online</a></p>
            </div>
            <div className="border-t-2 border-coal pt-5">
              <h2 className="h3">Call the shop</h2>
              <p className="mt-2"><a href={site.phoneHref} className="font-display text-2xl font-bold hover:underline">{site.phone}</a></p>
              <p className="mt-1">Call <a href={site.phoneHref} className="link">{site.phone}</a> for shop hours</p>
            </div>
            <div className="border-t-2 border-coal pt-5">
              <h2 className="h3">Visit</h2>
              <address className="mt-2 not-italic">{site.legalName}<br />{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.zip}</address>
              <p className="mt-3"><a href={mapsDir} className="link" rel="noopener">Get directions</a></p>
              <p className="mt-3 text-[15px]">Same building as Elite Custom Automotive, on LA-1 along Bayou Lafourche.</p>
            </div>
            <div className="border-t-2 border-coal pt-5">
              <h2 className="h3">Email</h2>
              <p className="mt-2"><a href={`mailto:${site.email}`} className="link">{site.email}</a></p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
