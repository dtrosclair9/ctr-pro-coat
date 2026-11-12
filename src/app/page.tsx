import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Schema from '@/components/Schema'
import Faq from '@/components/Faq'
import CtaBand from '@/components/CtaBand'
import { home } from '@/lib/content/home'
import { site, services } from '@/config/site'
import { photos, type PhotoKey } from '@/lib/images'
import { localBusinessSchema, websiteSchema, personSchema, ogImage } from '@/lib/schema'

export const metadata: Metadata = {
  title: { absolute: home.metaTitle },
  description: home.metaDescription,
  alternates: { canonical: site.url },
  openGraph: { title: home.metaTitle, description: home.metaDescription, url: site.url, siteName: site.name, locale: 'en_US', type: 'website', images: [ogImage] },
  twitter: { card: 'summary_large_image', title: home.metaTitle, description: home.metaDescription, images: [ogImage.url] },
  other: {
    'geo.region': 'US-LA',
    'geo.placename': 'Lockport',
    'geo.position': `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
}

const howTo = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: home.process.h2,
  description: home.process.intro,
  step: home.process.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
}

function Sq({ k, size, priority = false, className = '' }: { k: PhotoKey; size: number; priority?: boolean; className?: string }) {
  return (
    <Image src={photos[k].src} alt={photos[k].alt} width={414} height={414} priority={priority} sizes={`${size}px`} className={`photo ${className}`} />
  )
}

export default function Home() {
  return (
    <>
      <Schema data={[localBusinessSchema, websiteSchema, personSchema, howTo]} />

      {/* HERO */}
      <section className="on-dark bg-ink text-white">
        <div className="wrap grid gap-12 py-14 md:py-20 lg:grid-cols-[1fr_512px] lg:items-center lg:gap-16">
          <div>
            <span className="rule-red" aria-hidden="true" />
            <p className="label mt-5 text-silver">{home.eyebrow}</p>
            <h1 className="h1 mt-4">{home.h1}</h1>
            <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">{home.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.booking} className="btn-red" target="_blank" rel="noopener">Book Online</a>
              <a href={site.phoneHref} className="btn-ghost-dark">Call the Shop: {site.phone}</a>
              <Link href="/contact" className="self-center font-semibold text-white underline underline-offset-4 sm:ml-2">Request a quote</Link>
            </div>
            <p className="mt-6 text-[15px] font-semibold text-silver">{home.heroServiceLine}</p>
            {/* mobile thumbnails */}
            <ul className="mt-8 grid grid-cols-3 gap-3 lg:hidden" aria-label="Recent work">
              {(['f250Front', 'seacatHull', 'semiWheelsRed'] as PhotoKey[]).map((k) => (
                <li key={k}><Sq k={k} size={140} /></li>
              ))}
            </ul>
          </div>
          <figure className="hidden lg:block">
            <div className="grid grid-cols-[336px_160px] gap-4">
              <Sq k="f250Front" size={336} priority />
              <div className="grid grid-rows-2 gap-4">
                <Sq k="seacatHull" size={160} priority />
                <Sq k="semiWheelsRed" size={160} priority />
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-muted">Black F-250 under the hexagon lights, a Sea Cat hull, and polished semi wheels. All real CTR Pro Coat work.</figcaption>
          </figure>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b border-coal/15 bg-paper" aria-label="At a glance">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
          {home.trust.map((t, i) => (
            <li key={t} className={`py-5 pr-4 text-[15px] font-semibold leading-snug md:text-base ${i > 0 ? 'lg:border-l lg:border-coal/20 lg:pl-6' : ''} ${i % 2 === 1 ? 'border-l border-coal/20 pl-4 lg:pl-6' : ''}`}>
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* SERVICES */}
      <section className="section bg-white" aria-labelledby="services-h">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_288px] lg:gap-16">
            <div className="max-w-2xl">
              <span className="rule-red" aria-hidden="true" />
              <h2 id="services-h" className="h2 mt-5">{home.services.h2}</h2>
              <p className="mt-5">{home.services.body}</p>
            </div>
            <div className="mx-auto w-full max-w-[288px]"><Sq k="redHood" size={288} className="border border-coal/10" /></div>
          </div>
          <ul className="mt-12 grid border-t border-coal/20 md:grid-cols-2 md:gap-x-12">
            {services.map((s, i) => (
              <li key={s.key} className="border-b border-coal/20">
                <Link href={s.href} className="group grid grid-cols-[40px_1fr_24px] items-start gap-3 py-6">
                  <span className="pt-1 font-display text-sm font-bold text-red-dark">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block font-display text-xl font-bold group-hover:underline">{s.nav}</span>
                    <span className="mt-1 block text-[16px]">{s.short}.</span>
                  </span>
                  <span aria-hidden="true" className="pt-1 text-xl group-hover:text-red-dark">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8"><Link href="/services" className="link font-semibold">See all services and pricing</Link></p>
        </div>
      </section>

      {/* EMERGENCY BAND */}
      <section className="on-red bg-red-dark text-white border-t-2 border-white" aria-labelledby="emergency-h">
        <div className="wrap grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_224px] lg:items-center lg:gap-16">
          <div className="max-w-3xl">
            <p className="label">{home.emergency.label}</p>
            <h2 id="emergency-h" className="h2 mt-4">{home.emergency.h2}</h2>
            {home.emergency.body.map((p) => <p key={p} className="mt-5 text-lg">{p}</p>)}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href={site.phoneHref} className="btn-white">Call About an Incident</a>
              <a href={site.phoneHref} className="font-display text-2xl font-bold underline-offset-4 hover:underline">{site.phone}</a>
            </div>
            <p className="mt-6"><Link href="/services/emergency-oil-overspray-removal-louisiana" className="link font-semibold">How emergency oil overspray removal works</Link></p>
          </div>
          <div className="w-40 lg:w-56"><Sq k="tankerSide" size={224} /></div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section bg-white" aria-labelledby="process-h">
        <div className="wrap">
          <h2 id="process-h" className="h2">{home.process.h2}</h2>
          <p className="mt-4 max-w-2xl">{home.process.intro}</p>
          <ol className="mt-10 grid border-t-2 border-coal md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {home.process.steps.map((s, i) => (
              <li key={s.name} className="border-b border-coal/20 py-6 lg:border-b-0">
                <span className="font-display text-2xl font-extrabold text-red-dark" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="h3 mt-2">{s.name}</h3>
                <p className="mt-2 text-[16px]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY */}
      <section className="section bg-paper" aria-labelledby="why-h">
        <div className="wrap">
          <span className="rule-red" aria-hidden="true" />
          <h2 id="why-h" className="h2 mt-5 max-w-3xl">{home.why.h2}</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {home.why.items.map((w) => (
              <div key={w.h3} className="border-t border-coal/30 pt-5">
                <h3 className="h3">{w.h3}</h3>
                <p className="mt-2">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="on-dark section bg-ink text-white" aria-labelledby="work-h">
        <div className="wrap">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 id="work-h" className="h2">Recent work from the shop</h2>
            <Link href="/gallery" className="font-semibold text-white underline underline-offset-4">View the full gallery</Link>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
            {(['corvetteHex', 'blackHood', 'challengerFront', 'mustangHex', 'blackjackHull', 'porscheSide', 'semiChrome', 'genesisInterior'] as PhotoKey[]).map((k) => (
              <li key={k} className="max-w-[300px]">
                <Sq k={k} size={300} />
                <p className="mt-2 text-sm text-silver">{photos[k].alt.replace(/ (at|in|inside|outside) (the )?CTR Pro Coat.*$/i, '')}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BOATS */}
      <section className="section bg-white" aria-labelledby="boats-h">
        <div className="wrap grid gap-10 lg:grid-cols-[288px_1fr] lg:items-center lg:gap-16">
          <div className="mx-auto w-full max-w-[288px]"><Sq k="bulletDecal" size={288} className="border border-coal/10" /></div>
          <div className="max-w-2xl">
            <h2 id="boats-h" className="h2">{home.boats.h2}</h2>
            <p className="mt-5">{home.boats.body}</p>
            <p className="mt-5"><Link href="/services/boat-ceramic-coating" className="link font-semibold">Boat ceramic coating details</Link></p>
          </div>
        </div>
      </section>

      {/* ABOUT STRIP */}
      <section className="section bg-paper" aria-labelledby="about-h">
        <div className="wrap grid gap-10 lg:grid-cols-[288px_1fr] lg:items-center lg:gap-16">
          <div className="mx-auto w-full max-w-[288px]"><Sq k="bulletWide" size={288} className="border border-coal/10" /></div>
          <div className="max-w-2xl">
            <p className="label flex items-center gap-3 text-red-dark"><span className="h-[3px] w-8 bg-red-dark" aria-hidden="true" />{home.about.label}</p>
            <h2 id="about-h" className="h2 mt-4">{home.about.h2}</h2>
            <p className="mt-5">{home.about.body}</p>
            <p className="mt-5"><Link href="/about" className="link font-semibold">About CTR Pro Coat</Link></p>
          </div>
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="section bg-white" aria-labelledby="area-h">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="area-h" className="h2">{home.area.h2}</h2>
            <p className="mt-5">{home.area.body}</p>
          </div>
          <div className="self-start border-y border-coal/25 py-6">
            <h3 className="h3">Ceramic coating and tint near you</h3>
            <ul className="mt-4 space-y-2">
              <li><Link className="link" href="/services/ceramic-coating-houma-la">Ceramic coating in Houma</Link></li>
              <li><Link className="link" href="/services/ceramic-coating-thibodaux-la">Ceramic coating in Thibodaux</Link></li>
              <li><Link className="link" href="/services/window-tinting-houma-la">Window tinting in Houma</Link></li>
              <li><Link className="link" href="/services/window-tinting-thibodaux-la">Window tinting in Thibodaux</Link></li>
              <li><Link className="link" href="/services/overspray-removal-louisiana">Overspray removal across Louisiana</Link></li>
            </ul>
            <address className="mt-6 not-italic">{site.address.street}, {site.address.city}, {site.address.state} {site.address.zip} · {site.hours.display}</address>
          </div>
        </div>
      </section>

      <Faq faqs={home.faqs} heading="Ceramic coating, tint and overspray questions" intro="Quick answers on pricing, the warranty, tint law and overspray." />
      <CtaBand heading={home.cta.h2} body={home.cta.body} />
    </>
  )
}
