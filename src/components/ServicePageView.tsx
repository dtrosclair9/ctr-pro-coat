import Image from 'next/image'
import Link from 'next/link'
import ServiceHero from './ServiceHero'
import Faq from './Faq'
import CtaBand from './CtaBand'
import PhotoRow from './PhotoRow'
import Reviews from '@/components/Reviews'
import { pageReviews } from '@/lib/reviews'
import Schema from './Schema'
import { serviceSchema } from '@/lib/schema'
import { photos, pagePhotos } from '@/lib/images'
import { site, serviceAreaTowns } from '@/config/site'
import type { ServicePageContent } from '@/lib/content/types'
import { titleFor, hrefFor } from '@/lib/content'

export default function ServicePageView({ c }: { c: ServicePageContent }) {
  const keys = pagePhotos[c.slug] ?? []
  const [heroKey, sideKey, ...rest] = keys
  // Parent service slug for city pages (derived from the route, never from display text).
  const svc = c.kind === 'city' ? c.slug.replace(/-(houma|thibodaux)-la$/, '') : c.slug
  const area =
    c.kind === 'city' && c.city
      ? [{ '@type': 'City', name: `${c.city.name}, LA` }, { '@type': 'AdministrativeArea', name: c.city.parish }]
      : c.kind === 'statewide'
        ? [{ '@type': 'State', name: 'Louisiana' }]
        : [{ '@type': 'City', name: 'Lockport, LA' }, { '@type': 'AdministrativeArea', name: 'Lafourche Parish' }, { '@type': 'AdministrativeArea', name: 'Terrebonne Parish' }]
  const crumbs = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    ...(c.kind === 'city' ? [{ href: `/services/${svc}`, label: titleFor(svc) }] : []),
    { href: `/services/${c.slug}`, label: c.kind === 'city' && c.city ? `${c.city.name}` : titleFor(c.slug) },
  ]
  const priceNum = c.price ? Number(c.price.amount.replace(/[^0-9]/g, '')) : undefined

  return (
    <>
      <Schema data={serviceSchema({ name: c.h1, serviceType: titleFor(svc), url: `/services/${c.slug}`, description: c.metaDescription, areaServed: area, price: priceNum })} />
      <ServiceHero
        crumbs={crumbs}
        eyebrow={c.eyebrow}
        h1={c.h1}
        intro={c.intro}
        facts={c.heroFacts}
        price={c.price}
        photo={heroKey ? photos[heroKey] : undefined}
        ctaMode={c.ctaMode}
      />

      {/* Body sections: first section gets a side photo */}
      <div className="bg-white">
        {c.sections.map((s, i) => (
          <section key={s.h2} className={`py-16 ${i > 0 ? 'border-t border-coal/10' : ''}`}>
            <div className={`wrap grid gap-10 ${i === 0 && sideKey ? 'lg:grid-cols-[1fr_288px] lg:gap-16' : ''}`}>
              <div className="max-w-3xl">
                <h2 className="h2">{s.h2}</h2>
                <div className="prose-copy mt-5">
                  {s.body.map((p, j) => <p key={j}>{p}</p>)}
                </div>
                {s.bullets && (
                  <ul className="mt-6 space-y-3">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 bg-red-dark" aria-hidden="true" /><span>{b}</span></li>
                    ))}
                  </ul>
                )}
                {s.links && <ul className="mt-5 space-y-2">{s.links.map((link) => <li key={link.href}><Link href={link.href} className="link font-semibold">{link.label} &rarr;</Link></li>)}</ul>}
                {s.subsections && (
                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    {s.subsections.map((h) => (
                      <div key={h.h3} className="border-t-2 border-coal pt-4">
                        <h3 className="h3">{h.h3}</h3>
                        <p className="mt-2">{h.body}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {i === 0 && sideKey && (
                <figure className="mx-auto w-full max-w-[288px] lg:mt-16">
                  <Image src={photos[sideKey].src} alt={photos[sideKey].alt} width={414} height={414} sizes="288px" className="photo border border-coal/10" />
                </figure>
              )}
            </div>
          </section>
        ))}
      </div>

      {c.localContext && (
        <section className="section bg-paper">
          <div className="wrap grid gap-10 lg:grid-cols-[1fr_340px] lg:gap-16">
            <div className="max-w-3xl">
              <span className="rule-red" aria-hidden="true" />
              <h2 className="h2 mt-5">{c.localContext.h2}</h2>
              <div className="prose-copy mt-5">{c.localContext.body.map((p, j) => <p key={j}>{p}</p>)}</div>
            </div>
            <aside className="self-start border-y border-coal/25 py-6">
              <h3 className="h3">Our Lockport shop</h3>
              <address className="mt-3 not-italic">{site.address.street}<br />{site.address.city}, {site.address.state} {site.address.zip}</address>
              <p className="mt-2">Call for shop hours</p>
              <p className="mt-2"><a href={site.phoneHref} className="link font-bold">{site.phone}</a></p>
              <p className="mt-4"><a className="link" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('CTR Pro Coat, 5609 LA-1, Lockport, LA 70374')}`} rel="noopener">Get directions to the shop</a></p>
            </aside>
          </div>
        </section>
      )}

      {c.whereWeRespond && (
        <section className="section bg-paper">
          <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="rule-red" aria-hidden="true" />
              <h2 className="h2 mt-5">{c.whereWeRespond.h2}</h2>
              <div className="prose-copy mt-5">{c.whereWeRespond.body.map((p, j) => <p key={j}>{p}</p>)}</div>
            </div>
            <ul className="self-start border-t border-coal/25">
              {c.whereWeRespond.places.map((pl) => (
                <li key={pl} className="border-b border-coal/25 py-3 font-semibold">{pl}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2">{c.included.h2}</h2>
            <ul className="mt-6 border-t border-coal/20">
              {c.included.items.map((it) => (
                <li key={it} className="flex gap-3 border-b border-coal/20 py-3"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 bg-red-dark" aria-hidden="true" />{it}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="h2">{c.process.h2}</h2>
            <ol className="mt-6 space-y-6">
              {c.process.steps.map((st, i) => (
                <li key={st.name} className="grid grid-cols-[56px_1fr] gap-2 border-t border-coal/20 pt-5">
                  <span className="font-display text-3xl font-extrabold text-red-dark" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="h3">{st.name}</h3>
                    <p className="mt-1">{st.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {pageReviews[c.slug] && <Reviews items={pageReviews[c.slug]} />}

      <PhotoRow keys={rest} heading="From the shop floor" dark />

      <section className="section bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="h2">{c.serviceArea.h2}</h2>
            <p className="mt-5">{c.serviceArea.body}</p>
            <p className="mt-5 text-[15px]"><span className="font-semibold">Towns we serve:</span> {(c.city?.name === 'Houma' ? [...serviceAreaTowns, 'Chauvin', 'Dulac', 'Montegut', 'Bayou Cane', 'Schriever'] : serviceAreaTowns).join(', ')}.</p>
          </div>
          <div>
            <h2 className="h3">Related services</h2>
            <ul className="mt-4 border-t border-coal/20">
              {c.related.map((r) => (
                <li key={r} className="border-b border-coal/20">
                  <Link href={hrefFor(r)} className="group flex items-center justify-between py-4 font-semibold">
                    <span className="group-hover:underline">{titleFor(r)}</span>
                    <span aria-hidden="true" className="text-red-dark">&rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Faq faqs={c.faqs} heading={c.kind === 'city' && c.city ? `${titleFor(svc)} questions from ${c.city.name}` : `${titleFor(c.slug)} FAQ`} />
      <CtaBand heading={c.cta.h2} body={c.cta.body} ctaMode={c.ctaMode} />
    </>
  )
}
