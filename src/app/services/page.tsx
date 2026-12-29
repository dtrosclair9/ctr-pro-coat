import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import Schema from '@/components/Schema'
import CtaBand from '@/components/CtaBand'
import { site, services, cityPages } from '@/config/site'
import { pageMeta } from '@/lib/meta'
import { getServicePage } from '@/lib/content'

export const metadata = pageMeta({
  title: 'Coating, Tint & Detailing in Lockport, LA',
  description: 'Ceramic coating, auto and building tint, paint correction, detailing, boat coating, semi polishing and overspray removal in Lockport, LA. Call (985) 258-1414.',
  path: '/services',
})

const serviceDescriptions: Record<string, string> = {
  'residential-commercial-window-tinting': 'On-site window film for homes, offices and storefronts across Houma, Thibodaux, Lockport and the Bayou Region. Heat control, sun control and daytime privacy film.',
  'auto-detailing': 'Full interior and exterior detailing for cars, trucks and SUVs at our Lockport shop, plus car waxing for a quick boost of gloss.',
  'boat-ceramic-coating': 'Marine ceramic coating for bass boats, bay boats and center consoles, with oxidized gelcoat compounded before coating. Just up LA-1 from Leeville, Port Fourchon and Grand Isle.',
  'semi-truck-detailing-aluminum-polishing': 'Detailing and metal polishing for semi trucks and aluminum tanker trailers at our shop on LA-1. Call ahead so we have yard space ready for an oversized rig.',
  'overspray-removal-louisiana': 'Paint mist, concrete splatter, road tar and spray foam removed from vehicles at our Lockport shop for car owners and contractors across Louisiana.',
}

export default function ServicesIndex() {
  const items = services.map((s) => ({ ...s, page: getServicePage(s.key) }))
  return (
    <>
      <Schema
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'CTR Pro Coat services',
          itemListElement: items.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.nav, url: `${site.url}${s.href}` })),
        }}
      />
      <section className="bg-paper">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/services', label: 'Services' }]} />
          <h1 className="h1 mt-8">Ceramic Coating, Window Tinting &amp; Detailing in Lockport, LA</h1>
          <p className="mt-5 max-w-2xl text-lg">Ceramic coating, auto tint, detailing and polishing at our shop on LA-1 in Lockport. We also install home and business window film on site across Lafourche and Terrebonne.</p>
        </div>
      </section>
      <section className="section bg-white">
        <ul className="wrap border-t border-coal/20">
          {items.map((s, i) => (
            <li key={s.key} className="border-b border-coal/20">
              <div className="grid gap-4 py-8 md:grid-cols-[56px_1fr_220px] md:items-start md:gap-8">
                <span className="font-display text-2xl font-extrabold text-red-dark" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className="h3 md:text-2xl"><Link href={s.href} className="hover:underline">{s.nav}</Link></h2>
                  <p className="mt-2 max-w-2xl">{serviceDescriptions[s.key] ?? s.page?.intro}</p>
                </div>
                <div className="md:text-right">
                  {s.page?.price ? <p className="font-semibold">From {s.page.price.amount} for a new small sedan</p> : <p className="font-semibold">Call for a quote</p>}
                  <Link href={s.href} className="link mt-2 inline-block font-semibold">View details &rarr;</Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="wrap mt-12">
          <h2 className="h3">Near you</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {cityPages.map((c) => (
              <li key={c.slug}><Link className="link" href={`/services/${c.slug}`}>{c.service === 'ceramic-coating' ? 'Ceramic coating' : 'Window tinting'} in {c.city}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand heading="Not sure which service you need?" body="Call the shop and describe the vehicle. We will tell you what it needs and what it does not." />
    </>
  )
}
