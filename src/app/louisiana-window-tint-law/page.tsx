import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'
import Schema from '@/components/Schema'
import Faq from '@/components/Faq'
import CtaBand from '@/components/CtaBand'
import { site } from '@/config/site'
import { pageMeta } from '@/lib/meta'
import { ids } from '@/lib/schema'
import { tintLaw as g } from '@/lib/content/tint-law'
import { titleFor, hrefFor } from '@/lib/content'

export const metadata = pageMeta({ title: g.metaTitle, description: g.metaDescription, path: `/${g.slug}` })

const fmt = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

export default function TintLawPage() {
  return (
    <>
      <Schema
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: g.h1,
          description: g.metaDescription,
          url: `${site.url}/${g.slug}`,
          dateModified: g.updated,
          datePublished: g.updated,
          author: { '@id': ids.business },
          publisher: { '@id': ids.business },
          mainEntityOfPage: `${site.url}/${g.slug}`,
          citation: g.sources.map((s) => s.url),
        }}
      />
      <section className="bg-paper">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/services/window-tinting', label: 'Window Tinting' }, { href: `/${g.slug}`, label: 'Louisiana Tint Law' }]} />
          <p className="label mt-8 flex items-center gap-3 text-red-dark"><span className="h-[3px] w-8 bg-red-dark" aria-hidden="true" />{g.eyebrow}</p>
          <h1 className="h1 mt-4">{g.h1}</h1>
          <p className="mt-5 max-w-3xl text-lg">{g.intro}</p>
          <p className="mt-4 text-sm font-semibold">Facts checked against Louisiana statute on <time dateTime={g.updated}>{fmt(g.updated)}</time></p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap max-w-4xl">
          <h2 className="h2">{g.table.h2}</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-coal"><th scope="col" className="py-3 pr-4 font-display">Window</th><th scope="col" className="py-3 font-display">Louisiana rule</th></tr>
              </thead>
              <tbody>
                {g.table.rows.map((r) => (
                  <tr key={r.window} className="border-b border-coal/20 align-top"><th scope="row" className="py-3 pr-4 font-semibold">{r.window}</th><td className="py-3">{r.rule}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[15px]">{g.table.note}</p>
        </div>
      </section>

      {g.sections.map((s, i) => (
        <section key={s.h2} className={`section ${i % 2 === 0 ? 'bg-paper' : 'bg-white'}`}>
          <div className="wrap max-w-4xl">
            <h2 className="h2">{s.h2}</h2>
            <div className="prose-copy mt-5">{s.body.map((p, j) => <p key={j}>{p}</p>)}</div>
            {s.bullets && (
              <ul className="mt-6 space-y-3">{s.bullets.map((b) => <li key={b} className="flex gap-3"><span className="mt-[11px] h-1.5 w-1.5 shrink-0 bg-red-dark" aria-hidden="true" /><span>{b}</span></li>)}</ul>
            )}
            {s.subsections && (
              <div className="mt-8 grid gap-8 md:grid-cols-2">{s.subsections.map((h) => <div key={h.h3} className="border-t-2 border-coal pt-4"><h3 className="h3">{h.h3}</h3><p className="mt-2">{h.body}</p></div>)}</div>
            )}
          </div>
        </section>
      ))}

      <section className="section bg-white">
        <div className="wrap grid max-w-4xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="h3">Sources</h2>
            <ul className="mt-4 space-y-2">{g.sources.map((s) => <li key={s.url}><a href={s.url} className="link" rel="noopener">{s.label}</a></li>)}</ul>
          </div>
          <div>
            <h2 className="h3">Related</h2>
            <ul className="mt-4 space-y-2">{g.related.map((r) => <li key={r}><Link href={hrefFor(r)} className="link">{titleFor(r)}</Link></li>)}</ul>
          </div>
        </div>
      </section>
      <Faq faqs={g.faqs} heading="Louisiana tint law questions" />
      <CtaBand heading={g.cta.h2} body={g.cta.body} />
    </>
  )
}
