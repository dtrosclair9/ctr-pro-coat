import Image from 'next/image'
import Link from 'next/link'
import Breadcrumbs, { type Crumb } from './Breadcrumbs'
import { site } from '@/config/site'
import type { Photo } from '@/lib/images'
import type { ServicePageContent } from '@/lib/content/types'

export default function ServiceHero(props: {
  crumbs: Crumb[]
  eyebrow: string
  h1: string
  intro: string
  facts?: string[]
  price?: { amount: string; label: string; note?: string }
  photo?: Photo
  caption?: string
  ctaMode?: ServicePageContent['ctaMode']
}) {
  const { crumbs, eyebrow, h1, intro, facts, price, photo, caption, ctaMode } = props
  return (
    <section className="bg-paper">
      <div className={`wrap grid gap-10 py-12 md:py-16 ${
        photo
          ? 'lg:grid-cols-[1fr_360px] lg:items-center lg:gap-16'
          : 'lg:grid-cols-1'
      }`}>
        <div>
          <Breadcrumbs items={crumbs} />
          <p className="label mt-8 flex items-center gap-3 text-red-dark">
            <span className="h-[3px] w-8 bg-red-dark" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="h1 mt-4 text-coal">{h1}</h1>
          <p className="mt-5 max-w-2xl text-lg md:text-xl">{intro}</p>
          {price && (
            <div className="mt-6 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 border-l-4 border-red bg-white px-5 py-3">
              <span className="text-sm font-semibold uppercase tracking-wider">{price.label}</span>
              <span className="font-display text-3xl font-extrabold">{price.amount}</span>
              {price.note && <span className="text-sm">{price.note}</span>}
            </div>
          )}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {ctaMode === 'emergency' ? (
              <>
                <a href={site.phoneHref} className="btn-red">Call About an Incident: {site.phone}</a>
                <Link href="/contact?service=emergency" className="btn-ghost-light">Send Incident Details</Link>
              </>
            ) : ctaMode === 'call-first' ? (
              <>
                <a href={site.phoneHref} className="btn-red">Call the Shop: {site.phone}</a>
                <Link href="/contact" className="btn-ghost-light">Request a quote</Link>
              </>
            ) : (
              <>
                <a href={site.booking} className="btn-red" target="_blank" rel="noopener">Book Online</a>
                <a href={site.phoneHref} className="btn-ghost-light">Call the Shop: {site.phone}</a>
                <Link href="/contact" className="self-center font-semibold underline underline-offset-4 sm:ml-2">Request a quote</Link>
              </>
            )}
          </div>
          {facts && facts.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-coal/20 pt-5 text-[15px] font-semibold">
              {facts.map((f) => (
                <li key={f} className="flex items-center gap-2"><span className="h-1.5 w-1.5 bg-red-dark" aria-hidden="true" />{f}</li>
              ))}
            </ul>
          )}
        </div>
        {photo && (
          <figure className="mx-auto w-full max-w-[360px]">
            <Image src={photo.src} alt={photo.alt} width={414} height={414} priority sizes="360px" className="photo border border-coal/10" />
            {caption && <figcaption className="mt-2 text-sm">{caption}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
