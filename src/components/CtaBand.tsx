import Link from 'next/link'
import { site } from '@/config/site'
import type { ServicePageContent } from '@/lib/content/types'

export default function CtaBand({ heading, body, ctaMode }: { heading: string; body: string; ctaMode?: ServicePageContent['ctaMode'] }) {
  return (
    <section className="on-dark bg-ink-surface border-t-4 border-red text-white">
      <div className="wrap flex flex-col gap-8 py-14 md:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="h2">{heading}</h2>
          <p className="mt-3 text-muted">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          {ctaMode === 'emergency' ? (
            <>
              <a href={site.phoneHref} className="btn-red w-full sm:w-auto">Call About an Incident: {site.phone}</a>
              <Link href="/contact" className="btn-ghost-dark w-full sm:w-auto">Send incident details</Link>
            </>
          ) : ctaMode === 'call-first' ? (
            <>
              <a href={site.phoneHref} className="btn-red w-full sm:w-auto">Call the Shop: {site.phone}</a>
              <Link href="/contact" className="btn-ghost-dark w-full sm:w-auto">Request a quote</Link>
            </>
          ) : (
            <>
              <a href={site.booking} className="btn-red w-full sm:w-auto" target="_blank" rel="noopener">Book Online</a>
              <a href={site.phoneHref} className="btn-ghost-dark w-full sm:w-auto">Call {site.phone}</a>
              <Link href="/contact" className="self-center font-semibold text-white underline underline-offset-4 sm:ml-2">Request a quote</Link>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
